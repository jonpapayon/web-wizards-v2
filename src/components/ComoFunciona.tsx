import Image from "next/image";
import type { CSSProperties, ReactNode } from "react";
import { comoFunciona } from "@/content/home";
import { LogoMark } from "@/components/ui";
import { Reveal } from "./Reveal";
import { SectionHead } from "./SectionHead";

/*
  Momento "pinned-chapters" (assets/moments): la sección se queda en pantalla mientras sus tres pasos
  se abren uno a uno y el cuadro de la derecha cambia a la pantalla de cada paso. En móvil, con
  movimiento reducido o sin script, cada paso queda quieto con su pantalla debajo o al lado.
  Cada pantalla es interfaz dibujada con los íconos reales de WhatsApp y Google Calendar.
*/

function Ground({ bg, children }: { bg: string; children: ReactNode }) {
  return (
    <figure
      className="mo-pc__visual mo-pc__visual--lit border-2 border-carbon-black"
      style={{ "--ground-bg": bg } as CSSProperties}
    >
      {children}
    </figure>
  );
}

function StepVisual({ i }: { i: number }) {
  const step = comoFunciona.steps[i];
  if (i === 0)
    return (
      <Ground bg="var(--color-signal-yellow)">
        <div className="shadow-hard w-full max-w-md border-2 border-carbon-black bg-warm-paper p-5 text-carbon-black">
          <div className="flex items-center gap-3">
            <Image src="/icons/whatsapp.svg" alt="" width={28} height={28} className="size-7" />
            <span className="type-label">{step.chip.meta}</span>
            <span className="ml-auto size-3 bg-signal-orange" aria-hidden="true" />
          </div>
          <div className="mt-4 type-h3 md:type-h2">{step.chip.text}</div>
        </div>
      </Ground>
    );
  if (i === 1)
    return (
      <Ground bg="var(--color-carbon-black)">
        <div className="flex w-full max-w-md flex-col gap-3">
          <div className="self-start border-2 border-warm-paper px-4 py-3 text-[1.25rem] text-warm-paper">
            {comoFunciona.steps[0].chip.text}
          </div>
          <div className="flex items-center gap-2 self-end type-label text-industrial-grey">
            <LogoMark color="yellow" className="h-3.5 w-auto" />
            {step.chip.meta}
          </div>
          <div className="self-end bg-signal-yellow px-4 py-3 text-[1.25rem] font-medium text-carbon-black">
            {step.chip.text}
          </div>
        </div>
      </Ground>
    );
  const [day, rest] = step.chip.text.split(" · ");
  return (
    <Ground bg="var(--color-warm-paper)">
      <div className="w-full max-w-md border-2 border-carbon-black bg-warm-paper text-carbon-black">
        <div className="flex items-center gap-3 border-b-2 border-carbon-black px-4 py-3">
          <Image src="/icons/google-calendar.svg" alt="" width={24} height={26} className="h-6 w-auto" />
          <span className="type-label">{step.chip.meta}</span>
        </div>
        <div className="grid grid-cols-[3.5rem_1fr]">
          {["09:00", "10:00", "11:00"].map((h) => (
            <div key={h} className="contents">
              <span className="border-b border-carbon-black/20 px-3 py-4 type-label">{h}</span>
              <span className="relative border-b border-l border-carbon-black/20">
                {h === "10:00" && (
                  <span className="absolute inset-x-2 inset-y-1.5 flex flex-col justify-center bg-signal-yellow px-3">
                    <span className="type-label">{day}</span>
                    <span className="text-[0.95rem] font-semibold">{rest}</span>
                  </span>
                )}
              </span>
            </div>
          ))}
        </div>
      </div>
    </Ground>
  );
}

export function ComoFunciona() {
  return (
    <Reveal
      as="section"
      id="como-funciona"
      aria-labelledby="como-title"
      data-moment="pinned-chapters"
      className="scroll-mt-4 py-20 md:py-28"
      style={{ "--accent": "var(--color-signal-orange)" } as CSSProperties}
    >
      <div className="shell mo-pc__grid">
        <div className="mo-pc__text">
          <SectionHead n={3} label={comoFunciona.label} title={comoFunciona.title} titleId="como-title" stacked accent />
          <ol className="mo-pc__steps">
            {comoFunciona.steps.map((step, i) => (
              <li key={step.title} className="mo-pc__step">
                <h3>
                  <span className="mb-2 block type-label">
                    {String(i + 1).padStart(2, "0")} · {step.tag}
                  </span>
                  {step.title}
                </h3>
                <p>{step.text}</p>
                <StepVisual i={i} />
              </li>
            ))}
          </ol>
        </div>
        <div className="mo-pc__visuals" aria-hidden="true" />
      </div>
    </Reveal>
  );
}
