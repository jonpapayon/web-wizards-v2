import { footer, nav } from "@/content/home";
import { WHATSAPP_URL } from "@/lib/contact";
import { Rule } from "@/components/ui";

export function Footer() {
  return (
    <footer className="shell pb-8 pt-16 md:pt-24">
      <Rule weight="heavy" />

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

      {/* Wordmark a todo lo ancho */}
      <p
        aria-hidden="true"
        className="mt-16 whitespace-nowrap font-display text-[11.2vw] uppercase leading-[0.8] tracking-[-0.03em] min-[1440px]:text-[10.1rem] md:mt-24"
      >
        Web Wizards
      </p>

      <div className="mt-6 flex flex-col justify-between gap-2 border-t border-carbon-black pt-4 type-label sm:flex-row">
        <span>© {new Date().getFullYear()} Web Wizards</span>
        <span>webwizards.click</span>
      </div>
    </footer>
  );
}
