import type { Metadata } from "next";
import Audience from "~/app/_components/audience";
import Closing from "~/app/_components/closing";
import Founders from "~/app/_components/founders";
import Hero from "~/app/_components/hero";
import Investment from "~/app/_components/investment";
import Place from "~/app/_components/place";
import SiteFooter from "~/app/_components/site-footer";
import SiteHeader from "~/app/_components/site-header";
import TripDays from "~/app/_components/trip-days";
import { SITE_NAME } from "~/app/_constants/site-name";
import { SITE_URL } from "~/app/_constants/site-url";
import { PRE_REGISTER_URL, TRIP } from "~/app/_constants/trip";

const DESCRIPTION =
  "Viaje para mujeres creativas y emprendedoras: 5 días en las sierras de Córdoba con aventura, naturaleza, comunidad y herramientas para tus proyectos.";

export const metadata: Metadata = {
  title: { absolute: `${SITE_NAME} · La aventura de ser quien viniste a ser` },
  description: DESCRIPTION,
  alternates: { canonical: "/" },
  openGraph: {
    type: "website",
    locale: "es_AR",
    siteName: SITE_NAME,
    title: `${SITE_NAME}: un viaje para volver a vos`,
    description: DESCRIPTION,
    images: [
      {
        url: "/trip/fogon-ronda.jpg",
        width: 1600,
        height: 1200,
        alt: "Mujeres en ronda alrededor de un fogón en las sierras.",
      },
    ],
  },
};

const eventJsonLd = {
  "@context": "https://schema.org",
  "@type": "Event",
  name: `${SITE_NAME}: ${TRIP.place}, ${TRIP.region}`,
  description: DESCRIPTION,
  startDate: TRIP.startDate,
  endDate: TRIP.endDate,
  eventStatus: "https://schema.org/EventScheduled",
  eventAttendanceMode: "https://schema.org/OfflineEventAttendanceMode",
  image: [`${SITE_URL}/trip/fogon-ronda.jpg`],
  location: {
    "@type": "Place",
    name: TRIP.place,
    address: {
      "@type": "PostalAddress",
      addressRegion: "Córdoba",
      addressCountry: "AR",
    },
  },
  organizer: { "@type": "Organization", name: SITE_NAME, url: SITE_URL },
  offers: {
    "@type": "Offer",
    price: TRIP.priceUsd,
    priceCurrency: "USD",
    availability: "https://schema.org/LimitedAvailability",
    url: PRE_REGISTER_URL,
  },
};

export default function Home() {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(eventJsonLd).replace(/</g, "\\u003c"),
        }}
      />
      <SiteHeader />
      <main className="flex-1 overflow-x-clip">
        <Hero />
        <Audience />
        <Place />
        <TripDays />
        <Founders />
        <Investment />
        <Closing />
      </main>
      <SiteFooter />
    </>
  );
}
