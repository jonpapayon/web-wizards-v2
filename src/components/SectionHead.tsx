import type { ReactNode } from "react";
import { Rule, SectionNumber } from "@/components/ui";

type Props = {
  n: number;
  label: string;
  title: ReactNode;
  titleId: string;
  /** Barra naranja junto al número (un acento por vista). */
  accent?: boolean;
  /** Sobre fondo carbon: regla gruesa en papel. */
  dark?: boolean;
  /** Número sobre el titular en una sola columna (para composiciones en dos columnas). */
  stacked?: boolean;
  /** Texto de apoyo bajo el titular. */
  children?: ReactNode;
};

/** Cabecera de sección: regla gruesa que se dibuja, numeración y titular. */
export function SectionHead({ n, label, title, titleId, accent, dark, stacked, children }: Props) {
  return (
    <div>
      <Rule weight="heavy" tone={dark ? "paper" : "carbon"} draw />
      <div className={stacked ? "mt-5" : "grid-editorial mt-5 gap-y-5"}>
        <div className={stacked ? "" : "col-span-4 md:col-span-3"}>
          <SectionNumber n={n} label={label} accent={accent} />
        </div>
        <div className={stacked ? "mt-5" : "col-span-4 md:col-span-9"}>
          <h2 id={titleId} className="type-h2 text-balance break-words">
            {title}
          </h2>
          {children && (
            <div className="mt-6 max-w-2xl type-lead">
              {children}
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
