import { paraQuien } from "@/content/home";
import { Reveal } from "./Reveal";
import { SectionHead } from "./SectionHead";

export function ParaQuien() {
  return (
    <Reveal
      as="section"
      id="para-quien"
      aria-labelledby="para-title"
      className="shell scroll-mt-4 py-20 md:py-28"
    >
      <SectionHead n={6} label={paraQuien.label} title={paraQuien.title} titleId="para-title" accent />

      <ul className="mt-14 grid gap-y-10 md:mt-20 md:grid-cols-3">
        {paraQuien.segments.map((s, i) => (
          <li
            key={s.title}
            className={`border-t-2 border-carbon-black pt-6 md:border-t-0 md:pt-0 ${
              i > 0 ? "md:border-l-2 md:pl-6 lg:pl-8" : ""
            } md:pr-6 lg:pr-8`}
          >
            <p className="type-label">{String(i + 1).padStart(2, "0")} / 03</p>
            <h3 className="mt-6 type-h3">{s.title}</h3>
            <p className="mt-4 type-label">{s.examples}</p>
            <p className="mt-5 type-body">{s.text}</p>
          </li>
        ))}
      </ul>

      <p className="mt-16 max-w-3xl type-lead md:mt-24">
        {paraQuien.closing}
      </p>
    </Reveal>
  );
}
