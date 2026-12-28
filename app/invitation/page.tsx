import type { Metadata } from "next";
import Navigation from "@/components/Navigation";
import Footer from "@/components/Footer";
import Invitation from "./Invitation";

export const metadata: Metadata = {
  title: "Private invitation | Page Review Studio",
  description: "A private invitation from Page Review Studio.",
  robots: { index: false, follow: false, noarchive: true, nosnippet: true },
  referrer: "no-referrer",
  openGraph: null,
  twitter: null,
};

export default function InvitationPage() {
  return (
    <>
      <Navigation />
      <main>
        <Invitation />
        <noscript>Enable JavaScript to open your private invitation.</noscript>
      </main>
      <Footer />
    </>
  );
}
