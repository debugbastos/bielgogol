import { useEffect, useRef, type ReactNode } from "react";
import { cn } from "../lib/cn";
import { clamp, onScrollFrame } from "./scroll";
import { useReducedMotion } from "./useReducedMotion";

/** Desloca o conteúdo em velocidade diferente do scroll (efeito de profundidade). */
export function Parallax({
  children,
  speed = 0.2,
  x = 0,
  className,
}: {
  children: ReactNode;
  /** fração do deslocamento vertical (negativo = sobe mais rápido) */
  speed?: number;
  /** deslocamento horizontal em px ao longo da travessia */
  x?: number;
  className?: string;
}) {
  const ref = useRef<HTMLDivElement>(null);
  const reduce = useReducedMotion();
  useEffect(() => {
    if (reduce) return;
    return onScrollFrame(() => {
      const el = ref.current;
      if (!el) return;
      const r = el.parentElement!.getBoundingClientRect();
      const vh = window.innerHeight;
      const p = clamp((vh - r.top) / (vh + r.height)) - 0.5;
      el.style.translate = `${(p * x).toFixed(1)}px ${(p * speed * vh).toFixed(1)}px`;
    });
  }, [reduce, speed, x]);
  return (
    <div ref={ref} className={cn("will-change-transform", className)}>
      {children}
    </div>
  );
}
