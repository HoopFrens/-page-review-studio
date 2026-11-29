import type { Metadata } from "next";
import Navigation from "@/components/Navigation";
import Footer from "@/components/Footer";
import Button from "@/components/Button";
import { linkPreview } from "@/lib/link-preview";

const description = "Discussion guides for your next book club meeting are coming soon to Page Review Studio.";

export const metadata: Metadata = {
  title: "Book Club Guides | Page Review Studio",
  description,
  alternates: { canonical: "/book-club-guides" },
  ...linkPreview("Book Club Guides", description),
};

export default function BookClubGuidesPage() {
  return (
    <>
      <Navigation />
      <main className="border-b border-brand-gold bg-brand-brown text-brand-cream">
        <div className="container-page py-20 sm:py-28">
          <p className="eyebrow text-brand-gold">Coming soon</p>
          <h1 className="display mt-6 text-6xl sm:text-8xl">Book Club Guides</h1>
          <p className="mt-6 max-w-xl text-lg leading-8">Our first discussion guide is on its way. For a question to bring to your next meeting, start with a Beyond the Review essay.</p>
          <Button href="/essays" variant="light" className="mt-8">Explore the essays</Button>
        </div>
      </main>
      <Footer />
    </>
  );
}
