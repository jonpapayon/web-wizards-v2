import { problema } from "@/content/home";
import { Rule } from "@/components/ui";
import { Reveal } from "./Reveal";
import { SectionHead } from "./SectionHead";

export function Problema() {
  return (
    <Reveal as="section" id="problema" aria-labelledby="problema-title" className="shell pt-20 md:pt-28">
      <SectionHead n={2} label={problema.label} title={problema.title} titleId="problema-title" accent />

      <ol className="mt-14 grid gap-x-6 gap-y-12 sm:grid-cols-2 lg:mt-20 lg:grid-cols-4">
        {problema.scenarios.map((s) => (
          <li key={s.time}>
            <Rule weight="rule" draw />
            <p className="mt-5 type-h1 tabular-nums">
              <span aria-hidden="true" data-count={s.time}>
                {s.time}
              </span>
              <span className="sr-only">{s.time}</span>
            </p>
            <p className="mt-4 type-label">{s.tag}</p>
            <p className="mt-3 type-body">{s.text}</p>
          </li>
        ))}
      </ol>

      <p
        className="on-dark mt-16 bg-carbon-black px-6 py-8 type-h2 text-warm-paper md:mt-24 md:px-10 md:py-12"
      >
        {problema.closing}
      </p>
    </Reveal>
  );
}
