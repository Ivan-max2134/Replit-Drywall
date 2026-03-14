import { lazy, type ComponentType } from "react";

export interface BlogPost {
  title: string;
  slug: string;
  metaTitle: string;
  metaDescription: string;
  excerpt: string;
  publishDate: string;
  updatedDate?: string;
  author: string;
  canonical: string;
  ogImage?: string;
  Content: React.LazyExoticComponent<ComponentType>;
}

export const blogPosts: BlogPost[] = [
  {
    title: "Cost to Repair Drywall in Utah (2026 Homeowner Guide)",
    slug: "cost-to-repair-drywall-in-utah",
    metaTitle: "Cost to Repair Drywall in Utah | 2026 Homeowner Guide",
    metaDescription:
      "Learn how much drywall repair costs in Utah, what affects pricing, and when to repair holes, cracks, ceilings, or water-damaged drywall.",
    excerpt:
      "Damaged drywall is one of the most common home repair issues homeowners face. Learn what affects drywall repair costs in Utah, what homeowners typically pay, and when it makes sense to hire a professional.",
    publishDate: "2026-03-14",
    author: "Ivan Johnson",
    canonical:
      "https://immaculatedrywallrepair.com/blog/cost-to-repair-drywall-in-utah",
    ogImage: "https://immaculatedrywallrepair.com/opengraph.jpg",
    Content: lazy(
      () => import("@/content/blog/CostToRepairDrywallInUtah"),
    ),
  },
];

export function getBlogPost(slug: string): BlogPost | undefined {
  return blogPosts.find((p) => p.slug === slug);
}
