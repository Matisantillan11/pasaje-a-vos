import Image from "next/image";
import { cn } from "~/utils/cn";

export type WashiColor = "terracotta" | "lilac";
export type WashiPosition = "left" | "right" | "center";

interface WashiTapeProps {
  color?: WashiColor;
  position?: WashiPosition;
  className?: string;
}

const POSITION = {
  left: "-left-4 -top-3 -rotate-[18deg]",
  right: "-right-4 -top-3 rotate-[16deg]",
  center: "left-1/2 -top-4 -translate-x-1/2 -rotate-2",
} as const;

// A strip of washi tape holding a print or note onto the journal page.
// Decorative: hidden from assistive tech.
function WashiTape({
  color = "terracotta",
  position = "center",
  className,
}: WashiTapeProps) {
  return (
    <Image
      src={`/trip/washi-${color}.png`}
      alt=""
      width={120}
      height={42}
      className={cn(
        "pointer-events-none absolute z-10 w-24 opacity-90 sm:w-28",
        POSITION[position],
        className,
      )}
    />
  );
}

export default WashiTape;
