import Link from "next/link";
import { nav } from "@/content/home";
import { WHATSAPP_URL } from "@/lib/contact";
import { Button, Rule, Wordmark } from "@/components/ui";

export function Header() {
  return (
    <header className="shell">
      <div className="flex items-center justify-between gap-3 py-4 sm:gap-6 md:py-5">
        <Link href="/" aria-label="Web Wizards, inicio" className="flex min-h-11 items-center">
          <Wordmark withMark className="whitespace-nowrap text-[0.9375rem] min-[360px]:text-[1rem] sm:text-[1.375rem] md:text-[1.625rem]" />
        </Link>

        <nav aria-label="Principal" className="flex items-center gap-8">
          <ul className="hidden items-center gap-8 lg:flex">
            {nav.links.map((l) => (
              <li key={l.href}>
                <a href={l.href} className="link-draw type-label">
                  {l.label}
                </a>
              </li>
            ))}
          </ul>
          <Button href={WHATSAPP_URL} external>
            {nav.cta}
          </Button>
        </nav>
      </div>
      <Rule weight="heavy" />
    </header>
  );
}
