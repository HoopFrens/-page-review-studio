import About from "@/components/About";
import Footer from "@/components/Footer";
import Hero from "@/components/Hero";
import Navigation from "@/components/Navigation";
import Reviews from "@/components/Reviews";
import SanityPreview from "@/components/SanityPreview";

export default function Home() {
  return (
    <>
      <Navigation />
      <main>
        <Hero />
        <Reviews />
        <About />
      </main>
      <Footer />
      <SanityPreview />
    </>
  );
}
