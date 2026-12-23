import { CheckIcon, XIcon } from "~/components/icons";
import PreRegisterLink from "~/app/_components/pre-register-link";
import WashiTape from "~/app/_components/washi-tape";
import WhatsAppLink from "~/app/_components/whatsapp-link";
import {
  INCLUDED,
  INVESTMENT_RETURNS,
  NOT_INCLUDED,
  TRIP,
} from "~/app/_constants/trip";

const CONDITIONS = [
  {
    title: "Reservá con una seña del 25%",
    body: "La seña no es reembolsable. Si por fuerza mayor no podés viajar, buscamos una solución en conjunto.",
  },
  {
    title: "Cuotas sin interés",
    body: "La cantidad de cuotas depende del momento en que dejes la seña.",
  },
  {
    title: "Transferencia en pesos o en USD",
    body: "El precio en pesos se calcula con la cotización del dólar blue (vendedor) del día en que pagás.",
  },
];

function Investment() {
  return (
    <section
      id="inversion"
      aria-labelledby="investment-title"
      className="mx-auto max-w-6xl px-5 py-24 sm:px-8 lg:py-32"
    >
      <h2
        id="investment-title"
        className="max-w-3xl text-[clamp(2.25rem,5vw,4rem)] leading-[0.98] font-black tracking-[-0.035em] text-balance"
      >
        Todo lo que incluye, sin letra chica
      </h2>

      <div className="mt-14 grid gap-16 lg:grid-cols-[1.15fr_1fr] lg:gap-16">
        <div>
          <h3 className="text-xl font-black">Incluye</h3>
          <ul className="mt-5 space-y-4">
            {INCLUDED.map((item) => (
              <li key={item} className="flex gap-3.5 text-lg leading-snug">
                <CheckIcon className="mt-1 size-5 shrink-0" strokeWidth={3} />
                {item}
              </li>
            ))}
          </ul>
          <h3 className="mt-12 text-xl font-black">No incluye</h3>
          <ul className="mt-5 space-y-4">
            {NOT_INCLUDED.map((item) => (
              <li key={item} className="flex gap-3.5 text-lg leading-snug">
                <XIcon className="mt-1 size-5 shrink-0" strokeWidth={3} />
                {item}
              </li>
            ))}
          </ul>
        </div>

        {/* The price is a page taped into the journal, not a card. */}
        <div className="settle relative self-start p-7 text-brand-plum-950 sm:p-9">
          <div
            aria-hidden="true"
            className="absolute inset-0 rotate-1 bg-brand-yellow-100 shadow-[0_24px_48px_-20px_rgb(61_0_25/0.55)]"
          />
          <WashiTape color="lilac" position="center" />
          <p className="absolute -top-8 right-3 z-20 sm:-right-5 grid size-24 rotate-12 place-items-center rounded-full bg-brand-plum-900 text-center text-sm leading-tight font-black text-brand-yellow-400 shadow-[0_10px_24px_-8px_rgb(61_0_25/0.5)] sm:size-28 sm:text-base">
            Cupos
            <br />
            limitados
          </p>
          <h3 className="relative text-xl font-black">Inversión</h3>
          <p className="relative mt-2 flex items-baseline gap-3">
            <span className="text-7xl leading-none font-black tracking-[-0.04em] tabular-nums">
              {TRIP.priceUsd}
            </span>
            <span className="text-2xl font-black">USD</span>
          </p>
          <p className="relative mt-3 text-base">
            Por persona · {TRIP.length} · {TRIP.dates}
          </p>

          <h3 className="relative mt-9 text-lg font-black">Promos</h3>
          <ul className="relative mt-2 divide-y-2 divide-dashed divide-brand-plum-900/40 border-y-2 border-dashed border-brand-plum-900/40">
            <li className="py-4">
              <p className="flex flex-wrap items-baseline justify-between gap-x-3">
                <span className="font-black">Pack Amichas</span>
                <span className="rounded-full bg-brand-plum-900 px-3 py-0.5 font-black text-white tabular-nums">
                  610 USD c/u
                </span>
              </p>
              <p className="mt-1.5 text-base leading-snug">
                Hasta el 19 de enero de 2027, para dos que reservan juntas: tu
                amiga, tu socia o tu colega. Ahorran 64 USD entre las dos. No se
                combina con otras promos.
              </p>
            </li>
            <li className="relative py-4 pr-28 sm:pr-40">
              <p className="font-black">Team Pioneras</p>
              <p className="text-sm font-semibold">10% off</p>
              <p className="mt-1.5 text-base leading-snug">
                <s>577 USD</s> para las primeras 5. ¡Ya se completaron!
              </p>
              <span className="absolute top-1/2 right-0 -translate-y-1/2 -rotate-12 rounded-md border-[3px] border-destructive px-2.5 py-1 text-lg font-black tracking-[0.12em] text-destructive uppercase">
                Agotado
              </span>
            </li>
            <li className="py-4">
              <p className="font-black">Pack Equipos</p>
              <p className="mt-1.5 text-base leading-snug">
                ¿Ya tenés mujeres en tu equipo? Consultanos por un pack especial
                para venir juntas.
              </p>
              <WhatsAppLink label="Consultanos" className="mt-2.5" />
            </li>
          </ul>
          <PreRegisterLink className="relative mt-8 w-full" />
        </div>
      </div>

      <dl className="mt-20 grid gap-8 border-t-2 border-primary pt-10 md:grid-cols-3">
        {CONDITIONS.map((condition) => (
          <div key={condition.title}>
            <dt className="text-lg font-black">{condition.title}</dt>
            <dd className="mt-2 text-base leading-relaxed">{condition.body}</dd>
          </div>
        ))}
      </dl>

      {/* A note taped below the conditions. */}
      <div className="settle relative mt-24 grid gap-8 p-8 text-brand-yellow-400 sm:p-12 lg:grid-cols-[1fr_1.1fr] lg:items-center">
        <div
          aria-hidden="true"
          className="absolute inset-0 bg-brand-plum-900 shadow-[0_24px_48px_-20px_rgb(61_0_25/0.6)] sm:-rotate-1"
        />
        <WashiTape
          color="terracotta"
          position="left"
          className="left-3 sm:-left-4"
        />
        <WashiTape
          color="lilac"
          position="right"
          className="right-3 sm:-right-4"
        />
        <div className="relative">
          <h3 className="text-3xl leading-tight font-black tracking-[-0.03em] sm:text-4xl">
            #Hack acerca de la inversión
          </h3>
          <p className="mt-5 text-lg leading-relaxed text-white">
            El retorno no es solo energético, emocional y mental: también es
            económico. Vas a aprender herramientas para potenciar tu relación
            con el trabajo, las ventas y el dinero.
          </p>
        </div>
        <ul
          className="relative flex flex-wrap gap-2.5"
          aria-label="Lo que te llevás"
        >
          {INVESTMENT_RETURNS.map((item) => (
            <li
              key={item}
              className="rounded-full border-2 border-brand-yellow-400 px-4 py-1.5 text-lg font-extrabold"
            >
              + {item}
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}

export default Investment;
