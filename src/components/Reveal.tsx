"use client";

import { useEffect, useRef, type ElementType, type ReactNode } from "react";

type Props = {
  children: ReactNode;
  as?: ElementType;
  className?: string;
  id?: string;
  /** Anima al cargar en vez de al entrar en pantalla (hero). */
  immediate?: boolean;
  "aria-labelledby"?: string;
};

/**
 * Animación sobria con Anime.js, una sola vez por bloque:
 *  [data-rule]    regla que se dibuja de izquierda a derecha
 *  [data-rule-y]  regla vertical que se dibuja de arriba abajo
 *  [data-enter]   bloque que entra (opacidad + 16px); data-delay en ms
 *  [data-count]   contador de hora "HH:MM" que corre desde 00:00
 * Con prefers-reduced-motion no se anima nada y todo queda en su estado final.
 */
export function Reveal({
  children,
  as: Tag = "div",
  className,
  id,
  immediate = false,
  "aria-labelledby": labelledBy,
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
      counts.forEach((el) => (el.textContent = "00:00"));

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
          const [h, m] = target.split(":").map(Number);
          const state = { v: 0 };
          running.push(
            animate(state, {
              v: h * 60 + m,
              duration: 1400,
              delay: i * 120,
              ease: "outQuart",
              onUpdate: () => {
                const t = Math.round(state.v);
                el.textContent = `${String(Math.floor(t / 60)).padStart(2, "0")}:${String(t % 60).padStart(2, "0")}`;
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
    <Tag ref={ref} id={id} className={className} aria-labelledby={labelledBy}>
      {children}
    </Tag>
  );
}
