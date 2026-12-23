import { ArrowUpRight } from "lucide-react";
import { IconProps } from "./icon-props";

function ArrowUpRightIcon({
  "aria-hidden": ariaHidden = true,
  "aria-label": ariaLabel,
  ...props
}: IconProps) {
  return (
    <ArrowUpRight
      aria-hidden={ariaHidden ?? !ariaLabel}
      aria-label={ariaLabel}
      {...props}
    />
  );
}

export default ArrowUpRightIcon;
