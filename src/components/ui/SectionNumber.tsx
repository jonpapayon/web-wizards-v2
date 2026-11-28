type Props = {
  /** Número de la sección: 1 → "01". */
  n: number;
  /** Total opcional: muestra "02 / 07". */
  total?: number;
  /** Nombre de la sección: muestra "01 / SISTEMA". */
  label?: string;
  /** Punto naranja: el acento de la vista. Úsalo una vez por pantalla. */
  accent?: boolean;
  className?: string;
};

const pad = (n: number) => String(n).padStart(2, "0");

/** Numeración tipo revista: "01 / SISTEMA", "02 / 07". */
export function SectionNumber({ n, total, label, accent = false, className }: Props) {
  return (
    <p className={`type-label inline-flex items-center gap-2 ${className ?? ""}`}>
      {accent && (
        <span aria-hidden="true" className="size-2 shrink-0 bg-signal-orange" />
      )}
      <span>{pad(n)}</span>
      {total !== undefined && <span>/ {pad(total)}</span>}
      {label && <span>/ {label}</span>}
    </p>
  );
}
