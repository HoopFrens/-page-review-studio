import Reveal from "./Reveal";

export default function About() {
  return (
    <section id="about" className="section-space scroll-mt-20 border-t hairline">
      <div className="container-page">
        <Reveal>
          <div className="grid gap-8 lg:grid-cols-2 lg:items-end">
            <div>
              <p className="eyebrow text-brand-blue">About Krystal</p>
              <h2 className="display mt-6 max-w-xl text-5xl sm:text-6xl">I’m an English major who turned a love of language into a craft.</h2>
            </div>
            <p className="max-w-xl text-lg leading-8">I built Page Review Studio from a lifelong relationship with language: the kind that begins with reading closely, writing often, and noticing the sentence beneath the sentence.</p>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
