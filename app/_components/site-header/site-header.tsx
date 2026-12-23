import Image from "next/image";
import PreRegisterLink from "~/app/_components/pre-register-link";

const NAV_LINKS = [
  { href: "#el-lugar", label: "El lugar" },
  { href: "#los-5-dias", label: "Los 5 días" },
  { href: "#quienes-somos", label: "Quiénes somos" },
  { href: "#inversion", label: "Inversión" },
];

function SiteHeader() {
  return (
    <header className="sticky top-0 z-30 border-b border-primary/15 bg-background/95 backdrop-blur-sm">
      <div className="mx-auto flex max-w-6xl items-center justify-between gap-6 px-5 py-3 sm:px-8">
        <a
          href="#inicio"
          className="shrink-0 focus-visible:rounded-sm focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-primary"
        >
          <Image
            src="/brand/pasaje-a-vos-lockup.png"
            alt="Pasaje A Vos: la aventura de ser quien viniste a ser"
            width={1003}
            height={367}
            priority
            className="h-11 w-auto sm:h-12"
          />
        </a>
        <nav aria-label="Secciones" className="hidden lg:block">
          <ul className="flex items-center gap-8 text-base font-semibold">
            {NAV_LINKS.map((link) => (
              <li key={link.href}>
                <a
                  href={link.href}
                  className="underline-offset-[6px] hover:underline focus-visible:rounded-sm focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-primary"
                >
                  {link.label}
                </a>
              </li>
            ))}
          </ul>
        </nav>
        <PreRegisterLink label="Preinscribirme" size="default" />
      </div>
    </header>
  );
}

export default SiteHeader;
