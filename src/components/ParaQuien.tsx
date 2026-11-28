import type { CSSProperties } from "react";
import { paraQuien } from "@/content/home";
import { Rule } from "@/components/ui";
import { Reveal } from "./Reveal";
import { SectionHead } from "./SectionHead";

/* Los tres nombres al mismo cuerpo: el que pone a caja el más largo ("Consultorios", 4.872 em) en 8 columnas */
const NAME_K = 4.872;

/* La banda de marca: amarillo a sangre, una sola vez en la página */
export function ParaQuien() {
  return (
    <section id="para-quien" aria-labelledby="para-title" className="scroll-mt-4 bg-signal-yellow">
      <Reveal className="shell py-20 md:py-28">
        <SectionHead n={6} label={paraQuien.label} title={paraQuien.title} titleId="para-title" />

        <ul className="mt-14 md:mt-20">
          {paraQuien.segments.map((s, i) => (
            <li key={s.title}>
              <Rule weight="rule" draw />
              <div className="grid-editorial items-end gap-y-4 py-6 md:py-8">
                <h3 className="fit-box col-span-4 type-poster md:col-span-8">
                  <span className="fit-md block text-[clamp(3rem,16vw,5rem)]" style={{ "--k": NAME_K } as CSSProperties}>
                    {s.title}
                  </span>
                </h3>
                <div className="col-span-4 md:col-span-4 md:pb-2">
                  <p className="type-label">
                    {String(i + 1).padStart(2, "0")} / 03 · {s.examples}
                  </p>
                  <p className="mt-3 type-body">{s.text}</p>
                </div>
              </div>
            </li>
          ))}
        </ul>
        <Rule weight="rule" draw />

        <p className="mt-12 max-w-3xl type-lead md:mt-16">{paraQuien.closing}</p>
      </Reveal>
    </section>
  );
}
