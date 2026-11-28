import type { ElementType, ReactNode } from "react";

type Props = {
  children: ReactNode;
  as?: ElementType;
  /**
   * "muted" (industrial-grey) solo sobre fondo carbon: sobre papel o amarillo
   * no llega a AA, ahí usa el tono por defecto.
   */
  muted?: boolean;
  className?: string;
};

/** Etiqueta de sistema en IBM Plex Mono: metadatos, estados, datos. */
export function Label({ children, as: Tag = "span", muted = false, className }: Props) {
  return (
    <Tag className={`type-label ${muted ? "text-industrial-grey" : ""} ${className ?? ""}`}>
      {children}
    </Tag>
  );
}
