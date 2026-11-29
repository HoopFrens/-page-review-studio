import type { Metadata } from "next";
import { Cormorant_Garamond, Inter } from "next/font/google";
import { linkPreview } from "@/lib/link-preview";
import "./globals.css";

const cormorant = Cormorant_Garamond({
  subsets: ["latin"],
  variable: "--font-cormorant",
  display: "swap",
  weight: ["400", "500", "600"],
});

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: new URL("https://pagereviewstudio.com"),
  title: "Page Review Studio | Book Reviews & Essays",
  description: "Read Krystal Williams’s book reviews and Beyond the Review essays, and explore Book Club Guides.",
  ...linkPreview("Page Review Studio", "Book reviews, essays, and conversations about the stories we read."),
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en" className="scroll-smooth">
      <body className={`${cormorant.variable} ${inter.variable}`}>{children}</body>
    </html>
  );
}
