// Content of the trip that's open right now. Source: the trip deck
// (brand-source/ARGENTINA-CÓRDOBA-FEBRERO2027.pdf). When the next trip
// opens, replace this file and the photos in public/trip/.

export const PRE_REGISTER_URL =
  "https://docs.google.com/forms/d/e/1FAIpQLScnZYZFdWN1kdYXmMLjOL_wvDlDd4b_Xq9s15IQQ7uOFMAIHw/viewform?usp=header";
export const WHATSAPP_URL = "https://wa.me/message/JGWMFK6EHUY4C1";
export const INSTAGRAM_URL = "https://www.instagram.com/pasajeavos/";

export const TRIP = {
  place: "Pueblo Mágico, Los Gigantes",
  region: "Córdoba, Argentina",
  dates: "24 al 28 de febrero de 2027",
  startDate: "2027-02-24",
  endDate: "2027-02-28",
  length: "4 noches y 5 días",
  priceUsd: 642,
} as const;

export interface TripDay {
  id: string;
  number: number;
  name: string;
  date: string;
  intro: string;
  schedule: string[];
  photo: { src: string; alt: string };
}

export const TRIP_DAYS: TripDay[] = [
  {
    id: "llegar",
    number: 1,
    name: "Llegar",
    date: "Miércoles 24 de febrero",
    intro:
      "Bienvenida a Pueblo Mágico. El primer día es para llegar tranquilas, acomodarnos y empezar a conocernos.",
    schedule: [
      "Recepción y entrega del kit de bienvenida.",
      "Círculo de bienvenida y presentación de la filosofía Pasaje A Vos.",
      "Picnic al atardecer y journaling.",
      "Primera cena compartida.",
    ],
    photo: {
      src: "/trip/dia-1-llegar.jpg",
      alt: "Una mujer camina con los brazos abiertos hacia un lago entre árboles.",
    },
  },
  {
    id: "reconocer",
    number: 2,
    name: "Reconocer",
    date: "Jueves 25 de febrero",
    intro: "Un día para honrar tu historia y abrirte a nuevas posibilidades.",
    schedule: [
      "Yoga y desayuno.",
      "Charla y dinámica sobre mentalidad emprendedora creativa.",
      "Almuerzo y tiempo de relax.",
      "Ritual de útero: un espacio de introspección, conexión, entrega y apertura a recibir.",
      "Sunset, cena compartida y fogón bajo las estrellas.",
    ],
    photo: {
      src: "/trip/dia-2-reconocer.jpg",
      alt: "Una de las organizadoras sonríe mientras toma una naranja de un árbol.",
    },
  },
  {
    id: "expandir",
    number: 3,
    name: "Expandir",
    date: "Viernes 26 de febrero",
    intro: "Tus ideas merecen espacio. Tus proyectos también.",
    schedule: [
      "Desayuno power networker.",
      "Workshop de marca personal y redes: herramientas para explorar y conectar con tu propia voz, tu identidad y tu manera de comunicar.",
      "Almuerzo y tiempo de relax.",
      "Taller de finanzas: tips y recursos prácticos para entender tus números, ordenar tus recursos y decidir con más claridad.",
      "Ceremonia de cacao y práctica de liderazgo: una herramienta de balance y proyección anual.",
      "Cena y noche de peli, porque también necesitamos aflojar, reírnos y disfrutar.",
    ],
    photo: {
      src: "/trip/dia-3-expandir.jpg",
      alt: "Mujeres trabajando juntas en una mesa con cuadernos, papeles y velas.",
    },
  },
  {
    id: "animarse",
    number: 4,
    name: "Animarse",
    date: "Sábado 27 de febrero",
    intro:
      "Un día para conectar con el cuerpo, la naturaleza, el juego y la capacidad de crear juntas.",
    schedule: [
      "Ceremonia de temazcal al amanecer.",
      "Desayuno después de la ceremonia.",
      "Trekking y aventura grupal, tarde de río con aguas cristalinas y picnic.",
      "Un día creativo con la energía de la naturaleza: pintura libre, fotografía y exploración artística.",
      "Actividad «Pasaje A Vos»: un espacio para compartir lo que tenés para dar.",
      "Cena y fogón de despedida.",
    ],
    photo: {
      src: "/trip/dia-4-animarse.jpg",
      alt: "Una mujer con gorra camina por un sendero de montaña entre arbustos.",
    },
  },
  {
    id: "integrar",
    number: 5,
    name: "Integrar y sembrar",
    date: "Domingo 28 de febrero",
    intro: "Porque el viaje termina, pero la comunidad sigue creciendo.",
    schedule: [
      "Yoga matutino y desayuno.",
      "Círculo de cierre y reflexión (sí, va a haber lágrimas).",
      "Espacio para compartir aprendizajes e intenciones.",
      "Nos despedimos con nuevas conexiones, recuerdos, herramientas y preguntas para seguir explorando una nueva manera de habitarnos.",
    ],
    photo: {
      src: "/trip/dia-5-integrar.jpg",
      alt: "Un grupo de mujeres con mochilas salta de alegría en un claro del bosque.",
    },
  },
];

export const INCLUDED = [
  "Alojamiento: 4 noches y 5 días en hospedaje compartido, entre el refugio y los domos geodésicos, en medio de la montaña.",
  "Todas las comidas y bebidas, más brunch disponible durante todo el día.",
  "Kit de bienvenida.",
  "Guía de actividades, workshops y talleres.",
  "Acompañamiento, gestión y organización de traslados.",
  "Material audiovisual de la experiencia.",
  "Muchísima inspiración y herramientas para llevarla a la práctica.",
];

export const NOT_INCLUDED = ["Vuelos o pasajes.", "Seguro de viaje."];

export const FOR_YOU_IF = [
  "Querés pasar de la relación de dependencia a una vida laboral independiente.",
  "Tenés un emprendimiento y querés potenciar tus ventas y llegar a más clientes.",
  "Tenés una idea de negocio, pero no sabés cómo llevarla a cabo.",
  "Querés crecer profesionalmente, cambiar de rol o encontrar nuevas oportunidades.",
  "Querés ejercer tu profesión de forma independiente.",
  "Sos freelancer y necesitás organizarte mejor para trabajar sin agotarte.",
  "Tu negocio funciona, pero sentís que perdiste la conexión con tu propósito.",
  "Querés emprender acompañada, conectar con otras mujeres y dejar de sentir que estás sola en el camino.",
];

export const VALUES = [
  "Libertad",
  "Cercanía",
  "Transparencia",
  "Honestidad",
  "Calidad",
  "Autenticidad",
  "Valentía",
  "Espiritualidad",
  "Desarrollo personal",
];

export const INVESTMENT_RETURNS = [
  "amigas",
  "claridad",
  "coraje",
  "herramientas",
  "tranquilidad",
  "inspiración",
  "enfoque",
  "confianza",
];

export const FOUNDERS = [
  {
    name: "Luz",
    src: "/trip/luz.jpg",
    width: 1600,
    height: 1200,
    alt: "Luz sonríe y sostiene una amatista frente a uno de sus ojos.",
  },
  {
    name: "Orne",
    src: "/trip/orne.jpg",
    width: 1199,
    height: 1600,
    alt: "Orne sonríe sentada en la arena de una playa al atardecer.",
  },
  {
    name: "Azu",
    src: "/trip/azul.jpg",
    width: 1200,
    height: 1600,
    alt: "Azul con gorra se saca una selfie en un camino de montaña.",
  },
] as const;
