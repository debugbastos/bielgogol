import { useEffect, useRef, useState } from "react";
import { useMedia } from "./useReducedMotion";

/**
 * Cursor seguidor (só desktop com mouse). Não esconde o cursor do sistema:
 * um anel vermelho acompanha com atraso, cresce sobre links/botões e mostra um rótulo
 * em elementos com `data-cursor="Texto"`.
 */
export function Cursor() {
  const fine = useMedia("(hover: hover) and (pointer: fine)");
  const ring = useRef<HTMLDivElement>(null);
  const dot = useRef<HTMLDivElement>(null);
  const [label, setLabel] = useState("");
  const [mode, setMode] = useState<"idle" | "link" | "label" | "hidden">("hidden");

  useEffect(() => {
    if (!fine) return;
    let x = -100, y = -100, rx = -100, ry = -100, raf = 0;
    const move = (e: PointerEvent) => {
      if (e.pointerType !== "mouse") return;
      x = e.clientX;
      y = e.clientY;
      if (dot.current) dot.current.style.translate = `${x}px ${y}px`;
      const t = (e.target as Element | null)?.closest?.("[data-cursor], a, button, [role=tab], input, textarea, select, label");
      if (!t) { setMode("idle"); setLabel(""); }
      else if (t instanceof HTMLElement && t.dataset.cursor) { setMode("label"); setLabel(t.dataset.cursor); }
      else if (t.matches("input, textarea, select")) { setMode("hidden"); }
      else { setMode("link"); setLabel(""); }
      if (!raf) raf = requestAnimationFrame(tick);
    };
    const tick = () => {
      raf = 0;
      rx += (x - rx) * 0.18;
      ry += (y - ry) * 0.18;
      if (ring.current) ring.current.style.translate = `${rx}px ${ry}px`;
      if (Math.abs(x - rx) > 0.1 || Math.abs(y - ry) > 0.1) raf = requestAnimationFrame(tick);
    };
    const leave = () => setMode("hidden");
    const reset = () => window.setTimeout(() => setMode("idle"), 60);
    window.addEventListener("click", reset);
    window.addEventListener("keydown", reset);
    window.addEventListener("pointermove", move, { passive: true });
    document.documentElement.addEventListener("pointerleave", leave);
    return () => {
      cancelAnimationFrame(raf);
      window.removeEventListener("pointermove", move);
      window.removeEventListener("click", reset);
      window.removeEventListener("keydown", reset);
      document.documentElement.removeEventListener("pointerleave", leave);
    };
  }, [fine]);

  if (!fine) return null;
  const size = mode === "label" ? 92 : mode === "link" ? 54 : 30;
  return (
    <div aria-hidden="true" className="pointer-events-none fixed inset-0 z-[90] mix-blend-normal">
      <div ref={ring} className="absolute top-0 left-0">
        <div
          className="-translate-x-1/2 -translate-y-1/2 grid place-items-center rounded-full border border-brand/80 transition-[width,height,background-color,opacity] duration-300 ease-expo"
          style={{
            width: size,
            height: size,
            opacity: mode === "hidden" ? 0 : 1,
            backgroundColor: mode === "label" ? "var(--color-brand)" : mode === "link" ? "rgba(225,29,42,.12)" : "transparent",
          }}
        >
          <span
            className="font-display text-[0.8rem] font-extrabold tracking-[0.14em] text-white uppercase italic transition-opacity duration-200"
            style={{ opacity: mode === "label" ? 1 : 0 }}
          >
            {label}
          </span>
        </div>
      </div>
      <div ref={dot} className="absolute top-0 left-0">
        <div
          className="-translate-x-1/2 -translate-y-1/2 h-1.5 w-1.5 rounded-full bg-brand transition-opacity"
          style={{ opacity: mode === "hidden" || mode === "label" ? 0 : 1 }}
        />
      </div>
    </div>
  );
}
