import type { Metadata } from "next";
import { linkPreview } from "@/lib/link-preview";
import Image from "next/image";
import Link from "next/link";
import Footer from "@/components/Footer";
import Navigation from "@/components/Navigation";
import ReviewArtworkLink from "@/components/reviews/ReviewArtworkLink";
import SanityPreview from "@/components/SanityPreview";
import { getReviewPosts } from "@/lib/reviewRepository";
import { formatReviewDate } from "@/lib/reviews";

export const metadata: Metadata = {
  title: "Book Reviews | Page Review Studio",
  description:
    "Read my full-length book reviews, including craft notes, reading reflections, and complete reviews beyond social posts.",
  ...linkPreview("Book Reviews", "Book reviews and notes on the craft of writing from Page Review Studio."),
};

export default async function ReviewsPage() {
  const reviewPosts = await getReviewPosts();

  return (
    <>
      <Navigation />
      <main>
        <section className="bg-brand-brown py-20 text-brand-cream sm:py-28">
          <div className="container-page">
            <p className="eyebrow text-brand-tan">Book reviews</p>
            <h1 className="display mt-6 max-w-4xl text-6xl sm:text-7xl lg:text-8xl">The full review lives here.</h1>
            <p className="mt-8 max-w-2xl text-base leading-8 text-brand-tan">
              I share shorter reflections across social platforms. This archive is the lasting home for each complete review.
            </p>
          </div>
        </section>
        <section className="section-space">
          <div className="container-page grid gap-8 lg:grid-cols-3">
            {reviewPosts.map((post) => (
              <article key={post.slug} className="flex h-full flex-col border-t hairline pt-7">
                {post.heroImage ? (
                  <ReviewArtworkLink
                    slug={post.slug}
                    bookTitle={post.bookTitle}
                    className={`${post.coverTone} relative mb-7 flex overflow-hidden p-3 ${
                      post.coverTone === "bg-brand-tan" ? "text-brand-brown" : "text-brand-cream"
                    }`}
                  >
                    <div
                      className="relative w-full"
                      style={{ aspectRatio: post.heroAspect ?? 4 / 5 }}
                    >
                      <Image
                        src={post.heroImage}
                        alt={post.heroAlt ?? `${post.bookTitle} review artwork`}
                        fill
                        sizes="(max-width: 1024px) 100vw, 33vw"
                        className="object-contain transition-transform duration-700 group-hover:scale-[1.015]"
                      />
                    </div>
                  </ReviewArtworkLink>
                ) : (
                  <div
                    className={`${post.coverTone} relative mb-7 flex overflow-hidden p-3 ${
                      post.coverTone === "bg-brand-tan" ? "text-brand-brown" : "text-brand-cream"
                    }`}
                  >
                    <div className="flex min-h-56 w-full flex-col justify-between p-4">
                      <p className="eyebrow">{post.category}</p>
                      <div>
                        <h2 className="font-serif text-4xl leading-tight">{post.bookTitle}</h2>
                        <p className="mt-2 text-sm">by {post.author}</p>
                      </div>
                    </div>
                  </div>
                )}
                <div className="flex flex-wrap gap-x-5 gap-y-2 text-[.62rem] font-semibold uppercase tracking-[.15em] text-brand-muted">
                  <span>{formatReviewDate(post.date)}</span>
                  <span>{post.readingTime}</span>
                </div>
                <h3 className="mt-5 font-serif text-3xl leading-tight text-brand-brown">
                  <Link href={`/reviews/${post.slug}`} className="transition-colors hover:text-brand-blue">
                    {post.title}
                  </Link>
                </h3>
                <p className="mt-4 grow leading-7 text-brand-muted">{post.excerpt}</p>
                <Link
                  href={`/reviews/${post.slug}`}
                  className="mt-7 text-[.67rem] font-semibold uppercase tracking-[.16em] text-brand-blue transition-colors hover:text-brand-brown"
                >
                  Read full review
                </Link>
              </article>
            ))}
          </div>
        </section>
      </main>
      <Footer />
      <SanityPreview />
    </>
  );
}
