import { LogoMark } from "./LogoMark";

type Props = {
  /** Muestra la W modular a la izquierda. */
  withMark?: boolean;
  /** Apila WEB / WIZARDS en dos líneas. */
  stacked?: boolean;
  className?: string;
};

/** Wordmark "WEB WIZARDS" en Archivo Black, compacto. Hereda el color del texto. */
export function Wordmark({ withMark = false, stacked = false, className }: Props) {
  return (
    <span
      className={`inline-flex items-center gap-[0.45em] font-display uppercase leading-[0.82] tracking-[-0.02em] ${className ?? ""}`}
    >
      {withMark && <LogoMark className="h-[1em] w-auto shrink-0" />}
      <span className={stacked ? "flex flex-col" : undefined}>
        <span>Web</span>
        {stacked ? null : " "}
        <span>Wizards</span>
      </span>
    </span>
  );
}
