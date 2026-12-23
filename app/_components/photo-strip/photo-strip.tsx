import Image from "next/image";
import WashiTape, { type WashiColor } from "~/app/_components/washi-tape";
import { cn } from "~/utils/cn";

interface StripPhoto {
  src: string;
  alt: string;
  width: number;
  height: number;
}

interface PhotoStripProps {
  photos: StripPhoto[];
  caption: string;
  /** `sizes` for each frame of the strip. */
  sizes: string;
  tapeColor?: WashiColor;
  className?: string;
}

// A photo-booth strip taped into the journal: several frames side by side
// on one mount, sharing a single caption.
function PhotoStrip({
  photos,
  caption,
  sizes,
  tapeColor = "terracotta",
  className,
}: PhotoStripProps) {
  return (
    <figure
      className={cn(
        "settle relative bg-brand-yellow-100 p-2.5 pb-3 text-brand-plum-950 shadow-[0_18px_36px_-12px_rgb(61_0_25/0.45)] sm:p-3",
        className,
      )}
    >
      <div className="grid grid-cols-3 gap-1.5">
        {photos.map((photo) => (
          <Image
            key={photo.src}
            src={photo.src}
            alt={photo.alt}
            width={photo.width}
            height={photo.height}
            sizes={sizes}
            className="aspect-[3/4] w-full object-cover"
          />
        ))}
      </div>
      <figcaption className="pt-2.5 text-sm leading-snug italic sm:text-base">
        {caption}
      </figcaption>
      <WashiTape color={tapeColor} position="center" />
    </figure>
  );
}

export default PhotoStrip;
