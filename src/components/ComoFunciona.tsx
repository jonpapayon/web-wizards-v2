import { comoFunciona } from "@/content/home";
import { LogoMark } from "@/components/ui";
import { Reveal } from "./Reveal";
import { SectionHead } from "./SectionHead";

/** Flecha del diagrama: horizontal en escritorio, vertical en móvil. */
function Connector() {
  return (
    <div aria-hidden="true">
      {/* Móvil */}
      <div className="absolute -bottom-12 left-8 flex h-12 w-4 flex-col items-center md:hidden">
        <div data-rule-y className="w-[3px] flex-1 bg-carbon-black" />
        <div className="size-0 border-x-[7px] border-t-[9px] border-x-transparent border-t-carbon-black" />
      </div>
      {/* Escritorio */}
      <div className="absolute -right-12 top-1/2 hidden h-4 w-12 -translate-y-1/2 items-center md:flex">
        <div data-rule className="h-[3px] flex-1 bg-carbon-black" />
        <div className="size-0 border-y-[7px] border-l-[9px] border-y-transparent border-l-carbon-black" />
      </div>
    </div>
  );
}

export function ComoFunciona() {
  const last = comoFunciona.steps.length - 1;

  return (
    <Reveal
      as="section"
      id="como-funciona"
      aria-labelledby="como-title"
      className="shell scroll-mt-4 py-20 md:py-28"
    >
      <SectionHead n={3} label={comoFunciona.label} title={comoFunciona.title} titleId="como-title" accent />

      <ol className="mt-14 grid gap-12 md:mt-20 md:grid-cols-3">
        {comoFunciona.steps.map((step, i) => {
          const isProcess = i === 1;
          return (
            <li
              key={step.title}
              data-enter
              data-delay={200 + i * 260}
              className={`relative flex flex-col border-2 border-carbon-black p-6 md:p-7 ${
                isProcess ? "bg-signal-yellow" : "bg-warm-paper"
              }`}
            >
              <p className="type-label">
                {String(i + 1).padStart(2, "0")} · {step.tag}
              </p>

              {/* Lo que pasa en este paso, con datos reales */}
              <div
                className={`mt-6 flex min-h-24 flex-col items-start justify-center gap-3 border-2 lg:flex-row lg:items-center lg:justify-start lg:gap-4 border-carbon-black p-4 ${
                  isProcess ? "bg-carbon-black text-warm-paper" : "bg-warm-paper"
                }`}
              >
                {isProcess && <LogoMark color="yellow" className="h-9 w-auto shrink-0" />}
                <div className="min-w-0">
                  <p className={`type-label ${isProcess ? "text-industrial-grey" : ""}`}>
                    {step.chip.meta}
                  </p>
                  <p className="mt-1.5 text-[1.0625rem] font-medium leading-snug">{step.chip.text}</p>
                </div>
              </div>

              <h3 className="mt-8 type-h3">{step.title}</h3>
              <p className="mt-3 type-body">{step.text}</p>

              {i < last && <Connector />}
            </li>
          );
        })}
      </ol>
    </Reveal>
  );
}
