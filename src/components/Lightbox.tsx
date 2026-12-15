import { useEffect, useRef, useState } from "react";
import { LuChevronLeft, LuChevronRight, LuX } from "react-icons/lu";
import { useDialog } from "../hooks/useDialog";
import { cn } from "../lib/cn";

export type LightboxItem = { image: string; title: string; description?: string };

/**
 * Galeria ampliada: abre com zoom, troca de foto deslizando na direção certa,
 * arrastar/deslizar no celular, setas do teclado, Esc e miniaturas.
 */
export function Lightbox({
  items,
  index,
  onClose,
  onIndex,
}: {
  items: LightboxItem[];
  index: number | null;
  onClose: () => void;
  onIndex: (i: number) => void;
}) {
  const ref = useRef<HTMLDivElement>(null);
  const open = index !== null;
  const [dir, setDir] = useState(1);
  const [shown, setShown] = useState(false);
  const drag = useRef({ x: 0, on: false, dx: 0 });
  const imgWrap = useRef<HTMLDivElement>(null);
  const n = items.length;

  const go = (d: number) => {
    if (index === null) return;
    setDir(d);
    onIndex((index + d + n) % n);
  };

  useDialog(open, onClose, ref, (e) => {
    if (e.key === "ArrowRight") go(1);
    if (e.key === "ArrowLeft") go(-1);
  });

  useEffect(() => {
    if (!open) return setShown(false);
    const id = requestAnimationFrame(() => setShown(true));
    return () => cancelAnimationFrame(id);
  }, [open]);

  if (index === null) return null;
  const it = items[index];

  return (
    <div
      ref={ref}
      role="dialog"
      aria-modal="true"
      aria-label={`Imagem ampliada: ${it.title}`}
      tabIndex={-1}
      className={cn(
        "fixed inset-0 z-[80] grid grid-rows-[auto_1fr_auto] bg-ink/95 text-bone outline-none backdrop-blur-md transition-opacity duration-500",
        shown ? "opacity-100" : "opacity-0",
      )}
      onClick={(e) => e.target === e.currentTarget && onClose()}
    >
      <div className="flex items-center justify-between px-5 py-4 sm:px-8">
        <span className="text-xs font-bold tracking-[0.3em] text-gold tabular-nums">
          {String(index + 1).padStart(2, "0")} / {String(n).padStart(2, "0")}
        </span>
        <button
          type="button"
          onClick={onClose}
          aria-label="Fechar galeria"
          className="group grid size-12 place-items-center rounded-full border border-white/20 transition-colors hover:border-brand hover:bg-brand"
        >
          <LuX className="text-xl transition-transform duration-500 ease-back group-hover:rotate-90" />
        </button>
      </div>

      <div className="relative grid min-h-0 place-items-center px-4 sm:px-24">
        <div
          ref={imgWrap}
          key={index}
          className="relative h-full max-h-[70vh] w-full max-w-5xl touch-pan-y select-none"
          style={{ animation: `${dir > 0 ? "nf-lb-next" : "nf-lb-prev"} .7s var(--ease-expo) both` }}
          onPointerDown={(e) => {
            drag.current = { x: e.clientX, on: true, dx: 0 };
            (e.currentTarget as HTMLElement).setPointerCapture(e.pointerId);
          }}
          onPointerMove={(e) => {
            if (!drag.current.on) return;
            drag.current.dx = e.clientX - drag.current.x;
            if (imgWrap.current) imgWrap.current.style.translate = `${drag.current.dx * 0.6}px 0`;
          }}
          onPointerUp={() => {
            const { dx } = drag.current;
            drag.current.on = false;
            if (imgWrap.current) imgWrap.current.style.translate = "";
            if (Math.abs(dx) > 60) go(dx < 0 ? 1 : -1);
          }}
        >
          <img
            src={it.image}
            alt={it.title}
            draggable={false}
            className={cn(
              "mx-auto h-full w-auto max-w-full rounded-2xl object-contain shadow-[0_40px_120px_rgba(0,0,0,.6)] transition-[scale] duration-700 ease-expo",
              shown ? "scale-100" : "scale-90",
            )}
          />
        </div>
        <button
          type="button"
          onClick={() => go(-1)}
          aria-label="Imagem anterior"
          className="absolute top-1/2 left-3 grid size-12 -translate-y-1/2 place-items-center rounded-full border border-white/20 bg-ink/50 transition-colors hover:border-brand hover:bg-brand sm:left-8"
        >
          <LuChevronLeft className="text-xl" />
        </button>
        <button
          type="button"
          onClick={() => go(1)}
          aria-label="Próxima imagem"
          className="absolute top-1/2 right-3 grid size-12 -translate-y-1/2 place-items-center rounded-full border border-white/20 bg-ink/50 transition-colors hover:border-brand hover:bg-brand sm:right-8"
        >
          <LuChevronRight className="text-xl" />
        </button>
      </div>

      <div className="grid justify-items-center gap-4 px-5 pt-4 pb-[calc(20px+env(safe-area-inset-bottom))]">
        <div key={`c${index}`} className="animate-fade-up text-center">
          <p className="display text-[clamp(1.6rem,3.4vw,2.4rem)]">{it.title}</p>
          {it.description && <p className="mt-1 text-sm text-white/65">{it.description}</p>}
        </div>
        <div className="no-scrollbar flex max-w-full gap-2 overflow-x-auto p-1" role="tablist" aria-label="Miniaturas">
          {items.map((m, i) => (
            <button
              key={i}
              type="button"
              role="tab"
              aria-selected={i === index}
              aria-label={`Ver ${m.title}`}
              onClick={() => {
                setDir(i > index ? 1 : -1);
                onIndex(i);
              }}
              className={cn(
                "h-12 w-16 shrink-0 overflow-hidden rounded-lg border-2 transition-[opacity,border-color,translate] duration-300",
                i === index ? "-translate-y-1 border-brand opacity-100" : "border-transparent opacity-50 hover:opacity-90",
              )}
            >
              <img src={m.image} alt="" className="h-full w-full object-cover" loading="lazy" />
            </button>
          ))}
        </div>
      </div>
    </div>
  );
}
