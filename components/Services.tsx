import type { editorialServices } from "@/lib/editorial-services";

export type ServiceRate = Pick<(typeof editorialServices)[number],
  "id" | "number" | "name" | "includes" | "deliverables" | "ideal" | "notes"
> & { investment: string; priceNote: string };

export default function Services({ services }: { services: ServiceRate[] }) {
  return (
    <>
      <section className="border-b border-brand-gold bg-brand-brown text-brand-cream">
        <div className="container-page grid gap-6 py-12 sm:py-16 lg:grid-cols-2 lg:items-end lg:gap-14">
          <div>
            <p className="eyebrow flex items-center gap-4 text-brand-gold">
              <span className="h-px w-10 bg-brand-gold" /> By invitation
            </p>
            <h1 className="display mt-5 text-5xl sm:text-7xl lg:text-8xl">Editorial rates</h1>
          </div>
          <p className="max-w-xl text-base leading-7 sm:text-lg sm:leading-8">
            Thank you for considering me for your manuscript. Here’s how I can help, what you’ll receive, and how I price each service. All rates are in U.S. dollars.
          </p>
        </div>
      </section>

      <section aria-label="Services and rates" className="container-page py-6 sm:py-10">
        {services.map(service => (
          <article key={service.id} className="border-b hairline py-7 sm:py-10">
            <div className="grid gap-5 md:grid-cols-[1.2fr_1fr] md:gap-10 lg:gap-14">
              <div className="flex gap-4 sm:gap-7">
                <span aria-hidden="true" className="eyebrow mt-2 text-brand-blue">{service.number}</span>
                <h2 className="max-w-lg font-serif text-3xl leading-tight sm:text-4xl lg:text-[2.6rem]">{service.name}</h2>
              </div>
              <div className="border-l-2 border-brand-gold pl-5 sm:pl-7">
                <p className="font-serif text-[1.65rem] font-semibold leading-tight text-brand-blue sm:text-3xl">{service.investment}</p>
                <p className="mt-1 text-sm leading-6">{service.priceNote}</p>
              </div>
            </div>
            <details className="group mt-5 sm:ml-11">
              <summary className="flex min-h-11 w-fit cursor-pointer list-none items-center gap-3 font-semibold text-brand-blue focus-visible:outline focus-visible:outline-2 [&::-webkit-details-marker]:hidden">
                <span aria-hidden="true" className="text-xl font-normal leading-none group-open:hidden">+</span>
                <span aria-hidden="true" className="hidden text-xl font-normal leading-none group-open:inline">−</span>
                What’s included<span className="sr-only"> in {service.name}</span>
              </summary>
              <div className="mt-4 grid gap-8 pb-3 leading-7 lg:grid-cols-2 lg:gap-14">
                <div className="space-y-4">
                  <p>{service.ideal}</p>
                  <h3 className="font-serif text-3xl">What you’ll receive</h3>
                  <p>{service.deliverables}</p>
                  {service.notes.map(note => <p key={note} className="text-sm leading-6">{note}</p>)}
                </div>
                <ul className="list-disc space-y-2 pl-5 marker:text-brand-blue">
                  {service.includes.map(item => <li key={item}>{item}</li>)}
                </ul>
              </div>
            </details>
          </article>
        ))}
      </section>

      <section className="container-page grid gap-8 pb-16 pt-6 md:grid-cols-[.8fr_1.2fr] md:gap-14 sm:pb-24">
        <div>
          <p className="eyebrow text-brand-blue">Project terms</p>
          <h2 className="display mt-4 text-5xl sm:text-6xl">Quotes &amp; payment</h2>
          <p className="mt-6 max-w-md leading-7">
            I base your quote on the word count of the manuscript you submit, the work it needs, and the scope we agree on. Extensive rewriting or multiple editing stages may require a custom estimate.
          </p>
          <p className="mt-4 max-w-md leading-7">
            Before we begin, I’ll send a written agreement covering the fee, timeline, deliverables, and revisions. I’ll reserve your place on my calendar once I receive the signed agreement and initial payment.
          </p>
        </div>
        <dl className="space-y-6 leading-7">
          <div>
            <dt className="font-serif text-3xl">Editing</dt>
            <dd className="mt-2">For projects under $2,000, you pay 50% up front and the balance before I release the final files.</dd>
            <dd className="mt-3">For projects of $2,000 or more, you pay 50% up front, 25% when I deliver the first half of your manuscript, and the final 25% before I release the completed files.</dd>
          </div>
          <div>
            <dt className="font-serif text-3xl">Critiques</dt>
            <dd className="mt-2">Payment is due in full at booking.</dd>
          </div>
          <div>
            <dt className="font-serif text-3xl">Collaborative projects</dt>
            <dd className="mt-2">We start with a paid pilot chapter. I’ll then send a written estimate. If we continue, a deposit starts the larger project, and I’ll invoice you at the end of each phase.</dd>
          </div>
        </dl>
      </section>

      <section className="border-y border-brand-gold bg-brand-blue text-brand-cream">
        <div className="container-page py-12 sm:py-16">
          <h2 className="display text-4xl sm:text-5xl">Let’s talk about your manuscript</h2>
          <p className="mt-5 max-w-2xl text-base leading-7">
            Reply to my invitation with your approximate word count, where you are in the writing process, and what you’d like help with. If you’re unsure which service fits, we can decide together.
          </p>
          <p className="mt-5 font-serif text-2xl italic">Krystal Williams</p>
        </div>
      </section>
    </>
  );
}
