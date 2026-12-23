import TapedPhoto from "~/app/_components/taped-photo";

const HIGHLIGHTS = [
  "Habitaciones compartidas",
  "Todas las comidas incluidas",
  "Brunch todo el día",
];

function Place() {
  return (
    <section
      id="el-lugar"
      aria-labelledby="place-title"
      className="mx-auto max-w-6xl px-5 py-24 sm:px-8 lg:py-32"
    >
      <div className="grid gap-12 lg:grid-cols-[1fr_1.15fr] lg:gap-16">
        <div className="lg:sticky lg:top-28 lg:self-start lg:pt-6">
          <h2
            id="place-title"
            className="text-[clamp(2.25rem,5vw,4rem)] leading-[0.98] font-black tracking-[-0.035em] text-balance"
          >
            Un refugio en medio de las montañas
          </h2>
          <p className="mt-3 text-lg font-semibold">
            Los Gigantes, Córdoba, Argentina
          </p>
          <div className="mt-8 max-w-[34rem] space-y-5 text-lg leading-relaxed">
            <p>
              En el corazón de las sierras cordobesas nos espera un lugar con
              una mística especial:{" "}
              <strong className="font-extrabold">Pueblo Mágico</strong>. Un
              lugar para soltar la rutina, habitar el presente y dejar que la
              magia suceda entre nosotras.
            </p>
            <p>
              Nos alojamos en habitaciones compartidas, entre el refugio y los
              domos geodésicos, haciendo de la convivencia una parte más de la
              experiencia: compartir espacios, conversaciones, risas y momentos
              que nos acerquen.
            </p>
            <p>
              <strong className="font-extrabold">Datazo:</strong> para nutrir el
              disfrute, tenemos todas las comidas incluidas, con productos
              locales y regionales, y brunch disponible durante todo el día.
            </p>
          </div>
          <ul
            className="mt-8 flex flex-wrap gap-2.5"
            aria-label="Lo esencial del lugar"
          >
            {HIGHLIGHTS.map((item) => (
              <li
                key={item}
                className="rounded-full bg-primary px-4 py-1.5 text-sm font-semibold text-primary-foreground"
              >
                {item}
              </li>
            ))}
          </ul>
        </div>

        <div className="grid grid-cols-2 gap-x-5 gap-y-8 sm:gap-x-8">
          <TapedPhoto
            src="/trip/salon-ronda.jpg"
            alt="El salón principal del refugio, con paredes de piedra, ventanales y mats de yoga en ronda."
            width={1600}
            height={1067}
            caption="el refugio y el salón principal"
            sizes="(min-width: 1024px) 34rem, 90vw"
            aspect="aspect-[3/2]"
            className="col-span-2 -rotate-1"
          />
          <TapedPhoto
            src="/trip/domo-interior.jpg"
            alt="Interior de un domo geodésico con una cama y vista a las sierras."
            width={900}
            height={1600}
            caption="dormir en un domo"
            sizes="(min-width: 1024px) 16rem, 44vw"
            tape="left"
            className="rotate-2"
          />
          <TapedPhoto
            src="/trip/comida.jpg"
            alt="Mesa de desayuno con flores, panes caseros y jarras de leche."
            width={1066}
            height={1600}
            caption="comida casera y saludable"
            sizes="(min-width: 1024px) 16rem, 44vw"
            tape="right"
            className="mt-10 -rotate-3"
          />
          <TapedPhoto
            src="/trip/refugio.jpg"
            alt="El refugio de piedra entre pastizales serranos al atardecer."
            width={1600}
            height={1067}
            caption="atardeceres de sueño"
            sizes="(min-width: 1024px) 34rem, 90vw"
            aspect="aspect-[16/9]"
            className="col-span-2 rotate-1"
          />
        </div>
      </div>
    </section>
  );
}

export default Place;
