import type { MetadataRoute } from "next";
import { getEssaySlugs } from "@/lib/essayRepository";
import { getReviewSlugs } from "@/lib/reviewRepository";

const siteUrl = "https://pagereviewstudio.com";

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const [essaySlugs, reviewSlugs] = await Promise.all([getEssaySlugs(), getReviewSlugs()]);

  return [
    { url: siteUrl, changeFrequency: "weekly", priority: 1 },
    { url: `${siteUrl}/reviews`, changeFrequency: "weekly", priority: 0.8 },
    { url: `${siteUrl}/essays`, changeFrequency: "weekly", priority: 0.8 },
    { url: `${siteUrl}/book-club-guides`, changeFrequency: "monthly", priority: 0.6 },
    { url: `${siteUrl}/jade-city-discussion-questions`, changeFrequency: "monthly", priority: 0.7 },
    ...reviewSlugs.map((slug) => ({
      url: `${siteUrl}/reviews/${slug}`,
      changeFrequency: "monthly" as const,
      priority: 0.7,
    })),
    ...essaySlugs.map((slug) => ({
      url: `${siteUrl}/essays/${slug}`,
      changeFrequency: "monthly" as const,
      priority: 0.7,
    })),
  ];
}
