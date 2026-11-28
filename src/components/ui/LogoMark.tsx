import type { SVGProps } from "react";

/** Rejilla 5×4 de la W modular (1 = módulo lleno). */
export const W_GRID = [
  [1, 0, 0, 0, 1],
  [1, 0, 1, 0, 1],
  [1, 0, 1, 0, 1],
  [0, 1, 0, 1, 0],
] as const;

const CELL = 10;
const GAP = 2.5;
const STEP = CELL + GAP;
export const W_VIEWBOX = `0 0 ${5 * CELL + 4 * GAP} ${4 * CELL + 3 * GAP}`;

const FILL = {
  carbon: "fill-carbon-black",
  yellow: "fill-signal-yellow",
  paper: "fill-warm-paper",
  graphite: "fill-graphite",
  current: "fill-current",
} as const;

export type MarkColor = keyof typeof FILL;

type Props = Omit<SVGProps<SVGSVGElement>, "color"> & {
  color?: MarkColor;
  /** Texto accesible; sin él el símbolo es decorativo. */
  title?: string;
};

/**
 * Símbolo de Web Wizards: W de 10 módulos.
 * Versiones de marca: carbon sobre papel, yellow sobre carbon, carbon sobre yellow.
 */
export function LogoMark({ color = "current", title, className, ...rest }: Props) {
  return (
    <svg
      viewBox={W_VIEWBOX}
      xmlns="http://www.w3.org/2000/svg"
      className={`${FILL[color]} ${className ?? ""}`}
      role={title ? "img" : undefined}
      aria-hidden={title ? undefined : true}
      aria-label={title}
      focusable="false"
      {...rest}
    >
      {W_GRID.flatMap((row, r) =>
        row.map((on, c) =>
          on ? (
            <rect
              key={`${r}-${c}`}
              x={c * STEP}
              y={r * STEP}
              width={CELL}
              height={CELL}
            />
          ) : null
        )
      )}
    </svg>
  );
}
