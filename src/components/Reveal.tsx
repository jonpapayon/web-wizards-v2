"use client";

import { useEffect, useRef, type ElementType, type HTMLAttributes, type ReactNode } from "react";

type Props = Omit<HTMLAttributes<HTMLElement>, "children"> & {
  children: ReactNode;
  as?: ElementType;
  className?: string;
  id?: string;
  /** Anima al cargar en vez de al entrar en pantalla (hero). */
  immediate?: boolean;
  "aria-labelledby"?: string;
  /** Atributos de datos (p. ej. data-moment para los momentos del kit). */
  [key: `data-${string}`]: string | undefined;
};

/**
 * Animación sobria con Anime.js, una sola vez por bloque:
 *  [data-rule]    regla que se dibuja de izquierda a derecha
 *  [data-rule-y]  regla vertical que se dibuja de arriba abajo
 *  [data-enter]   bloque que entra (opacidad + 16px); data-delay en ms
 *  [data-count]   hora "HH:MM": la hora queda fija y solo corren los minutos desde :00
 * Con prefers-reduced-motion no se anima nada y todo queda en su estado final.
 */
export function Reveal({
  children,
  as: Tag = "div",
  className,
  id,
  immediate = false,
  "aria-labelledby": labelledBy,
  ...rest
}: Props) {
  const ref = useRef<HTMLElement>(null);

  useEffect(() => {
    const root = ref.current;
    if (!root) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    let cancelled = false;
    let observer: IntersectionObserver | null = null;
    let cleanupFocus: (() => void) | null = null;
    const running: { revert: () => unknown }[] = [];

    (async () => {
      const { animate, stagger, utils } = await import("animejs");
      if (cancelled) return;

      const rules = root.querySelectorAll<HTMLElement>("[data-rule]");
      const rulesY = root.querySelectorAll<HTMLElement>("[data-rule-y]");
      const enters = root.querySelectorAll<HTMLElement>("[data-enter]");
      const counts = root.querySelectorAll<HTMLElement>("[data-count]");

      // Estado inicial en línea: sobrevive a que el layout quite la clase "anim"
      if (rules.length) utils.set(rules, { scaleX: 0, transformOrigin: "0% 50%" });
      if (rulesY.length) utils.set(rulesY, { scaleY: 0, transformOrigin: "50% 0%" });
      if (enters.length) utils.set(enters, { opacity: 0, translateY: 16 });
      counts.forEach((el) => {
        const [hh] = (el.dataset.count ?? "00:00").split(":");
        el.textContent = `${hh}:00`;
      });

      const play = () => {
        if (rules.length)
          running.push(
            animate(rules, { scaleX: 1, duration: 900, delay: stagger(140), ease: "outExpo" })
          );
        if (rulesY.length)
          running.push(
            animate(rulesY, { scaleY: 1, duration: 700, delay: stagger(240, { start: 300 }), ease: "inOutQuad" })
          );
        if (enters.length)
          running.push(
            animate(enters, {
              opacity: 1,
              translateY: 0,
              duration: 650,
              ease: "outQuart",
              delay: (el?: unknown, i?: number) => {
                const d = (el as HTMLElement | undefined)?.dataset.delay;
                return d !== undefined ? Number(d) : (i ?? 0) * 90;
              },
            })
          );
        counts.forEach((el, i) => {
          const target = el.dataset.count ?? "00:00";
          const [hh, mm] = target.split(":");
          const m = Number(mm);
          if (!m) return; // "10:00": nada que contar
          const state = { v: 0 };
          running.push(
            animate(state, {
              v: m,
              duration: 1100,
              delay: i * 120,
              ease: "outQuart",
              onUpdate: () => {
                el.textContent = `${hh}:${String(Math.round(state.v)).padStart(2, "0")}`;
              },
              onComplete: () => {
                el.textContent = target;
              },
            })
          );
        });
      };

      if (immediate) {
        play();
        return;
      }

      let played = false;
      const once = () => {
        if (played) return;
        played = true;
        observer?.disconnect();
        root.removeEventListener("focusin", once);
        play();
      };
      // El teclado nunca cae en algo invisible: el foco dispara la animación al instante
      root.addEventListener("focusin", once);
      observer = new IntersectionObserver(
        (entries) => {
          if (entries.some((e) => e.isIntersecting)) once();
        },
        { threshold: 0, rootMargin: "0px 0px -15% 0px" }
      );
      observer.observe(root);
      cleanupFocus = () => root.removeEventListener("focusin", once);
    })();

    return () => {
      cancelled = true;
      observer?.disconnect();
      cleanupFocus?.();
      running.forEach((a) => a.revert());
      root.querySelectorAll<HTMLElement>("[data-count]").forEach((el) => {
        el.textContent = el.dataset.count ?? "";
      });
    };
  }, [immediate]);

  return (
    <Tag ref={ref} id={id} className={className} aria-labelledby={labelledBy} {...rest}>
      {children}
    </Tag>
  );
}
