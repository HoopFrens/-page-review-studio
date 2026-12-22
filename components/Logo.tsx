import Image from "next/image";
import darkLogo from "@/public/brand/page-review-studio-logo.png";
import lightCreamLogo from "@/public/brand/page-review-studio-logo-light-cream.png";
import { logoArtwork } from "@/lib/brand";

type LogoProps = {
  tone?: "on-light" | "on-dark";
  decorative?: boolean;
  preload?: boolean;
  className?: string;
};

export default function PageReviewLogo({
  tone = "on-light",
  decorative = false,
  preload = false,
  className = "",
}: LogoProps) {
  const artwork = tone === "on-dark"
    ? {
        source: lightCreamLogo,
        width: 3750,
        viewport: { x: 160, y: 214, width: 3474, height: 404 },
      }
    : { source: darkLogo, ...logoArtwork };

  return (
    <span className={`inline-flex shrink-0 items-center justify-center ${tone === "on-light" ? "bg-brand-cream" : ""} ${className}`}>
      <span
        className="relative block w-full overflow-hidden"
        style={{ aspectRatio: `${artwork.viewport.width} / ${artwork.viewport.height}` }}
      >
        <Image
          src={artwork.source}
          alt={decorative ? "" : "Page Review Studio"}
          className="absolute h-auto max-w-none"
          style={{
            width: `${artwork.width / artwork.viewport.width * 100}%`,
            left: `${-artwork.viewport.x / artwork.viewport.width * 100}%`,
            top: `${-artwork.viewport.y / artwork.viewport.height * 100}%`,
          }}
          sizes={`(max-width: 640px) ${Math.ceil(288 * artwork.width / artwork.viewport.width)}px, ${Math.ceil(352 * artwork.width / artwork.viewport.width)}px`}
          preload={preload}
        />
      </span>
    </span>
  );
}
