import TapedPhoto from "~/app/_components/taped-photo";
import PreRegisterLink from "~/app/_components/pre-register-link";
import WhatsAppLink from "~/app/_components/whatsapp-link";

// The closing call: a plum field. The `dark` class on the copy column swaps
// the semantic tokens locally, so its primary button turns yellow on plum.
function Closing() {
  return (
    <section aria-labelledby="closing-title" className="bg-brand-plum-900">
      <div className="mx-auto grid max-w-6xl items-center gap-16 px-5 py-24 sm:px-8 lg:grid-cols-[1.2fr_1fr] lg:py-32">
        <div className="dark text-foreground">
          <h2
            id="closing-title"
            className="text-[clamp(2.75rem,6.5vw,5.5rem)] leading-[0.92] font-black tracking-[-0.04em] text-brand-yellow-400"
          >
            ¿Es un RE SÍ? ¡Listo!
          </h2>
          <p className="mt-7 max-w-[34rem] text-xl leading-relaxed">
            El primer paso es completar el formulario de preinscripción.
            Contanos un poquito sobre vos, tus intereses y qué te gustaría vivir
            en esta experiencia.
          </p>
          <div className="mt-10 flex flex-wrap items-center gap-x-8 gap-y-5">
            <PreRegisterLink label="Completar el formulario" />
            <WhatsAppLink label="¿Dudas? Escribinos" />
          </div>
          <p className="mt-16 max-w-[30rem] text-lg leading-relaxed">
            Nosotras ponemos el espacio y la guía. Al viaje lo hacemos juntas.
            <span className="mt-3 block font-extrabold italic text-brand-yellow-400">
              Con amor y aventura, Azu, Orne y Luz
            </span>
          </p>
        </div>
        <TapedPhoto
          src="/trip/fogon-ronda.jpg"
          alt="Un grupo de mujeres sentadas en ronda alrededor de un fogón de noche."
          width={1600}
          height={1200}
          caption="nos vemos en el fogón"
          sizes="(min-width: 1024px) 28rem, 85vw"
          aspect="aspect-[4/3]"
          className="mx-auto w-full max-w-md rotate-3"
        />
      </div>
    </section>
  );
}

export default Closing;
