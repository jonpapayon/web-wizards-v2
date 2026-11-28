import { queHace } from "@/content/home";
import { Rule } from "@/components/ui";
import { Reveal } from "./Reveal";
import { SectionHead } from "./SectionHead";

/* La frase que se entinta con el scroll (momento "word-highlight"); la parte fuerte va en amarillo */
const STRONG = "suena como tú";

export function QueHace() {
  const [before, after] = queHace.intro.split(STRONG);
  return (
    <section id="que-hace" aria-labelledby="que-title" className="on-dark scroll-mt-4 bg-carbon-black text-warm-paper">
      <Reveal className="shell py-20 md:py-28">
        <SectionHead n={4} label={queHace.label} title={queHace.title} titleId="que-title" accent dark />

        <div data-moment="word-highlight" className="mt-14 md:mt-20 md:pl-[calc(25%+0.375rem)]">
          <p className="mo-wh__text">
            {before}
            <strong>{STRONG}</strong>
            {after}
          </p>
        </div>

        <ol className="mt-16 md:mt-24">
          {queHace.items.map((item, i) => (
            <li key={item.title}>
              <Rule weight="rule" tone="graphite" draw />
              <div className="grid-editorial items-center gap-y-3 py-6 md:py-8">
                <p
                  aria-hidden="true"
                  className="col-span-1 type-poster text-[clamp(3.5rem,7vw,6.5rem)] tabular-nums text-signal-yellow [font-variation-settings:'wdth'_62] md:col-span-3"
                >
                  {String(i + 1).padStart(2, "0")}
                </p>
                <h3 className="col-span-3 type-h3 md:col-span-4">{item.title}</h3>
                <p className="col-span-4 type-body md:col-span-5">{item.text}</p>
              </div>
            </li>
          ))}
        </ol>
        <Rule weight="rule" tone="graphite" draw />
      </Reveal>
    </section>
  );
}
