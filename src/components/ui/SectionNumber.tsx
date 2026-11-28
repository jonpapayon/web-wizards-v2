type Props = {
  /** Número de la sección: 1 → "01". */
  n: number;
  /** Total opcional: muestra "02 / 07". */
  total?: number;
  /** Nombre de la sección: muestra "01 / SISTEMA". */
  label?: string;
  /** Barra naranja: el acento de la vista. Sin él la barra toma el color del texto. */
  accent?: boolean;
  className?: string;
};

const pad = (n: number) => String(n).padStart(2, "0");

/** Numeración tipo revista con barra de 32×6: "▬ 01 / SISTEMA", "▬ 02 / 07". */
export function SectionNumber({ n, total, label, accent = false, className }: Props) {
  return (
    <p className={`type-label inline-flex items-center gap-3 ${className ?? ""}`}>
      <span
        aria-hidden="true"
        className={`h-1.5 w-8 shrink-0 ${accent ? "bg-signal-orange" : "bg-current"}`}
      />
      <span>
        {pad(n)}
        {total !== undefined && ` / ${pad(total)}`}
        {label && ` / ${label}`}
      </span>
    </p>
  );
}
