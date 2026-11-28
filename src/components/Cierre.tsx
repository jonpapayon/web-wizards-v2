import { cierre } from "@/content/home";
import { WHATSAPP_URL } from "@/lib/contact";
import { Button, LogoMark, SectionNumber } from "@/components/ui";
import { Reveal } from "./Reveal";

export function Cierre() {
  return (
    <section
      id="contacto"
      aria-labelledby="cierre-title"
      className="on-dark relative overflow-hidden bg-carbon-black text-warm-paper"
    >
      {/* W gigante recortada */}
      <LogoMark
        color="yellow"
        className="absolute -bottom-10 right-[min(5vw,4.5rem)] hidden w-[38%] md:block lg:w-[34%]"
      />

      <Reveal className="shell relative py-24 md:py-36">
        <div data-rule className="h-[6px] w-full bg-warm-paper" aria-hidden="true" />
        <SectionNumber n={7} label={cierre.label} className="mt-5" />

        <h2 id="cierre-title" className="mt-10 max-w-[13ch] type-h2 md:mt-14">
          {cierre.title} <span className="text-signal-yellow">{cierre.highlight}</span>
        </h2>

        <p className="mt-8 max-w-xl type-lead">
          {cierre.lead}
        </p>

        <div className="mt-10">
          <Button href={WHATSAPP_URL} external variant="inverse" size="lg" arrow>
            {cierre.cta}
          </Button>
        </div>
      </Reveal>

      {/* W recortada en móvil y tableta */}
      <div aria-hidden="true" className="relative h-44 overflow-hidden md:hidden">
        <LogoMark color="yellow" className="absolute -bottom-[18%] right-5 w-[52%]" />
      </div>
    </section>
  );
}
