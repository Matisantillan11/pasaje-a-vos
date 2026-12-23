import Image from "next/image";
import PreRegisterLink from "~/app/_components/pre-register-link";
import PhotoStrip from "~/app/_components/photo-strip";
import TapedPhoto from "~/app/_components/taped-photo";
import WhatsAppLink from "~/app/_components/whatsapp-link";
import { FOUNDERS, TRIP } from "~/app/_constants/trip";

const FACTS = [TRIP.dates, `${TRIP.place}, Córdoba`, "Cupos limitados"];

function Hero() {
  return (
    <section
      id="inicio"
      aria-labelledby="hero-title"
      className="mx-auto grid max-w-6xl items-center gap-14 px-5 pt-12 pb-20 sm:px-8 lg:grid-cols-[1.1fr_1fr] lg:gap-10 lg:pt-16 lg:pb-28"
    >
      <div>
        <h1
          id="hero-title"
          className="text-[clamp(3.25rem,8vw,6rem)] leading-[0.92] font-black tracking-[-0.04em] text-balance"
        >
          Un viaje para volver a vos.
        </h1>
        <p className="mt-7 max-w-[34rem] text-lg leading-relaxed sm:text-xl">
          5 días en las sierras de Córdoba para{" "}
          <strong className="font-extrabold">
            mujeres creativas, viajeras y emprendedoras
          </strong>{" "}
          que quieren salir de lo conocido, conectar con otras mujeres y volver
          con ideas y herramientas prácticas para su vida y sus proyectos.
        </p>
        <ul
          className="mt-8 flex flex-wrap gap-2.5"
          aria-label="Datos del viaje"
        >
          {FACTS.map((fact) => (
            <li
              key={fact}
              className="rounded-full border-2 border-primary px-4 py-1.5 text-sm font-semibold sm:text-base"
            >
              {fact}
            </li>
          ))}
        </ul>
        <div className="mt-10 flex flex-wrap items-center gap-x-8 gap-y-5">
          <PreRegisterLink />
          <WhatsAppLink />
        </div>
      </div>

      <div className="relative mx-auto h-[30rem] w-full max-w-[34rem] sm:h-[36rem]">
        <TapedPhoto
          src="/trip/fogon-danza.jpg"
          alt="Mujeres bailan alrededor de un fogón de noche, entre chispas."
          width={1066}
          height={1600}
          caption="fogón bajo las estrellas"
          sizes="(min-width: 1024px) 18rem, 55vw"
          tape="left"
          priority
          className="absolute top-2 left-4 w-[58%] sm:left-0 -rotate-[5deg]"
        />
        <TapedPhoto
          src="/trip/domos.jpg"
          alt="Dos domos geodésicos sobre plataformas de madera en las sierras."
          width={1600}
          height={1067}
          caption="los domos"
          tapeColor="lilac"
          sizes="(min-width: 1024px) 16rem, 48vw"
          tape="right"
          className="absolute top-0 right-4 w-[50%] rotate-[6deg] sm:right-0"
          aspect="aspect-[4/3]"
        />
        <PhotoStrip
          photos={[...FOUNDERS]}
          caption="Luz, Orne y Azu, tus compas de viaje"
          sizes="(min-width: 1024px) 6rem, 15vw"
          tapeColor="terracotta"
          className="absolute right-[2%] bottom-0 w-[52%] -rotate-[2deg]"
        />
        <p className="absolute bottom-[3%] left-[3%] z-10 grid size-32 -rotate-[10deg] place-items-center rounded-full bg-primary text-center text-lg leading-tight font-black text-brand-yellow-400 shadow-[0_10px_24px_-8px_rgb(61_0_25/0.5)] sm:size-36 sm:text-xl">
          4 noches
          <br />5 días
        </p>
        <Image
          src="/brand/pasaje-a-vos-seal.png"
          alt=""
          width={1807}
          height={1805}
          className="absolute top-[40%] right-[6%] z-20 w-16 rotate-12 opacity-90 sm:top-[46%] sm:right-[30%] sm:w-20"
        />
      </div>
    </section>
  );
}

export default Hero;
