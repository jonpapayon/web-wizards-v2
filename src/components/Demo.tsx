import { demo } from "@/content/home";
import { LogoMark } from "@/components/ui";
import { Reveal } from "./Reveal";
import { SectionHead } from "./SectionHead";

export function Demo() {
  return (
    <Reveal as="section" id="ejemplo" aria-labelledby="demo-title" className="shell pt-20 md:pt-28">
      <div className="grid-editorial gap-y-12">
        <div className="col-span-4 md:col-span-5">
          <SectionHead n={5} label={demo.label} title={demo.title} titleId="demo-title" stacked accent />

          {/* Lo que pasó detrás de la conversación */}
          <ol className="mt-10 md:mt-14">
            {demo.notes.map((note) => (
              <li
                key={note.text}
                className="grid grid-cols-[6.5rem_1fr] gap-4 border-t-2 border-carbon-black py-4"
              >
                <span className="type-label pt-1">{note.time}</span>
                <span className="type-body">{note.text}</span>
              </li>
            ))}
          </ol>
        </div>

        {/* Conversación */}
        <figure
          aria-label={`Ejemplo de conversación de WhatsApp con ${demo.contact}`}
          className="col-span-4 self-start border-2 border-carbon-black md:col-span-6 md:col-start-7"
        >
          <div className="on-dark flex items-center gap-3 bg-carbon-black px-5 py-4 text-warm-paper">
            <span className="flex size-10 shrink-0 items-center justify-center bg-signal-yellow">
              <LogoMark color="carbon" className="w-6" />
            </span>
            <span className="flex-1">
              <span className="block font-semibold">{demo.contact}</span>
              <span className="type-label text-industrial-grey">WhatsApp · {demo.time}</span>
            </span>
          </div>

          <ol className="flex flex-col gap-3 bg-warm-paper p-4 md:p-6">
            {demo.messages.map((m, i) => {
              const mine = m.from === "negocio";
              return (
                <li
                  key={i}
                  data-enter
                  data-delay={400 + i * 420}
                  className={`max-w-[85%] px-4 py-3 text-[1rem] leading-snug ${
                    mine
                      ? "self-end bg-signal-yellow"
                      : "self-start border-2 border-carbon-black"
                  }`}
                >
                  <span className="sr-only">{mine ? `${demo.contact}: ` : "Cliente: "}</span>
                  {m.text}
                </li>
              );
            })}
          </ol>
        </figure>
      </div>
    </Reveal>
  );
}
