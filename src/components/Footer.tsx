import { footer, nav } from "@/content/home";
import { WHATSAPP_URL } from "@/lib/contact";
import { Rule } from "@/components/ui";

export function Footer() {
  return (
    <footer className="on-dark bg-carbon-black text-warm-paper">
      <div className="shell pb-8 pt-4 md:pt-8">
      <Rule weight="heavy" tone="graphite" />

      <div className="grid-editorial gap-y-10 pt-8">
        <p className="col-span-4 max-w-sm type-lead md:col-span-5">{footer.tagline}</p>

        <nav aria-label="Pie de página" className="col-span-2 md:col-span-3 md:col-start-7">
          <p className="type-label">Secciones</p>
          <ul className="mt-3">
            {nav.links.map((l) => (
              <li key={l.href}>
                <a href={l.href} className="link-draw">
                  {l.label}
                </a>
              </li>
            ))}
          </ul>
        </nav>

        <div className="col-span-2 md:col-span-3">
          <p className="type-label">Contacto</p>
          <ul className="mt-3">
            <li>
              <a href={WHATSAPP_URL} target="_blank" rel="noopener noreferrer" className="link-draw">
                WhatsApp
              </a>
            </li>
            <li className="flex min-h-11 items-center">{footer.location}</li>
          </ul>
        </div>
      </div>

      {/* Wordmark ajustado exacto al ancho del contenedor (textLength), sobre la retícula */}
      <svg
        aria-hidden="true"
        viewBox="0 0 1000 96"
        className="mt-16 block h-auto w-full fill-current md:mt-24"
      >
        <text
          x="0"
          y="95"
          textLength="1000"
          lengthAdjust="spacing"
          fontSize="129"
          style={{ fontFamily: "var(--font-display)", letterSpacing: "-0.03em" }}
        >
          WEB WIZARDS
        </text>
      </svg>

      <div className="mt-6 flex flex-col justify-between gap-2 border-t border-graphite pt-4 type-label text-industrial-grey sm:flex-row">
        <span>© {new Date().getFullYear()} Web Wizards</span>
        <span>webwizards.click</span>
      </div>
      </div>
    </footer>
  );
}
