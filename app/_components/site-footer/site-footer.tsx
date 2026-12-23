import Image from "next/image";
import {
  INSTAGRAM_URL,
  PRE_REGISTER_URL,
  WHATSAPP_URL,
} from "~/app/_constants/trip";

const LINKS = [
  { href: INSTAGRAM_URL, label: "Instagram @pasajeavos" },
  { href: WHATSAPP_URL, label: "WhatsApp" },
  { href: PRE_REGISTER_URL, label: "Formulario de preinscripción" },
];

function SiteFooter() {
  return (
    <footer className="border-t-2 border-primary">
      <div className="mx-auto flex max-w-6xl flex-col gap-8 px-5 py-12 sm:px-8 md:flex-row md:items-center md:justify-between">
        <Image
          src="/brand/pasaje-a-vos-lockup.png"
          alt="Pasaje A Vos"
          width={1003}
          height={367}
          className="h-14 w-auto self-start md:self-auto"
        />
        <nav aria-label="Contacto">
          <ul className="flex flex-wrap gap-x-7 gap-y-3 font-semibold">
            {LINKS.map((link) => (
              <li key={link.href}>
                <a
                  href={link.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="underline decoration-2 underline-offset-[6px] focus-visible:rounded-sm focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-primary"
                >
                  {link.label}
                  <span className="sr-only">
                    {" "}
                    (se abre en una pestaña nueva)
                  </span>
                </a>
              </li>
            ))}
          </ul>
        </nav>
        <p className="text-sm">© {new Date().getFullYear()} Pasaje A Vos</p>
      </div>
    </footer>
  );
}

export default SiteFooter;
