import Image from "next/image";
import WashiTape, {
  type WashiColor,
  type WashiPosition,
} from "~/app/_components/washi-tape";
import { cn } from "~/utils/cn";

interface TapedPhotoProps {
  src: string;
  alt: string;
  width: number;
  height: number;
  /** Handwritten-style caption under the print. */
  caption?: string;
  /** `sizes` for next/image: how wide the print renders at each breakpoint. */
  sizes: string;
  /** Which corner the washi tape holds. */
  tape?: WashiPosition;
  tapeColor?: WashiColor;
  priority?: boolean;
  /** Aspect ratio of the print, e.g. `aspect-[4/5]`. */
  aspect?: string;
  /** Rotation and placement utilities (e.g. `-rotate-3`). */
  className?: string;
}

// A photo print pasted into the travel journal: pale mount, soft drop
// shadow, a strip of washi tape and an optional caption.
function TapedPhoto({
  src,
  alt,
  width,
  height,
  caption,
  sizes,
  tape = "center",
  tapeColor = "terracotta",
  priority = false,
  aspect = "aspect-[4/5]",
  className,
}: TapedPhotoProps) {
  return (
    <figure
      className={cn(
        "settle relative bg-brand-yellow-100 p-2.5 pb-3 text-brand-plum-950 shadow-[0_18px_36px_-12px_rgb(61_0_25/0.45)] sm:p-3",
        className,
      )}
    >
      <Image
        src={src}
        alt={alt}
        width={width}
        height={height}
        sizes={sizes}
        priority={priority}
        className={cn("w-full object-cover", aspect)}
      />
      {caption && (
        <figcaption className="pt-2.5 text-sm leading-snug italic sm:text-base">
          {caption}
        </figcaption>
      )}
      <WashiTape color={tapeColor} position={tape} />
    </figure>
  );
}

export default TapedPhoto;
