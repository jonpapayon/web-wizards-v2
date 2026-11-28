import type { CSSProperties } from "react";
import { cierre } from "@/content/home";
import { WHATSAPP_URL } from "@/lib/contact";
import { Button, SectionNumber } from "@/components/ui";
import { Reveal } from "./Reveal";

/* Cierre tipográfico: la palabra final a caja en amarillo, a todo el ancho de la retícula */
const HIGHLIGHT_K = 4.369;

export function Cierre() {
  return (
    <section id="contacto" aria-labelledby="cierre-title" className="on-dark bg-carbon-black text-warm-paper">
      <Reveal className="shell pb-16 pt-24 md:pb-20 md:pt-36">
        <div data-rule className="h-[6px] w-full bg-warm-paper" aria-hidden="true" />
        <SectionNumber n={7} label={cierre.label} className="mt-5" />

        <h2 id="cierre-title" className="fit-box mt-10 md:mt-14">
          <span className="block max-w-[18ch] type-h2">{cierre.title}</span>
          <span
            className="fit mt-2 type-poster text-signal-yellow md:mt-4"
            style={{ "--k": HIGHLIGHT_K } as CSSProperties}
          >
            {cierre.highlight}
          </span>
        </h2>

        <div className="mt-10 grid gap-8 md:mt-14 md:grid-cols-2 md:items-end">
          <p className="max-w-xl type-lead">{cierre.lead}</p>
          <div className="md:justify-self-end">
            <Button href={WHATSAPP_URL} external variant="inverse" size="lg" arrow>
              {cierre.cta}
            </Button>
          </div>
        </div>
      </Reveal>
    </section>
  );
}
