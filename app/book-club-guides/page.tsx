import type { Metadata } from "next";
import Image from "next/image";
import Navigation from "@/components/Navigation";
import Footer from "@/components/Footer";
import Button from "@/components/Button";
import GuideCheckoutButton from "@/components/GuideCheckoutButton";
import { bookClubGuides } from "@/lib/book-club-guides";
import { linkPreview } from "@/lib/link-preview";

const description =
  "Thoughtful, essay-driven reading guides for book clubs, librarians, and solo readers who aren’t ready to leave a story behind.";

export const metadata: Metadata = {
  title: "Book Club Guides | Page Review Studio",
  description,
  alternates: { canonical: "/book-club-guides" },
  ...linkPreview("Book Club Guides", description),
};

export default function BookClubGuidesPage() {
  const payhipLinks = {
    "jade-city": process.env.NEXT_PUBLIC_PAYHIP_JADE_CITY_URL,
    "jade-war": process.env.NEXT_PUBLIC_PAYHIP_JADE_WAR_URL,
  };

  return (
    <>
      <Navigation />
      <main>
        <section className="border-b border-brand-gold bg-brand-brown text-brand-cream">
          <div className="container-page grid gap-12 py-20 sm:py-28 lg:grid-cols-[1.1fr_.9fr] lg:items-end">
            <div>
              <p className="eyebrow text-brand-gold">For book clubs, librarians &amp; solo readers</p>
              <h1 className="display mt-6 max-w-3xl text-6xl sm:text-8xl">Book Club Guides</h1>
            </div>
            <div className="max-w-2xl text-brand-cream/85">
              <p className="font-serif text-2xl leading-snug text-brand-cream sm:text-3xl">Thoughtful, essay-driven reading guides for readers who aren’t ready to leave a story behind.</p>
              <p className="mt-6 leading-8">Most book club guides hand you ten generic questions and call it a day. Every Page Review Studio guide is built around a central human question—pairing original literary commentary with chapter-referenced discussion prompts, a Who’s who character refresher, a flexible session plan, and an ink-friendly printable handout.</p>
              <p className="mt-4 leading-8">Whether you’re hosting a lively group conversation or sitting quietly with a notebook on your own, these guides are designed to take you deeper into the story—and into what it reveals about us.</p>
              <Button href="/essays" variant="light" className="mt-8">Explore Beyond the Review essays</Button>
            </div>
          </div>
        </section>

        <section id="guides" className="container-page py-16 sm:py-24">
          <div className="mb-10 flex flex-col gap-4 border-b border-brand-steel/40 pb-6 sm:flex-row sm:items-end sm:justify-between">
            <div>
              <p className="eyebrow text-brand-blue">The Jade City Saga</p>
              <h2 className="display mt-3 text-5xl sm:text-6xl">Choose your reading companion</h2>
            </div>
            <p className="max-w-sm text-sm leading-6 text-brand-muted">Each guide is a downloadable PDF. Both are designed for readers who have finished the novel.</p>
          </div>

          <div className="grid gap-8 lg:grid-cols-2">
            {bookClubGuides.map((guide) => (
              <article key={guide.id} className="overflow-hidden border border-brand-steel/35 bg-white/55">
                <div className="grid sm:grid-cols-[.82fr_1.18fr]">
                  <div className="relative aspect-[.773] w-full self-start overflow-hidden bg-brand-brown">
                    <Image
                      src={guide.cover}
                      alt={`${guide.title} cover`}
                      fill
                      sizes="(max-width: 640px) 100vw, (max-width: 1024px) 42vw, 400px"
                      className="object-cover"
                      priority={guide.id === "jade-city"}
                    />
                  </div>
                  <div className="flex flex-col p-6 sm:p-8">
                    <p className="eyebrow text-brand-blue">{guide.pages}-page digital guide</p>
                    <h3 className="display mt-3 text-4xl leading-[.98] sm:text-5xl">{guide.title}</h3>
                    <p className="mt-3 font-serif text-xl leading-snug text-brand-muted">{guide.subtitle}</p>
                    <p className="mt-6 text-sm font-semibold uppercase tracking-[.08em] text-brand-blue">{guide.question}</p>
                    {"secondQuestion" in guide && <p className="mt-2 font-serif text-lg leading-snug">{guide.secondQuestion}</p>}
                    <p className="mt-5 text-sm leading-7">{guide.description}</p>
                    <h4 className="eyebrow mt-7 text-brand-blue">What’s inside</h4>
                    <ul className="mt-3 space-y-2 text-sm leading-6">
                      {guide.contents.map((item) => <li key={item} className="flex gap-3"><span aria-hidden="true" className="mt-[.72rem] h-1.5 w-1.5 shrink-0 bg-brand-gold" /><span>{item}</span></li>)}
                    </ul>
                    <div className="mt-7 border-t border-brand-steel/30 pt-5">
                      <p className="text-sm font-semibold text-brand-brown">{guide.spoiler} Designed for book clubs, libraries, and solo readers.</p>
                      <div className="mt-5 flex items-center justify-between gap-4">
                        <p className="font-serif text-3xl text-brand-brown">$12</p>
                        <GuideCheckoutButton payhipUrl={payhipLinks[guide.id]} />
                      </div>
                    </div>
                  </div>
                </div>
              </article>
            ))}
          </div>
        </section>
      </main>
      <Footer />
    </>
  );
}
