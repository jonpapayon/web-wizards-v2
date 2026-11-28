import { hero } from "@/content/home";
import { WHATSAPP_URL } from "@/lib/contact";
import { Button, LogoMark } from "@/components/ui";
import { Reveal } from "./Reveal";

export function Hero() {
  return (
    <Reveal
      as="section"
      immediate
      aria-labelledby="hero-title"
      className="relative overflow-hidden md:min-h-[calc(100svh-94px)]"
    >
      {/* Bloque amarillo con la W gigante recortada (escritorio) */}
      <div
        aria-hidden="true"
        data-enter
        data-delay="0"
        className="absolute inset-y-0 right-0 hidden w-[34%] overflow-hidden bg-signal-yellow md:block"
      >
        <LogoMark color="carbon" className="absolute -bottom-[6%] left-[9%] w-[112%]" />
      </div>

      <div className="shell relative">
        <div className="grid-editorial gap-y-8 pb-10 pt-8 md:min-h-[calc(100svh-94px)] md:content-between md:gap-y-10 md:pb-10 md:pt-10">
          <p data-enter className="col-span-4 type-label flex items-center gap-2 md:col-span-8">
            <span aria-hidden="true" className="size-2 shrink-0 bg-signal-orange" />
            {hero.label}
          </p>

          <h1 id="hero-title" className="col-span-4 type-h1 md:col-span-12">
            {hero.title.map((line, i) => (
              <span key={line} data-enter data-delay={120 + i * 140} className="block">
                {line}
              </span>
            ))}
          </h1>

          <div className="col-span-4 md:col-span-7 lg:col-span-6">
            <p data-enter data-delay="560" className="type-lead">
              {hero.lead}
            </p>
            <div
              data-enter
              data-delay="680"
              className="mt-8 flex flex-col gap-3 sm:flex-row sm:items-center sm:gap-6"
            >
              <Button href={WHATSAPP_URL} external size="lg" arrow>
                {hero.cta}
              </Button>
              <a href="#como-funciona" className="link-draw type-label gap-2 self-start sm:self-auto">
                {hero.secondary}
                <span aria-hidden="true">↓</span>
              </a>
            </div>
          </div>

          <ul
            data-enter
            data-delay="800"
            className="col-span-4 grid gap-0 border-t-2 border-carbon-black md:col-span-8 md:grid-cols-3"
          >
            {hero.facts.map((f) => (
              <li
                key={f}
                className="type-label border-b border-carbon-black py-3 md:border-b-0 md:border-r md:px-4 md:first:pl-0 md:last:border-r-0"
              >
                {f}
              </li>
            ))}
          </ul>
        </div>
      </div>

      {/* Banda amarilla con la W recortada (móvil) */}
      <div aria-hidden="true" className="relative h-36 overflow-hidden bg-signal-yellow md:hidden">
        <LogoMark color="carbon" className="absolute -bottom-[60%] -left-[4%] w-[78%]" />
      </div>
    </Reveal>
  );
}
