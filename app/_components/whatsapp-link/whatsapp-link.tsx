import { MessageCircleIcon } from "~/components/icons";
import { WHATSAPP_URL } from "~/app/_constants/trip";
import { cn } from "~/utils/cn";

interface WhatsAppLinkProps {
  label?: string;
  className?: string;
}

// Secondary action: questions go straight to the founders on WhatsApp.
function WhatsAppLink({
  label = "Escribinos por WhatsApp",
  className,
}: WhatsAppLinkProps) {
  return (
    <a
      href={WHATSAPP_URL}
      target="_blank"
      rel="noopener noreferrer"
      className={cn(
        "inline-flex items-center gap-2 font-semibold underline decoration-2 underline-offset-[6px] hover:decoration-[3px] focus-visible:rounded-sm focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-primary",
        className,
      )}
    >
      <MessageCircleIcon className="size-5" />
      {label}
      <span className="sr-only">(se abre en una pestaña nueva)</span>
    </a>
  );
}

export default WhatsAppLink;
