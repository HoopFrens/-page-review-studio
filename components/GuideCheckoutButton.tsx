export default function GuideCheckoutButton({
  payhipUrl,
}: {
  payhipUrl?: string;
}) {
  if (!payhipUrl) {
    return (
      <div>
        <span className="inline-flex min-h-12 items-center border border-brand-steel/50 px-6 py-3 text-[.67rem] font-semibold uppercase tracking-[.16em] text-brand-muted">
          Payhip checkout setup in progress
        </span>
        <p className="mt-3 text-sm text-brand-muted">Online purchases will open here soon.</p>
      </div>
    );
  }

  return (
    <div>
      <a
        href={payhipUrl}
        target="_blank"
        rel="noopener noreferrer"
        className="inline-flex min-h-12 items-center justify-center border border-brand-blue bg-brand-blue px-6 py-3 text-[.67rem] font-semibold uppercase tracking-[.16em] text-brand-cream transition-colors hover:border-brand-brown hover:bg-brand-brown"
      >
        Buy on Payhip · $12
      </a>
    </div>
  );
}
