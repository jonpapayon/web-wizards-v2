import { problema } from "@/content/home";
import { Rule } from "@/components/ui";
import { Reveal } from "./Reveal";
import { SectionHead } from "./SectionHead";

/* Ancho en em de una hora "00:00" en Archivo condensado (cifras tabulares) y de cada línea del remate */
const TIME_K = 1.939;
const CLOSING_K = [6.708, 7.686];

export function Problema() {
  const [closingA, closingB] = problema.closing.split(". ").map((s, i, a) => (i < a.length - 1 ? `${s}.` : s));
  return (
    <Reveal as="section" id="problema" aria-labelledby="problema-title" className="pt-20 md:pt-28">
      <div className="shell">
        <SectionHead n={2} label={problema.label} title={problema.title} titleId="problema-title" />

        <ol className="mt-12 grid gap-y-10 sm:grid-cols-2 md:mt-16 lg:grid-cols-4">
          {problema.scenarios.map((s) => (
            <li
              key={s.time}
              className="border-l-2 border-carbon-black px-4 md:px-6"
            >
              <Rule weight="rule" draw />
              <p className="fit-box mt-4 max-sm:max-w-[62%] type-poster tabular-nums [font-variation-settings:'wdth'_62]">
                <span aria-hidden="true" data-count={s.time} className="fit" style={{ "--k": TIME_K } as React.CSSProperties}>
                  {s.time}
                </span>
                <span className="sr-only">{s.time}</span>
              </p>
              <p className="mt-4 flex items-center gap-2 type-label">
                {/* Punto de "sin contestar" */}
                <span aria-hidden="true" className="size-2.5 shrink-0 bg-signal-orange" />
                {s.tag}
              </p>
              <p className="mt-3 type-body">{s.text}</p>
            </li>
          ))}
        </ol>
      </div>

      {/* Remate a caja en banda negra a sangre */}
      <div className="on-dark mt-20 bg-carbon-black py-12 text-warm-paper md:mt-28 md:py-20">
        <p className="shell">
          <span className="fit-box block type-poster">
            <span className="fit" style={{ "--k": CLOSING_K[0] } as React.CSSProperties}>{closingA}</span>
            <span className="fit text-signal-yellow" style={{ "--k": CLOSING_K[1] } as React.CSSProperties}>{closingB}</span>
          </span>
        </p>
      </div>
    </Reveal>
  );
}
