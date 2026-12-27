import { PortableText, type PortableTextBlock, type PortableTextComponents } from "@portabletext/react";
import EssayImage, { type EssayImageValue } from "./EssayImage";

type EssayBodyImage = {
  _type?: string;
  url?: string | null;
  alt?: string | null;
  caption?: string | null;
  dimensions?: { width?: number; height?: number } | null;
};

function toEssayImage(value: EssayBodyImage): EssayImageValue | null {
  const url = value.url?.trim();
  if (!url) return null;

  return {
    url,
    alt: value.alt,
    caption: value.caption,
    width: Math.max(1, Math.round(value.dimensions?.width || 1200)),
    height: Math.max(1, Math.round(value.dimensions?.height || 800)),
  };
}

export default function EssayBody({
  value,
  essayTitle,
}: {
  value: Array<PortableTextBlock | EssayBodyImage>;
  essayTitle: string;
}) {
  const components: PortableTextComponents = {
    types: {
      image: ({ value: imageValue }) => {
        const image = toEssayImage((imageValue || {}) as EssayBodyImage);
        if (!image) return null;
        return (
          <div className="py-3">
            <EssayImage image={image} fallbackAlt={essayTitle} />
          </div>
        );
      },
    },
  };

  return <PortableText value={value as PortableTextBlock[]} components={components} />;
}
