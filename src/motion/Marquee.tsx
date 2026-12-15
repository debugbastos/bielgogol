import { useEffect, useRef, type ReactNode } from "react";
import { onScrollFrame } from "./scroll";
import { useReducedMotion } from "./useReducedMotion";
import { cn } from "../lib/cn";

/**
 * Letreiro infinito que reage ao scroll: acelera com a velocidade da rolagem
 * e inverte o sentido quando você rola para cima. Pausa fora da tela.
 */
export function Marquee({
  children,
  speed = 60,
  reverse = false,
  className,
}: {
  children: ReactNode;
  /** px por segundo */
  speed?: number;
  reverse?: boolean;
  className?: string;
}) {
  const wrap = useRef<HTMLDivElement>(null);
  const track = useRef<HTMLDivElement>(null);
  const reduce = useReducedMotion();

  useEffect(() => {
    if (reduce) return;
    let x = 0, last = performance.now(), raf = 0, boost = 0, dir = reverse ? -1 : 1, visible = false;
    const off = onScrollFrame((_, v) => {
      boost = Math.min(Math.abs(v) * 0.9, 24);
      if (Math.abs(v) > 0.6) dir = (v > 0 ? 1 : -1) * (reverse ? -1 : 1);
    });
    const io = new IntersectionObserver(([e]) => {
      visible = e.isIntersecting;
      if (visible && !raf) { last = performance.now(); raf = requestAnimationFrame(tick); }
    });
    io.observe(wrap.current!);
    const tick = (now: number) => {
      raf = 0;
      if (!visible) return;
      const dt = Math.min(64, now - last) / 1000;
      last = now;
      boost *= 0.94;
      const t = track.current!;
      const half = t.scrollWidth / 2;
      x -= dir * (speed * dt + boost);
      if (x <= -half) x += half;
      if (x > 0) x -= half;
      t.style.translate = `${x}px 0`;
      raf = requestAnimationFrame(tick);
    };
    return () => { off(); io.disconnect(); cancelAnimationFrame(raf); };
  }, [reduce, speed, reverse]);

  return (
    <div ref={wrap} className={cn("overflow-hidden", className)}>
      <div ref={track} className="flex w-max will-change-transform">
        <div className="flex shrink-0 items-center">{children}</div>
        <div className="flex shrink-0 items-center" aria-hidden="true">{children}</div>
      </div>
    </div>
  );
}
