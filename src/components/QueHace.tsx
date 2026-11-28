import { queHace } from "@/content/home";
import { Rule } from "@/components/ui";
import { Reveal } from "./Reveal";
import { SectionHead } from "./SectionHead";

export function QueHace() {
  return (
    <section id="que-hace" aria-labelledby="que-title" className="scroll-mt-4 bg-signal-yellow">
      <Reveal className="shell py-20 md:py-28">
        <SectionHead n={4} label={queHace.label} title={queHace.title} titleId="que-title">
          {queHace.intro}
        </SectionHead>

        <ol className="mt-14 md:mt-20">
          {queHace.items.map((item, i) => (
            <li key={item.title}>
              <Rule weight="rule" draw />
              <div className="grid-editorial gap-y-3 py-7 md:py-9">
                <p aria-hidden="true" className="col-span-1 type-h2 tabular-nums md:col-span-3">
                  {String(i + 1).padStart(2, "0")}
                </p>
                <h3 className="col-span-3 self-center type-h3 md:col-span-4">{item.title}</h3>
                <p className="col-span-4 self-center type-body md:col-span-5">{item.text}</p>
              </div>
            </li>
          ))}
        </ol>
        <Rule weight="rule" draw />
      </Reveal>
    </section>
  );
}
