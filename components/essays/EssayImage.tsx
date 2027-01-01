import Image from "next/image";

export type EssayImageValue = {
  url: string;
  alt?: string | null;
  caption?: string | null;
  width: number;
  height: number;
};

export default function EssayImage({
  image,
  fallbackAlt,
  priority = false,
  sizes,
}: {
  image: EssayImageValue;
  fallbackAlt: string;
  priority?: boolean;
  sizes?: string;
}) {
  const portrait = image.height > image.width;
  const alt = image.alt?.trim() || fallbackAlt;

  return (
    <figure className={portrait ? "mx-auto w-full max-w-[22rem]" : "w-full"}>
      <div className="overflow-hidden border hairline bg-brand-cream p-2 sm:p-3">
        <Image
          src={image.url}
          alt={alt}
          width={image.width}
          height={image.height}
          sizes={sizes || (portrait ? "(min-width: 640px) 22rem, 80vw" : "(min-width: 768px) 44rem, 100vw")}
          className="h-auto w-full object-contain transition-transform duration-700 group-hover:scale-[1.015]"
          priority={priority}
        />
      </div>
      {image.caption?.trim() ? (
        <figcaption className="mt-3 text-center text-sm leading-6 text-brand-muted">{image.caption.trim()}</figcaption>
      ) : null}
    </figure>
  );
}
