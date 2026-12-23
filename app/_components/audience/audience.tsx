import Image from "next/image";
import { CheckIcon } from "~/components/icons";
import TapedPhoto from "~/app/_components/taped-photo";
import { FOR_YOU_IF } from "~/app/_constants/trip";

function Audience() {
  return (
    <section
      aria-labelledby="audience-title"
      className="border-y-2 border-brand-plum-950 bg-brand-terracotta-400 text-brand-plum-950"
    >
      <div className="mx-auto max-w-6xl px-5 py-24 sm:px-8 lg:py-32">
        <div className="grid items-center gap-14 lg:grid-cols-[1.4fr_1fr] lg:gap-16">
          <div>
            <p className="text-[clamp(2rem,4.6vw,3.5rem)] leading-[1.05] font-black tracking-[-0.03em] text-balance">
              Hay viajes que te llevan a otro lugar. Y hay viajes que te acercan
              a vos.
            </p>
            <p className="mt-8 max-w-[40rem] text-lg leading-relaxed sm:text-xl">
              A diferencia de un viaje de turismo o de aventura, Pasaje A Vos
              combina las dos cosas con algo más:{" "}
              <strong className="font-extrabold">
                acompañarte a potenciar tu proyecto y tu creatividad
              </strong>
              , con actividades y dinámicas pensadas para eso. Vamos a hablar de
              liderazgo, ventas, dinero, autoestima y mucho más.
            </p>
          </div>
          <div className="relative mx-auto w-full max-w-sm">
            <TapedPhoto
              src="/trip/abrazo.jpg"
              alt="Tres amigas se abrazan de espaldas frente a la montaña, con los brazos en alto."
              width={1200}
              height={1600}
              caption="más que un viaje"
              sizes="(min-width: 1024px) 22rem, 80vw"
              tapeColor="lilac"
              tape="left"
              className="rotate-3"
            />
            <Image
              src="/brand/pasaje-a-vos-seal.png"
              alt=""
              width={1807}
              height={1805}
              className="absolute -top-10 right-0 z-20 w-24 rotate-12 sm:-right-6 sm:w-28"
            />
          </div>
        </div>

        <div className="mt-24 grid gap-12 lg:grid-cols-[18rem_1fr] lg:gap-16">
          <div className="flex items-start gap-4 lg:flex-col">
            <Image
              src="/brand/pasaje-a-vos-dove.png"
              alt=""
              width={447}
              height={584}
              className="w-14 -rotate-6 lg:w-20"
            />
            <h2
              id="audience-title"
              className="text-3xl leading-tight font-black tracking-[-0.03em] sm:text-4xl"
            >
              Es 100% para vos si…
            </h2>
          </div>
          <ul className="grid gap-x-12 gap-y-7 sm:grid-cols-2">
            {FOR_YOU_IF.map((item) => (
              <li key={item} className="flex gap-4 text-lg leading-snug">
                <span className="mt-0.5 grid size-7 shrink-0 place-items-center rounded-full bg-brand-plum-900 text-white">
                  <CheckIcon className="size-4" strokeWidth={3} />
                </span>
                {item}
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}

export default Audience;
