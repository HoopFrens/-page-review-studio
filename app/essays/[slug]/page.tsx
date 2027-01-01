import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import EssayImage from "@/components/essays/EssayImage";
import Footer from "@/components/Footer";
import Navigation from "@/components/Navigation";
import { getEssay, getEssaySlugs } from "@/lib/essayRepository";
import SanityPreview from "@/components/SanityPreview";
import { linkPreview } from "@/lib/link-preview";

type Props = { params: Promise<{ slug: string }> };

export const dynamicParams = true;

export async function generateStaticParams() {
  const slugs = await getEssaySlugs();
  return slugs.map((slug) => ({ slug }));
}

function essayBookSubtitle(bookTitle: string | null, author: string | null) {
  if (bookTitle && author) return `Beyond the Review | ${bookTitle} by ${author}`;
  if (bookTitle) return `Beyond the Review | ${bookTitle}`;
  return null;
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const essay = await getEssay(slug);
  if (!essay) notFound();
  const preview = linkPreview(essay.title, essay.excerpt);
  const image = essay.featuredImage;
  return {
    title: `${essay.title} | Page Review Studio`,
    description: essay.excerpt,
    alternates: { canonical: `/essays/${slug}` },
    ...preview,
    ...(image ? {
      openGraph: {
        ...preview.openGraph,
        images: [{ url: image.url, width: image.width, height: image.height, alt: image.alt?.trim() || essay.title }],
      },
      twitter: {
        ...preview.twitter,
        images: [image.url],
      },
    } : {}),
  };
}

export default async function EssayPage({ params }: Props) {
  const { slug } = await params;
  const essay = await getEssay(slug);
  if (!essay) notFound();
  const companion = essay.companion?.slug && essay.companion.slug !== slug ? essay.companion : null;
  const subtitle = essayBookSubtitle(essay.bookTitle, essay.author);
  const reviewLink = essay.reviewUrl && essay.bookTitle ? (
    <a href={essay.reviewUrl} className="font-medium text-brand-blue underline underline-offset-4">Read Krystal’s full review of <cite>{essay.bookTitle}</cite> →</a>
  ) : null;
  const showFooter = Boolean(companion || reviewLink);
  return (
    <>
      <Navigation />
      <main className="container-page py-12 sm:py-20">
        <article className="mx-auto max-w-[44rem]">
          <header className="border-b hairline pb-8">
            <Link href="/essays" className="text-sm text-brand-blue underline underline-offset-4">← All essays</Link>
            <h1 className="display mt-8 text-5xl sm:text-7xl">{essay.title}</h1>
            {subtitle ? <p className="mt-4 font-serif text-2xl italic">{subtitle}</p> : null}
            <p className="mt-3 text-sm">By Krystal Williams</p>
          </header>
          {essay.featuredImage ? (
            <div className="pt-8">
              {essay.reviewUrl && essay.bookTitle ? (
                <Link
                  href={essay.reviewUrl}
                  aria-label={`Read the review of ${essay.bookTitle}`}
                  className="group block"
                >
                  <EssayImage image={essay.featuredImage} fallbackAlt={essay.title} priority />
                </Link>
              ) : (
                <EssayImage image={essay.featuredImage} fallbackAlt={essay.title} priority />
              )}
            </div>
          ) : null}
          <div className="space-y-5 py-8 text-lg leading-8 [&_h2]:pt-4 [&_h2]:font-serif [&_h2]:text-4xl [&_blockquote]:border-l-2 [&_blockquote]:border-brand-gold [&_blockquote]:pl-5 [&_blockquote]:font-serif [&_blockquote]:text-2xl">
            {essay.body}
          </div>
          {showFooter ? (
            <footer className="space-y-4 border-t hairline pt-6">
              <p className="leading-7">
                <strong className="font-medium">Continue the conversation:</strong>{" "}
                {companion ? (
                  <>
                    {essay.companionIntro && `${essay.companionIntro} `}
                    <Link href={`/essays/${companion.slug}`} className="text-brand-blue underline underline-offset-4">{companion.title}</Link>.
                  </>
                ) : reviewLink}
              </p>
              {companion && reviewLink ? <p>{reviewLink}</p> : null}
            </footer>
          ) : null}
        </article>
      </main>
      <Footer />
      <SanityPreview />
    </>
  );
}
