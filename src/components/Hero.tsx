import { hero } from "@/content/home";
import { WHATSAPP_URL } from "@/lib/contact";
import { Button } from "@/components/ui";
import { Notifications } from "./Notifications";
import { Reveal } from "./Reveal";

/*
  Portada: cabecera de periódico, titular a caja (cada línea ocupa exactamente el ancho de la
  retícula: --k es su ancho en em en Archivo condensado) y, abajo, la retícula de 12 columnas
  a la vista con el texto, la acción y la pila de mensajes sin contestar.
*/
const FIT_K = [4.384, 6.007, 9.241];

export function Hero() {
  return (
    <Reveal
      as="section"
      immediate
      aria-labelledby="hero-title"
      className="relative md:min-h-[calc(100svh_-_var(--header-h))]"
    >
      {/* Retícula visible: 12 columnas en filete */}
      <div aria-hidden="true" className="pointer-events-none absolute inset-0 hidden md:block">
        <div className="shell h-full">
          <div className="grid-editorial h-full">
            {Array.from({ length: 12 }, (_, i) => (
              <span key={i} className="h-full border-x border-carbon-black/[0.07]" />
            ))}
          </div>
        </div>
      </div>

      <div className="shell relative flex flex-col md:min-h-[calc(100svh_-_var(--header-h))]">
        {/* Cabecera */}
        <div data-enter className="grid grid-cols-1 items-center gap-4 border-b-2 border-carbon-black py-3 sm:grid-cols-2 md:grid-cols-3">
          <p className="flex items-center gap-3 type-label">
            <span aria-hidden="true" className="h-1.5 w-8 shrink-0 bg-signal-orange" />
            {hero.label.split(" · ")[0]}
          </p>
          <p className="hidden text-center type-label md:block">{hero.masthead[0]}</p>
          <p className="hidden text-right type-label sm:block">{hero.masthead[1]}</p>
        </div>

        {/* Titular a caja (columnas 1–9) y la pila de mensajes sin contestar (10–12) */}
        <div className="grid-editorial items-start gap-y-8 py-6 lg:py-8">
          <h1 id="hero-title" className="fit-box col-span-4 type-poster md:col-span-12 lg:col-span-9">
            {hero.title.map((line, i) => (
              <span
                key={line}
                data-enter
                data-delay={120 + i * 140}
                className="fit-md block text-[clamp(3.25rem,15vw,4.75rem)] md:-ml-[0.04em]"
                style={{ "--k": FIT_K[i] } as React.CSSProperties}
              >
                {line}
              </span>
            ))}
          </h1>
          <div className="col-span-4 hidden pr-[6px] md:col-span-6 md:block lg:col-span-3 lg:pt-2">
            <Notifications />
          </div>
        </div>

        {/* Pie de portada sobre la retícula */}
        <div className="grid-editorial mt-auto items-start gap-y-8 border-t-2 border-carbon-black pb-8 pt-6 md:pb-10">
          <p data-enter data-delay="520" className="col-span-4 type-lead md:col-span-6 lg:col-span-5">
            {hero.lead}
          </p>

          <div
            data-enter
            data-delay="640"
            className="col-span-4 flex flex-col items-start gap-4 md:col-span-6 lg:col-span-4"
          >
            <Button href={WHATSAPP_URL} external size="lg" arrow>
              {hero.cta}
            </Button>
            <a href="#como-funciona" className="link-draw type-label gap-2">
              {hero.secondary}
              <span aria-hidden="true">↓</span>
            </a>
          </div>

          {/* En móvil la pila va después de la acción, para que el botón quede en la primera pantalla */}
          <div className="col-span-4 pr-[6px] md:hidden">
            <Notifications />
          </div>

          <ul data-enter data-delay="760" className="col-span-4 hidden border-t border-carbon-black lg:col-span-3 lg:block">
            {hero.facts.map((f) => (
              <li key={f} className="border-b border-carbon-black py-2.5 type-label">
                {f}
              </li>
            ))}
          </ul>
        </div>
      </div>
    </Reveal>
  );
}
