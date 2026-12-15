import { useEffect, useLayoutEffect, useRef, useState } from "react";
import { LuArrowLeft, LuArrowRight, LuX } from "react-icons/lu";
import { modalities } from "../data/site";
import { useDialog } from "../hooks/useDialog";
import { cn } from "../lib/cn";
import { whatsappLink, externalProps } from "../lib/links";
import { Badge } from "./SectionHead";
import { Button } from "./Button";

/** Número que conta de 0 até o valor. */
function CountUp({ to, run }: { to: number; run: boolean }) {
  const [v, setV] = useState(0);
  useEffect(() => {
    if (!run) return setV(0);
    let raf = 0;
    const t0 = performance.now();
    const tick = (t: number) => {
      const p = Math.min(1, (t - t0) / 1100);
      setV(Math.round(to * (1 - Math.pow(1 - p, 3))));
      if (p < 1) raf = requestAnimationFrame(tick);
    };
    raf = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(raf);
  }, [to, run]);
  return <>{v}</>;
}

/**
 * Vitrine das modalidades (adaptada do "spatial-product-showcase"):
 * disco com a foto e anéis girando, métricas que enchem, seletor em pílula com
 * indicador deslizante. Setas ← → trocam, Esc fecha.
 */
export function ModalityShowcase({
  index,
  onClose,
  onIndex,
}: {
  index: number | null;
  onClose: () => void;
  onIndex: (i: number) => void;
}) {
  const ref = useRef<HTMLDivElement>(null);
  const pills = useRef<HTMLDivElement>(null);
  const open = index !== null;
  const [shown, setShown] = useState(false);
  const [run, setRun] = useState(false);
  const [ind, setInd] = useState({ x: 0, w: 0 });
  const n = modalities.length;

  const go = (d: number) => index !== null && onIndex((index + d + n) % n);
  useDialog(open, onClose, ref, (e) => {
    if (e.key === "ArrowRight") go(1);
    if (e.key === "ArrowLeft") go(-1);
  });

  useEffect(() => {
    if (!open) {
      setShown(false);
      return;
    }
    const id = requestAnimationFrame(() => setShown(true));
    return () => cancelAnimationFrame(id);
  }, [open]);

  // reinicia as barras a cada troca
  useEffect(() => {
    if (index === null) return;
    setRun(false);
    const t = window.setTimeout(() => setRun(true), 220);
    return () => window.clearTimeout(t);
  }, [index]);

  useLayoutEffect(() => {
    if (index === null) return;
    const b = pills.current?.querySelector<HTMLElement>(`[data-i="${index}"]`);
    if (b) setInd({ x: b.offsetLeft, w: b.offsetWidth });
  }, [index, shown]);

  if (index === null) return null;
  const m = modalities[index];
  const Icon = m.icon;
  const wa = whatsappLink(`Olá! Quero saber mais sobre ${m.name} na NEXT FIT.`);

  return (
    <div
      ref={ref}
      role="dialog"
      aria-modal="true"
      aria-labelledby="ms-title"
      tabIndex={-1}
      className={cn(
        "fixed inset-0 z-[80] overflow-y-auto bg-ink text-white outline-none transition-[opacity,clip-path] duration-700 ease-quart",
        shown ? "opacity-100 [clip-path:inset(0_0_0_0_round_0)]" : "opacity-0 [clip-path:inset(8%_8%_8%_8%_round_32px)]",
      )}
    >
      <div aria-hidden="true" className="pointer-events-none fixed inset-0 bg-[radial-gradient(circle_at_28%_45%,rgba(225,29,42,.28),transparent_55%)]" />
      <button
        type="button"
        onClick={onClose}
        aria-label="Fechar"
        className="group fixed top-5 right-5 z-10 grid size-12 place-items-center rounded-full border border-white/20 bg-ink/60 backdrop-blur transition-colors hover:border-brand hover:bg-brand"
      >
        <LuX className="text-xl transition-transform duration-500 ease-back group-hover:rotate-90" />
      </button>

      <div className="container-nf relative grid min-h-svh items-center gap-10 py-24 pb-36 lg:grid-cols-2 lg:gap-16">
        {/* Disco */}
        <div className="relative mx-auto aspect-square w-[min(78vw,520px)]">
          <div aria-hidden="true" className="absolute -inset-[7%] animate-spin-slow rounded-full border border-dashed border-white/25" />
          <div aria-hidden="true" className="absolute -inset-[14%] animate-spin-rev rounded-full border border-white/10">
            <span className="absolute top-1/2 -left-1.5 size-3 rounded-full bg-brand shadow-[0_0_20px_4px_rgba(225,29,42,.7)]" />
          </div>
          <div key={m.id} className="relative size-full overflow-hidden rounded-full border border-white/15 bg-ink-2 shadow-[0_40px_120px_rgba(0,0,0,.6)] [animation:nf-disc_.9s_var(--ease-expo)_both]">
            <img src={m.image} alt={m.name} className="size-full object-cover" />
            <div className="absolute inset-0 bg-[radial-gradient(circle,transparent_45%,rgba(10,10,11,.7))]" />
          </div>
          <span key={`i${m.id}`} className="absolute right-[4%] bottom-[8%] grid size-16 animate-pop place-items-center rounded-2xl bg-brand text-2xl shadow-[0_20px_50px_-10px_rgba(225,29,42,.8)] [animation-delay:.25s]">
            <Icon aria-hidden="true" />
          </span>
        </div>

        {/* Texto */}
        <div key={`t${m.id}`} className="grid gap-6">
          <div className="flex animate-fade-up flex-wrap items-center gap-3">
            <span className="text-sm font-bold tracking-[0.3em] text-gold">
              {String(index + 1).padStart(2, "0")} / {String(n).padStart(2, "0")}
            </span>
            {m.placeholder && <Badge />}
          </div>
          <h2 id="ms-title" className="display animate-fade-up text-[clamp(2.6rem,5.4vw,5rem)] [overflow-wrap:anywhere] [animation-delay:.06s]">
            {m.name}
          </h2>
          <p className="animate-fade-up text-xl text-white/90 [animation-delay:.12s]">{m.short}</p>
          <p className="max-w-[52ch] animate-fade-up leading-relaxed text-white/70 [animation-delay:.18s]">{m.description}</p>

          <ul className="grid gap-4 pt-2" aria-label="Perfil do treino (ilustrativo)">
            {m.metrics.map((mt, i) => (
              <li key={mt.label} className="grid gap-2">
                <div className="flex justify-between text-sm">
                  <span className="font-semibold">{mt.label}</span>
                  <span className="text-white/60 tabular-nums">
                    <CountUp to={mt.value} run={run} />%
                  </span>
                </div>
                <div className="h-2 overflow-hidden rounded-full bg-white/10">
                  <div
                    className="h-full origin-left rounded-full bg-linear-to-r from-brand-deep via-brand to-brand transition-[scale] duration-[1100ms] ease-expo"
                    style={{ scale: `${run ? mt.value / 100 : 0} 1`, transitionDelay: `${i * 0.08}s` }}
                  />
                </div>
              </li>
            ))}
          </ul>
          <p className="text-xs text-white/45">Perfil ilustrativo: ajuste ou remova em src/data/site.ts.</p>

          <div className="flex flex-wrap gap-3 pt-2">
            {wa ? (
              <Button href={wa} {...externalProps} arrow>
                Quero treinar {m.name}
              </Button>
            ) : (
              <Button href="#matricula" onClick={onClose} arrow>
                Quero treinar {m.name}
              </Button>
            )}
            <div className="flex gap-2">
              <button type="button" onClick={() => go(-1)} aria-label="Modalidade anterior" className="grid size-12 place-items-center rounded-full border border-white/20 transition-colors hover:border-brand hover:bg-brand">
                <LuArrowLeft />
              </button>
              <button type="button" onClick={() => go(1)} aria-label="Próxima modalidade" className="grid size-12 place-items-center rounded-full border border-white/20 transition-colors hover:border-brand hover:bg-brand">
                <LuArrowRight />
              </button>
            </div>
          </div>
        </div>
      </div>

      {/* Seletor em pílula */}
      <div
        ref={pills}
        role="tablist"
        aria-label="Modalidades"
        className="no-scrollbar fixed bottom-[calc(22px+env(safe-area-inset-bottom))] left-1/2 flex max-w-[calc(100vw-24px)] -translate-x-1/2 gap-1 overflow-x-auto rounded-full border border-white/12 bg-ink-2/90 p-1.5 shadow-[0_20px_60px_rgba(0,0,0,.6)] backdrop-blur-xl"
      >
        <span aria-hidden="true" className="absolute top-1.5 bottom-1.5 left-0 rounded-full bg-brand transition-[translate,width] duration-500 ease-expo" style={{ translate: `${ind.x}px 0`, width: ind.w }} />
        {modalities.map((x, i) => (
          <button
            key={x.id}
            data-i={i}
            role="tab"
            aria-selected={i === index}
            onClick={() => onIndex(i)}
            className="relative z-10 shrink-0 rounded-full px-4 py-2.5 text-[0.78rem] font-semibold whitespace-nowrap text-white/70 transition-colors hover:text-white aria-selected:text-white"
          >
            {x.name}
          </button>
        ))}
      </div>
    </div>
  );
}
