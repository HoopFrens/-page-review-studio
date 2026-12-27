import { type PortableTextBlock } from "@portabletext/react";
import { defineQuery } from "next-sanity";
import { draftMode } from "next/headers";
import { cache } from "react";
import EssayBody from "@/components/essays/EssayBody";
import type { EssayImageValue } from "@/components/essays/EssayImage";
import { sanityClient } from "@/sanity/lib/client";
import { sanityFetch } from "@/sanity/lib/live";
import { essays as localEssays } from "./essays";
import { getReviewsSource, shouldUseSanityReviews } from "./reviewRepository";

export type EssaySummary = {
  slug: string;
  title: string;
  categoryLabel?: string | null;
  thumbnailUrl?: string | null;
  excerpt: string;
  reviewSlug: string | null;
  bookTitle: string | null;
  author: string | null;
};

type EssayImageProjection = {
  url?: string | null;
  alt?: string | null;
  caption?: string | null;
  dimensions?: { width?: number; height?: number } | null;
};

type EssayDetail = EssaySummary & {
  featuredImage?: EssayImageProjection | null;
  body?: Array<PortableTextBlock | { _type?: string; url?: string | null; alt?: string | null; caption?: string | null; dimensions?: { width?: number; height?: number } | null }>;
  companionIntro?: string;
  companion?: { title: string; slug: string | null } | null;
};

const imageFields = `"url": asset->url, alt, caption, "dimensions": asset->metadata.dimensions`;
const fields = `title, categoryLabel, excerpt, "slug": slug.current, "reviewSlug": review->slug.current,
  "bookTitle": coalesce(review->bookTitle, bookTitle), "author": coalesce(review->author, bookAuthor)`;
const publishedEssay = '_type == "essay" && defined(slug.current)';
const listQuery = defineQuery(`*[${publishedEssay} && ($reviewSlug == null || review->slug.current == $reviewSlug)]
  | order(publishedOn desc, slug.current desc){${fields}, "thumbnailUrl": listingThumbnail.asset->url}`);
const detailQuery = defineQuery(`*[${publishedEssay} && slug.current == $slug][0]{
  ${fields}, companionIntro,
  "featuredImage": listingThumbnail{${imageFields}},
  body[]{
    ...,
    _type == "image" => {
      ...,
      ${imageFields}
    }
  },
  "companion": companion->{title, "slug": slug.current}
}`);
const slugsQuery = defineQuery(`*[${publishedEssay}]{"slug": slug.current}`);

function cleanText(value?: string | null) {
  const trimmed = value?.trim();
  return trimmed || null;
}

function toEssayImage(image?: EssayImageProjection | null): EssayImageValue | null {
  const url = image?.url?.trim();
  if (!url) return null;

  return {
    url,
    alt: image?.alt,
    caption: image?.caption,
    width: Math.max(1, Math.round(image?.dimensions?.width || 1080)),
    height: Math.max(1, Math.round(image?.dimensions?.height || 1350)),
  };
}

function normalizeSummary(essay: EssaySummary): EssaySummary {
  return {
    ...essay,
    reviewSlug: cleanText(essay.reviewSlug),
    bookTitle: cleanText(essay.bookTitle),
    author: cleanText(essay.author),
    thumbnailUrl: cleanText(essay.thumbnailUrl),
  };
}

async function readEssays<T>(query: string, params: Record<string, string | null> = {}): Promise<T> {
  if ((await draftMode()).isEnabled) {
    const { data } = await sanityFetch({ query, params, stega: false, tags: ["essay", "review"] });
    return data as T;
  }
  // Read published content on request, including the current review reference after reassignment.
  return sanityClient.withConfig({ useCdn: false }).fetch<T>(query, params, {
    perspective: "published", stega: false, cache: "no-store",
  });
}

const localSummaries: EssaySummary[] = localEssays.map(({ slug, title, excerpt, categoryLabel }) => ({
  slug, title, excerpt, categoryLabel,
  reviewSlug: "jade-city", bookTitle: "Jade City", author: "Fonda Lee",
}));

export const getEssays = cache(async (reviewSlug: string | null = null): Promise<EssaySummary[]> => {
  if (await shouldUseSanityReviews()) {
    const essays = await readEssays<EssaySummary[]>(listQuery, { reviewSlug });
    return essays.map(normalizeSummary);
  }
  return localSummaries.filter(essay => !reviewSlug || essay.reviewSlug === reviewSlug);
});

export const getEssaySlugs = cache(async (): Promise<string[]> => {
  if (getReviewsSource() === "local") return localEssays.map(({ slug }) => slug);

  const essays = await sanityClient.withConfig({ useCdn: false }).fetch<{ slug?: string | null }[]>(
    slugsQuery,
    {},
    { perspective: "published", stega: false, cache: "no-store" },
  );
  return essays
    .map(({ slug }) => cleanText(slug))
    .filter((slug): slug is string => Boolean(slug));
});

export const getEssay = cache(async (slug: string) => {
  if (!(await shouldUseSanityReviews())) {
    const local = localEssays.find(essay => essay.slug === slug);
    const summary = localSummaries.find(essay => essay.slug === slug);
    return local && summary ? {
      ...summary,
      reviewUrl: local.reviewUrl,
      featuredImage: null,
      body: local.body,
      companionIntro: local.companionIntro,
      companion: localSummaries.find(essay => essay.slug === local.companionSlug),
    } : null;
  }
  const essay = await readEssays<EssayDetail | null>(detailQuery, { slug });
  if (!essay) return null;
  const summary = normalizeSummary(essay);
  return {
    ...summary,
    reviewUrl: summary.reviewSlug ? `/reviews/${summary.reviewSlug}` : null,
    featuredImage: toEssayImage(essay.featuredImage),
    body: <EssayBody value={essay.body || []} essayTitle={summary.title} />,
    companionIntro: essay.companionIntro,
    companion: essay.companion?.slug
      ? { title: essay.companion.title, slug: essay.companion.slug }
      : null,
  };
});
