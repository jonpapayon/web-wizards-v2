import type { ElementType, ReactNode } from "react";

type Props = {
  children?: ReactNode;
  as?: ElementType;
  /** Regla carbon gruesa arriba. */
  ruled?: boolean;
  className?: string;
};

/** Bloque de amarillo sólido con texto carbon (13.9:1). */
export function YellowBlock({ children, as: Tag = "div", ruled = false, className }: Props) {
  return (
    <Tag
      className={`bg-signal-yellow text-carbon-black ${ruled ? "border-t-[6px] border-carbon-black" : ""} ${className ?? ""}`}
    >
      {children}
    </Tag>
  );
}
