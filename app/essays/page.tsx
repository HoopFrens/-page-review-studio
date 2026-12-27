import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import Navigation from "@/components/Navigation";
import Footer from "@/components/Footer";
import { getEssays, type EssaySummary } from "@/lib/essayRepository";
import SanityPreview from "@/components/SanityPreview";
import { linkPreview } from "@/lib/link-preview";

const description = "Krystal Williams explores the questions that linger after reading, from character and relationships to moral dilemmas and the art of storytelling.";
export const metadata: Metadata = {
  title: "Essays · Beyond the Review | Page Review Studio",
  description,
  alternates: { canonical: "/essays" },
  ...linkPreview("Beyond the Review · Essays", description),
};

function essayGroupKey(essay: EssaySummary) {
  if (essay.reviewSlug) return `review:${essay.reviewSlug}`;
  if (essay.bookTitle) return `book:${essay.bookTitle.toLocaleLowerCase()}`;
  return "standalone";
}

function essayGroupHeadingId(key: string) {
  return `essays-${key.replace(/[^a-z0-9]+/gi, "-").replace(/^-+|-+$/g, "") || "group"}`;
}

export default async function EssaysPage() {
  const essays = await getEssays();
  const groups = new Map<string, EssaySummary[]>();
  for (const essay of essays) {
    const key = essayGroupKey(essay);
    const group = groups.get(key);
    if (group) group.push(essay);
    else groups.set(key, [essay]);
  }
  return (
    <>
      <Navigation />
      <main>
        <header className="border-b border-brand-gold bg-brand-brown text-brand-cream">
          <div className="container-page py-14 sm:py-20">
            <p className="eyebrow text-brand-gold">Essays</p>
            <h1 className="display mt-6 text-6xl sm:text-8xl">Beyond the Review</h1>
            <p className="mt-6 font-serif text-2xl italic sm:text-3xl">The last page isn't always the end of the conversation.</p>
          </div>
        </header>
        <div className="container-page grid gap-12 py-12 sm:py-16 lg:grid-cols-[1fr_.85fr] lg:gap-24">
          <div className="space-y-5 text-base leading-8 sm:text-lg sm:leading-8">
            <p>My book reviews explore the reading experience itself: the characters, the storytelling, the craft, and the lasting impressions a book leaves behind.</p>
            <p>Beyond the Review takes those conversations a little further.</p>
            <p>These essays explore the questions, ideas, and complexities of the human experience that emerge from the stories we read. Through reflections on character, relationships, moral dilemmas, and the art of storytelling, I invite readers to look beyond the narrative and consider what literature might reveal about ourselves and one another.</p>
            <p>The goal isn't always to arrive at an answer. Sometimes it's to examine our assumptions, consider unfamiliar perspectives, or develop a deeper understanding of why we think and choose as we do.</p>
            <p>Because sometimes the most meaningful part of a book is what it invites us to explore long after we've finished reading.</p>
          </div>
          <div className="space-y-10">
            {Array.from(groups, ([groupKey, group]) => {
              const first = group[0];
              const headingId = essayGroupHeadingId(groupKey);
              return (
                <section key={groupKey} aria-labelledby={headingId}>
                  <h2 id={headingId} className="eyebrow mb-4 text-brand-blue">
                    {first.bookTitle ? (
                      <>
                        Essays on <cite className="normal-case tracking-normal">{first.bookTitle}</cite>
                        {first.author ? <> by {first.author}</> : null}
                      </>
                    ) : "More essays"}
                  </h2>
                  <ul className="divide-y divide-brand-steel/50 border-y hairline">
                    {group.map(essay => (
                      <li key={essay.slug}>
                        <Link href={`/essays/${essay.slug}`} className="group block py-7">
                          <div className="flex items-start justify-between gap-3">
                            <div className="min-w-0">
                              {essay.categoryLabel && (
                                <p className="mb-2 text-xs font-medium uppercase tracking-wider text-brand-blue">{essay.categoryLabel}</p>
                              )}
                              <h3 className="font-serif text-4xl leading-tight group-hover:text-brand-blue">{essay.title}</h3>
                            </div>
                            {essay.thumbnailUrl && (
                              <Image src={essay.thumbnailUrl} alt="" width={80} height={80}
                                sizes="(min-width: 640px) 80px, 64px"
                                className="size-16 shrink-0 object-contain object-top sm:size-20" />
                            )}
                          </div>
                          <p className="mt-3 leading-7">{essay.excerpt}</p>
                          <span className="mt-4 inline-block text-sm text-brand-blue underline underline-offset-4">Read essay <span aria-hidden="true">→</span></span>
                        </Link>
                      </li>
                    ))}
                  </ul>
                </section>
              );
            })}
          </div>
        </div>
      </main>
      <Footer />
      <SanityPreview />
    </>
  );
}
