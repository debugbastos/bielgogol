import { useRef, type ReactNode } from "react";
import { cn } from "../lib/cn";
import { isSoft } from "./motionMode";

/**
 * Efeito magnético: o conteúdo é atraído pelo ponteiro e volta com mola ao sair.
 * Só em mouse (pointer fino); toque e "menos movimento" ficam estáticos.
 */
export function Magnetic({
  children,
  strength = 0.35,
  className,
}: {
  children: ReactNode;
  strength?: number;
  className?: string;
}) {
  const ref = useRef<HTMLSpanElement>(null);
  const ok = () =>
    window.matchMedia("(hover: hover) and (pointer: fine)").matches && !isSoft();

  return (
    <span
      ref={ref}
      className={cn("inline-flex transition-[translate] duration-500 ease-back", className)}
      onPointerMove={(e) => {
        if (e.pointerType !== "mouse" || !ok()) return;
        const el = ref.current!;
        const r = el.getBoundingClientRect();
        const x = (e.clientX - (r.left + r.width / 2)) * strength;
        const y = (e.clientY - (r.top + r.height / 2)) * strength;
        el.style.transitionDuration = "150ms";
        el.style.translate = `${x}px ${y}px`;
      }}
      onPointerLeave={() => {
        const el = ref.current!;
        el.style.transitionDuration = "";
        el.style.translate = "0 0";
      }}
    >
      {children}
    </span>
  );
}
