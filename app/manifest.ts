import type { MetadataRoute } from "next";
import { SITE_NAME } from "~/app/_constants/site-name";

export default function manifest(): MetadataRoute.Manifest {
  return {
    name: SITE_NAME,
    short_name: SITE_NAME,
    description:
      "Viajes para mujeres creativas y emprendedoras: aventura, naturaleza, comunidad y herramientas para potenciar tus proyectos.",
    // Literal hex, not var(--color-primary): the Web App Manifest is
    // static JSON read by the OS/browser chrome outside any CSS context, so
    // it can't resolve a CSS custom property. theme_color matches
    // --color-primary and background_color matches the light
    // --color-background — keep in sync if those tokens ever change.
    theme_color: "#5a0528",
    background_color: "#fff361",
    display: "standalone",
    icons: [
      { src: "/icon-192.png", sizes: "192x192", type: "image/png" },
      { src: "/icon-512.png", sizes: "512x512", type: "image/png" },
      {
        src: "/maskable-512.png",
        sizes: "512x512",
        type: "image/png",
        purpose: "maskable",
      },
    ],
  };
}
