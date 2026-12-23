import "./globals.css";

import { Montserrat } from "next/font/google";

import type { Metadata } from "next";
import { ThemeProvider } from "~/providers";
import { Toaster } from "~/components/ui";
import { TrpcProvider } from "~/widgets/trpc/client";
import { SITE_URL } from "~/app/_constants/site-url";
import { SITE_NAME } from "~/app/_constants/site-name";

const montserrat = Montserrat({
  variable: "--font-montserrat",
  subsets: ["latin"],
  style: ["normal", "italic"],
});

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: { default: SITE_NAME, template: `%s · ${SITE_NAME}` },
  description:
    "Viajes para mujeres creativas y emprendedoras: aventura, naturaleza, comunidad y herramientas para potenciar tus proyectos.",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    // suppressHydrationWarning: next-themes sets the theme class on <html> before hydration.
    <html
      lang="es-AR"
      className={`${montserrat.variable} h-full antialiased`}
      suppressHydrationWarning
    >
      <body className="min-h-full flex flex-col font-sans">
        <TrpcProvider>
          <ThemeProvider>
            {children}
            <Toaster />
          </ThemeProvider>
        </TrpcProvider>
      </body>
    </html>
  );
}
