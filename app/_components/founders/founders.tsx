import TapedPhoto from "~/app/_components/taped-photo";
import { FOUNDERS, VALUES } from "~/app/_constants/trip";

const PRINT_STYLE = [
  { tilt: "-rotate-3", tape: "center", tapeColor: "terracotta" },
  { tilt: "rotate-2 sm:mt-10", tape: "center", tapeColor: "lilac" },
  { tilt: "-rotate-1", tape: "right", tapeColor: "terracotta" },
] as const;

function Founders() {
  return (
    <section
      id="quienes-somos"
      aria-labelledby="founders-title"
      className="mx-auto max-w-6xl px-5 py-24 sm:px-8 lg:py-32"
    >
      <div className="grid gap-12 lg:grid-cols-[1fr_1.2fr] lg:items-end lg:gap-16">
        <div>
          <h2
            id="founders-title"
            className="text-[clamp(2.25rem,5vw,4rem)] leading-[0.98] font-black tracking-[-0.035em] text-balance"
          >
            Mucho gusto, somos tus nuevas compas
          </h2>
          <p className="mt-6 text-2xl leading-snug font-extrabold">
            3 mujeres, 3 caminos y 1 mismo sueño.
          </p>
          <div className="mt-6 max-w-[34rem] space-y-5 text-lg leading-relaxed">
            <p>
              Crear una comunidad que una todo lo que nos apasiona: las ganas de
              viajar, crecer, crear y construir una vida más auténtica y
              conectada con la naturaleza, el movimiento, la creatividad y el
              desarrollo personal.
            </p>
            <p>
              Diseñamos esta propuesta para compartir lo aprendido en nuestros
              viajes, por fuera y por dentro.
            </p>
          </div>
        </div>
        <ul
          className="grid grid-cols-3 gap-3 sm:gap-6"
          aria-label="Las organizadoras"
        >
          {FOUNDERS.map((founder, index) => (
            <li key={founder.name}>
              <TapedPhoto
                src={founder.src}
                alt={founder.alt}
                width={founder.width}
                height={founder.height}
                caption={founder.name}
                sizes="(min-width: 1024px) 13rem, 30vw"
                tape={PRINT_STYLE[index].tape}
                tapeColor={PRINT_STYLE[index].tapeColor}
                aspect="aspect-[3/4]"
                className={PRINT_STYLE[index].tilt}
              />
            </li>
          ))}
        </ul>
      </div>

      <div className="mt-20 border-t-2 border-primary pt-10">
        <h3 className="text-xl font-black">Valores que nos identifican</h3>
        <ul className="mt-6 flex flex-wrap gap-3">
          {VALUES.map((value) => (
            <li
              key={value}
              className="rounded-full border-2 border-primary px-4 py-1.5 text-base font-semibold"
            >
              {value}
            </li>
          ))}
          <li className="rounded-full bg-primary px-4 py-1.5 text-base font-extrabold text-primary-foreground">
            ¡Y mucho networking!
          </li>
        </ul>
      </div>
    </section>
  );
}

export default Founders;
