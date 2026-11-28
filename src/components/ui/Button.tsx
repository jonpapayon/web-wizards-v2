import Link from "next/link";
import type { ReactNode } from "react";

/**
 * primary   amarillo con borde carbon → carbon al hover (sobre papel)
 * secondary contorno carbon → relleno carbon al hover (sobre papel o amarillo)
 * inverse   amarillo → papel al hover (sobre carbon)
 */
const VARIANT = {
  primary:
    "bg-signal-yellow text-carbon-black border-carbon-black hover:bg-carbon-black hover:text-signal-yellow",
  secondary:
    "bg-transparent text-carbon-black border-carbon-black hover:bg-carbon-black hover:text-warm-paper",
  inverse:
    "bg-signal-yellow text-carbon-black border-carbon-black hover:bg-warm-paper",
} as const;

const SIZE = {
  md: "min-h-12 px-5 text-[0.9375rem]",
  lg: "min-h-14 px-7 text-[1.0625rem] md:min-h-16 md:px-8 md:text-[1.1875rem]",
} as const;

type Props = {
  href: string;
  children: ReactNode;
  variant?: keyof typeof VARIANT;
  size?: keyof typeof SIZE;
  /** Flecha al final que avanza al hover. */
  arrow?: boolean;
  /** Abre en otra pestaña (WhatsApp, enlaces externos). */
  external?: boolean;
  className?: string;
};

export function Button({
  href,
  children,
  variant = "primary",
  size = "md",
  arrow = false,
  external = false,
  className,
}: Props) {
  const classes = `group inline-flex items-center justify-center gap-3 border-2 font-sans font-semibold leading-none transition-[background-color,color,border-color,translate] duration-150 active:translate-y-px ${VARIANT[variant]} ${SIZE[size]} ${className ?? ""}`;

  const content = (
    <>
      <span>{children}</span>
      {arrow && (
        <span
          aria-hidden="true"
          className="font-mono transition-[translate,color] duration-200 group-hover:translate-x-1 group-hover:text-signal-orange"
        >
          →
        </span>
      )}
    </>
  );

  if (external || /^(https?:|mailto:|tel:)/.test(href)) {
    return (
      <a
        href={href}
        className={classes}
        {...(external ? { target: "_blank", rel: "noopener noreferrer" } : {})}
      >
        {content}
      </a>
    );
  }

  return (
    <Link href={href} className={classes}>
      {content}
    </Link>
  );
}
