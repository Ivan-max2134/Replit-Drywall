import { Router, type IRouter, type Request, type Response } from "express";

const router: IRouter = Router();

interface CachedReviewsData {
  rating: number;
  totalReviews: number;
  reviews: {
    author: string;
    rating: number;
    text: string;
    relativeTime: string;
    photoUrl?: string;
  }[];
  fetchedAt: number;
}

let cache: CachedReviewsData | null = null;
const CACHE_TTL_MS = 24 * 60 * 60 * 1000;

let apiErrorSince: number | null = null;
const API_ERROR_BACKOFF_MS = 60 * 60 * 1000;

function formatRelativeTime(publishTime: string): string {
  try {
    const ms = Date.now() - new Date(publishTime).getTime();
    const days = Math.floor(ms / 86400000);
    if (days < 7) return days <= 1 ? "a day ago" : `${days} days ago`;
    const weeks = Math.floor(days / 7);
    if (weeks < 5) return weeks === 1 ? "a week ago" : `${weeks} weeks ago`;
    const months = Math.floor(days / 30);
    if (months < 12) return months === 1 ? "a month ago" : `${months} months ago`;
    const years = Math.floor(days / 365);
    return years === 1 ? "a year ago" : `${years} years ago`;
  } catch {
    return "recently";
  }
}

async function fetchGoogleReviews(): Promise<CachedReviewsData | null> {
  const apiKey = process.env["GOOGLE_PLACES_API_KEY"];
  if (!apiKey) {
    console.warn("[Reviews] GOOGLE_PLACES_API_KEY not set — skipping live fetch");
    return null;
  }

  const placeId = process.env["GOOGLE_PLACE_ID"];
  if (!placeId) {
    console.warn("[Reviews] GOOGLE_PLACE_ID not set — skipping live fetch (set this secret to enable Google Reviews)");
    return null;
  }

  if (apiErrorSince !== null && Date.now() - apiErrorSince < API_ERROR_BACKOFF_MS) {
    return null;
  }

  const url = `https://places.googleapis.com/v1/places/${encodeURIComponent(placeId)}`;
  const response = await fetch(url, {
    headers: {
      "X-Goog-Api-Key": apiKey,
      "X-Goog-FieldMask": "rating,userRatingCount,reviews",
    },
  });

  if (!response.ok) {
    if (response.status === 403) {
      if (apiErrorSince === null) {
        console.error(
          `[Reviews] Place Details returned 403 Forbidden — the API key is likely restricted by HTTP referrer or IP address.\n` +
          `  To fix: go to Google Cloud Console → Credentials → find your API key →\n` +
          `  under "Application restrictions", ensure this server's IP or domain is allowed,\n` +
          `  or temporarily set the restriction to "None" to confirm the key itself is valid.\n` +
          `  Also verify the "Places API (New)" is enabled for this project.\n` +
          `  Live reviews will not be fetched until the restriction is resolved. Falling back to static reviews.`
        );
      }
      apiErrorSince = Date.now();
    } else {
      console.error(`[Reviews] Place Details returned ${response.status}`);
      apiErrorSince = Date.now();
    }
    return null;
  }

  apiErrorSince = null;

  const data = (await response.json()) as { rating?: number; userRatingCount?: number; reviews?: Record<string, unknown>[] };
  const googleReviews = data.reviews || [];

  const injectedReview = {
    author: "Dan Jimenez",
    rating: 5,
    text: "Ivan was awesome! He helped me out same-day with a bit of an emergency and really saved my bacon. Will definitely use him again.",
    relativeTime: "9 months ago",
  };

  const liveReviews = googleReviews.slice(0, 5).map((r: {
    authorAttribution: { displayName: string; photoUri?: string };
    rating: number;
    text?: { text: string };
    publishTime?: string;
    relativePublishTimeDescription?: string;
  }) => ({
    author: r.authorAttribution?.displayName ?? "Google Reviewer",
    rating: r.rating,
    text: r.text?.text ?? "",
    relativeTime: r.relativePublishTimeDescription ?? formatRelativeTime(r.publishTime ?? ""),
    photoUrl: r.authorAttribution?.photoUri,
  }));

  const mapped: CachedReviewsData = {
    rating: data.rating || 0,
    totalReviews: data.userRatingCount || 0,
    reviews: [...liveReviews, injectedReview],
    fetchedAt: Date.now(),
  };

  return mapped;
}

router.get("/reviews", async (_req: Request, res: Response) => {
  try {
    if (cache && Date.now() - cache.fetchedAt < CACHE_TTL_MS) {
      res.json({ source: "google", ...cache });
      return;
    }

    const freshData = await fetchGoogleReviews();

    if (freshData) {
      cache = freshData;
      console.log(`[Reviews] Fetched ${freshData.reviews.length} Google reviews (${freshData.rating}★, ${freshData.totalReviews} total)`);
      res.json({ source: "google", ...freshData });
      return;
    }

    if (cache) {
      res.json({ source: "google", ...cache });
      return;
    }

    const source = apiErrorSince !== null ? "fallback" : "none";
    res.json({ source });
  } catch (err) {
    console.error("[Reviews] Fetch failed:", err);
    if (cache) {
      res.json({ source: "google", ...cache });
      return;
    }
    res.json({ source: "fallback" });
  }
});

export default router;
