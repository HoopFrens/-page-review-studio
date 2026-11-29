import Reveal from "./Reveal";

const metrics = [["10+", "Years Editorial Experience"], ["1:1", "Direct Collaboration"]];

export default function Authority() {
  return <section className="bg-brand-blue text-brand-cream"><div className="container-page section-space"><Reveal><div className="grid gap-10 lg:grid-cols-[.8fr_1.2fr]"><div><p className="eyebrow">A considered practice</p><h2 className="display mt-6 text-5xl sm:text-6xl">Experience in the margins. Clarity on the page.</h2></div><p className="max-w-xl self-end text-base leading-8">Krystal has led writers and producers and overseen content projects for clients. At Page Review Studio, she works with fiction and narrative nonfiction writers on the shape of a chapter and the rhythm of a sentence.</p></div><div className="mt-16 grid border-y border-brand-cream/40 sm:grid-cols-2">{metrics.map(([number, label], i) => <div key={label} className={`py-8 sm:px-7 lg:py-10 ${i > 0 ? "sm:border-l sm:border-brand-cream/40" : ""}`}><p className="font-serif text-5xl text-brand-gold">{number}</p><p className="mt-2 text-[.64rem] font-semibold uppercase tracking-[.15em]">{label}</p></div>)}</div></Reveal></div></section>;
}
