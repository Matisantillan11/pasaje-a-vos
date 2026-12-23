import { MessageCircle } from "lucide-react";
import { IconProps } from "./icon-props";

function MessageCircleIcon({
  "aria-hidden": ariaHidden = true,
  "aria-label": ariaLabel,
  ...props
}: IconProps) {
  return (
    <MessageCircle
      aria-hidden={ariaHidden ?? !ariaLabel}
      aria-label={ariaLabel}
      {...props}
    />
  );
}

export default MessageCircleIcon;
