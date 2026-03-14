import { Router, type IRouter, type Request, type Response } from "express";

const router: IRouter = Router();

interface GoogleReview {
  author_name: string;
  rating: number;
  text: string;
  relative_time_description: string;
  time: number;
  profile_photo_url?: string;
}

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

async function fetchGoogleReviews(): Promise<CachedReviewsData | null> {
  const apiKey = process.env["GOOGLE_PLACES_API_KEY"];
  const placeId = process.env["GOOGLE_PLACE_ID"];

  if (!apiKey || !placeId) {
    return null;
  }

  const url = `https://maps.googleapis.com/maps/api/place/details/json?place_id=${encodeURIComponent(placeId)}&fields=rating,user_ratings_total,reviews&reviews_sort=newest&key=${encodeURIComponent(apiKey)}`;

  const response = await fetch(url);
  if (!response.ok) {
    console.error(`[Reviews] Google Places API returned ${response.status}`);
    return null;
  }

  const data = await response.json();

  if (data.status !== "OK" || !data.result) {
    console.error(`[Reviews] Google Places API status: ${data.status}`, data.error_message || "");
    return null;
  }

  const result = data.result;
  const googleReviews: GoogleReview[] = result.reviews || [];

  const mapped: CachedReviewsData = {
    rating: result.rating || 0,
    totalReviews: result.user_ratings_total || 0,
    reviews: googleReviews.slice(0, 5).map((r: GoogleReview) => ({
      author: r.author_name,
      rating: r.rating,
      text: r.text,
      relativeTime: r.relative_time_description,
      photoUrl: r.profile_photo_url,
    })),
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

    res.json({ source: "none" });
  } catch (err) {
    console.error("[Reviews] Fetch failed:", err);

    if (cache) {
      res.json({ source: "google", ...cache });
      return;
    }

    res.json({ source: "none" });
  }
});

export default router;
