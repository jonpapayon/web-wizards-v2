const WEIGHT = {
  hair: "h-px",
  rule: "h-[2px]",
  heavy: "h-[6px]",
} as const;

const TONE = {
  carbon: "bg-carbon-black",
  paper: "bg-warm-paper",
  yellow: "bg-signal-yellow",
  grey: "bg-industrial-grey",
  graphite: "bg-graphite",
  orange: "bg-signal-orange",
} as const;

type Props = {
  weight?: keyof typeof WEIGHT;
  tone?: keyof typeof TONE;
  /** Se dibuja de izquierda a derecha al entrar en pantalla (dentro de <Reveal>). */
  draw?: boolean;
  className?: string;
};

/** Regla horizontal decorativa. Para separar contenido con significado usa <hr>. */
export function Rule({ weight = "rule", tone = "carbon", draw = false, className }: Props) {
  return (
    <div
      aria-hidden="true"
      data-rule={draw ? "" : undefined}
      className={`w-full ${WEIGHT[weight]} ${TONE[tone]} ${className ?? ""}`}
    />
  );
}
