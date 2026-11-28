import Link from "next/link";
import { nav } from "@/content/home";
import { WHATSAPP_URL } from "@/lib/contact";
import { Button, Rule, Wordmark } from "@/components/ui";

/* Navegación con la marca al centro (nav-centre): secciones a la izquierda, acción a la derecha. */
export function Header() {
  const [first, second, third] = nav.links;
  return (
    <header className="shell">
      <div className="grid grid-cols-[minmax(0,1fr)_auto] items-center gap-2 py-4 sm:gap-6 lg:grid-cols-[1fr_auto_1fr] md:py-5">
        <nav aria-label="Secciones" className="hidden lg:block">
          <ul className="flex items-center gap-8">
            {[first, second].map((l) => (
              <li key={l.href}>
                <a href={l.href} className="link-draw type-label">
                  {l.label}
                </a>
              </li>
            ))}
          </ul>
        </nav>

        <Link href="/" aria-label="Web Wizards, inicio" className="flex min-h-11 items-center lg:justify-center">
          <Wordmark withMark className="whitespace-nowrap text-[1rem] max-[359px]:[&>span:last-child]:sr-only sm:text-[1.375rem] md:text-[1.625rem]" />
        </Link>

        <div className="flex items-center justify-end gap-8">
          <span className="hidden lg:block">
            <a href={third.href} className="link-draw type-label">
              {third.label}
            </a>
          </span>
          <Button href={WHATSAPP_URL} external className="px-4! sm:px-5!">
            {nav.cta}
          </Button>
        </div>
      </div>
      <Rule weight="heavy" />
    </header>
  );
}
