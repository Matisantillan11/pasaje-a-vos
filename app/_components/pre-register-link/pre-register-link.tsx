import { ArrowUpRightIcon } from "~/components/icons";
import { Button } from "~/components/ui";
import { PRE_REGISTER_URL } from "~/app/_constants/trip";
import { cn } from "~/utils/cn";

interface PreRegisterLinkProps {
  label?: string;
  size?: "default" | "lg";
  className?: string;
}

// The page's primary action: opens the pre-registration Google Form.
function PreRegisterLink({
  label = "Quiero preinscribirme",
  size = "lg",
  className,
}: PreRegisterLinkProps) {
  return (
    <Button asChild size={size} className={cn("font-bold", className)}>
      <a href={PRE_REGISTER_URL} target="_blank" rel="noopener noreferrer">
        {label}
        <ArrowUpRightIcon />
        <span className="sr-only">(se abre en una pestaña nueva)</span>
      </a>
    </Button>
  );
}

export default PreRegisterLink;
