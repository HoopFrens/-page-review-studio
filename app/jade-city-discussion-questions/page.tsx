import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import Navigation from "@/components/Navigation";
import Footer from "@/components/Footer";
import Button from "@/components/Button";
import { linkPreview } from "@/lib/link-preview";

const title = "Jade City Discussion Questions for Solo Readers & Clubs";
const description =
  "Four free, spoiler-free Jade City discussion questions from Page Review Studio, for readers reflecting alone or with a book club.";

export const metadata: Metadata = {
  title,
  description,
  alternates: { canonical: "/jade-city-discussion-questions" },
  ...linkPreview(title, description),
};

const questions = [
  {
    number: "1.",
    text: "How far are you willing to go to keep a promise?",
    source: "From the Jade City Book Club Guide, page 1",
  },
  {
    number: "2.",
    text: "Is loyalty still a virtue even when it starts to transgress your own personal values?",
    source: "From the Jade City Book Club Guide, page 6",
  },
  {
    number: "3.",
    text: "How do you tell the difference between a promise that is difficult to keep and one that is wrong to keep? Was there a moment in the book that made you think about that?",
    source: "From the Jade City Book Club Guide, page 13",
  },
  {
    number: "4.",
    text: "Family, clan, or self: which character do you think wrestled the most with issues of loyalty? What led you to that answer?",
    source: "From the Jade City Book Club Guide, page 20",
  },
] as const;

const keepReading = [
  {
    href: "/reviews/jade-city",
    label: "Jade City Review: Divided Loyalties and a World Worth Returning To",
  },
  {
    href: "/essays/what-loyalty-asks-of-us",
    label: "What Loyalty Asks of Us",
  },
  {
    href: "/essays/the-weight-of-two-promises",
    label: "The Weight of Two Promises",
  },
] as const;

const guidePreviews = [
  {
    src: "/images/jade-city-discussion-questions/jade-city-guide-cover-ipad.jpg",
    alt: "iPad showing the cover of the Jade City Book Club Guide",
    width: 1400,
    height: 932,
  },
  {
    src: "/images/jade-city-discussion-questions/jade-city-guide-essay-ipad.jpg",
    alt: "iPad showing the What Loyalty Asks of Us essay opener from the Jade City Book Club Guide",
    width: 1400,
    height: 933,
  },
] as const;

export default function JadeCityDiscussionQuestionsPage() {
  return (
    <>
      <Navigation />
      <main>
        <header className="border-b border-brand-gold bg-brand-brown text-brand-cream">
          <div className="container-page py-14 sm:py-20">
            <h1 className="display max-w-4xl text-5xl sm:text-7xl">Jade City Discussion Questions</h1>
            <p className="mt-6 max-w-3xl font-serif text-2xl italic leading-snug text-brand-cream sm:text-3xl">
              For readers who have finished Fonda Lee’s Jade City, book one of the Green Bone Saga.
            </p>
          </div>
        </header>

        <article className="container-page py-12 sm:py-20">
          <div className="mx-auto max-w-[44rem] space-y-5 text-lg leading-8">
            <p className="eyebrow text-brand-blue">A free sneak peek from the Jade City Book Club Guide</p>
            <p>
              I’ve been thinking about loyalty ever since I finished Jade City. The moments that stayed with me were the ones where a character was pulled between people, promises, and personal values. I’m just as interested in what those conflicts reveal about the people experiencing them, and in what they might reveal about me.
            </p>
            <p>
              If you’ve finished the book and have no one to talk to about it yet, these four questions are a place to start. There are no right answers, and you don’t need to answer all of them. Choose the one that brings something up for you.
            </p>

            <section className="pt-6" aria-labelledby="four-questions">
              <h2 id="four-questions" className="font-serif text-4xl leading-tight sm:text-5xl">
                Four questions to sit with
              </h2>
              <ol className="mt-8 space-y-8">
                {questions.map((question) => (
                  <li key={question.number} className="border-l-2 border-brand-gold pl-5">
                    <p>
                      <strong className="font-medium">{question.number}</strong> {question.text}
                    </p>
                    <p className="mt-2 font-serif text-lg italic leading-snug text-brand-muted">{question.source}</p>
                  </li>
                ))}
              </ol>
            </section>

            <section className="pt-6" aria-labelledby="how-to-use">
              <h2 id="how-to-use" className="font-serif text-4xl leading-tight sm:text-5xl">
                How to use these questions
              </h2>
              <p className="mt-6">
                <strong className="font-medium">On your own:</strong> Choose one question, write your answer in a notebook, and then ask yourself, “What made me think that?”
              </p>
              <p className="mt-4">
                <strong className="font-medium">With a book club:</strong> Choose one or two questions to open with, and give a worthwhile conversation room to continue.
              </p>
            </section>

            <section className="pt-6" aria-labelledby="want-to-go-further">
              <h2 id="want-to-go-further" className="font-serif text-4xl leading-tight sm:text-5xl">
                Want to go further?
              </h2>
              <p className="mt-6">
                The <em>Jade City</em> Book Club Guide is a 21-page companion for book clubs and solo readers who have finished the novel. It brings both of my <em>Jade City</em> loyalty essays (also published on the site) together in one beautifully designed, full-color guide, alongside the full set of chapter-referenced discussion questions, a Who’s Who character list, a flexible 45-minute session plan for book clubs, and a printable reader handout. If you’re reading on your own, you can use the same questions with a notebook at your own pace. The full guide contains spoilers for <em>Jade City</em> and is $12.
              </p>
              <div className="mt-8 grid gap-5 sm:grid-cols-2">
                {guidePreviews.map((preview) => (
                  <figure
                    key={preview.src}
                    className="overflow-hidden rounded-md border border-brand-steel/35 bg-white/55 shadow-[0_16px_36px_rgb(54_60_73_/_0.12)]"
                  >
                    <Image
                      src={preview.src}
                      alt={preview.alt}
                      width={preview.width}
                      height={preview.height}
                      sizes="(max-width: 640px) 100vw, 22rem"
                      className="h-auto w-full"
                    />
                  </figure>
                ))}
              </div>
              <Button href="/book-club-guides" className="mt-8">
                Explore the Jade City Book Club Guide
              </Button>
            </section>

            <section className="border-t hairline pt-8" aria-labelledby="keep-reading">
              <h2 id="keep-reading" className="font-serif text-4xl leading-tight sm:text-5xl">
                Keep reading about Jade City
              </h2>
              <ul className="mt-6 space-y-3">
                {keepReading.map((item) => (
                  <li key={item.href}>
                    <Link href={item.href} className="text-brand-blue underline underline-offset-4">
                      {item.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </section>
          </div>
        </article>
      </main>
      <Footer />
    </>
  );
}
