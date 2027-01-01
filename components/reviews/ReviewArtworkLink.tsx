import Link from "next/link";
import type { ReactNode } from "react";

export function reviewArtworkLabel(bookTitle: string) {
  return `Read the review of ${bookTitle}`;
}

export default function ReviewArtworkLink({
  slug,
  bookTitle,
  className = "",
  children,
}: {
  slug: string;
  bookTitle: string;
  className?: string;
  children: ReactNode;
}) {
  return (
    <Link
      href={`/reviews/${slug}`}
      aria-label={reviewArtworkLabel(bookTitle)}
      className={`group ${className}`.trim()}
    >
      {children}
    </Link>
  );
}
