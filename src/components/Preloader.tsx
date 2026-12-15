import { useEffect, useRef, useState } from "react";
import { SymmetricWaveLoader } from "./ui/symmetric-wave-loader";
import { LogoMark } from "./Logo";

/** Imagens que precisam estar prontas antes da primeira dobra. */
const CRITICAL = ["/images/hero-pullup.jpg", "/images/kettlebell-bw.jpg", "/images/spotter.jpg"];

/**
 * Tela de carregamento: o percentual é REAL (imagens críticas + fontes), com o
 * spinner Symmetric Wave. Ao terminar, duas cortinas sobem e revelam o site.
 * Tempo mínimo de 0,9 s e máximo de 4 s (nunca prende o visitante).
 */
export function Preloader({ onDone }: { onDone: () => void }) {
  const [pct, setPct] = useState(0);
  const [leaving, setLeaving] = useState(false);
  const [gone, setGone] = useState(false);
  const shown = useRef(0);
  const doneRef = useRef(onDone);
  doneRef.current = onDone;

  useEffect(() => {
    const reduce = false;
    const t0 = performance.now();
    let loaded = 0;
    const total = CRITICAL.length + 1;
    let target = 0;
    let raf = 0;
    let finished = false;
    document.documentElement.style.overflow = "hidden";

    const tick = () => {
      shown.current += (target - shown.current) * 0.12;
      if (target - shown.current < 0.4) shown.current = target;
      setPct(Math.round(shown.current));
      if (shown.current >= 100 && !finished) {
        finished = true;
        const wait = Math.max(0, (reduce ? 200 : 900) - (performance.now() - t0));
        window.setTimeout(() => {
          setLeaving(true);
          document.documentElement.style.overflow = "";
          window.setTimeout(() => doneRef.current(), reduce ? 0 : 450);
          window.setTimeout(() => setGone(true), reduce ? 300 : 1500);
        }, wait);
        return;
      }
      raf = requestAnimationFrame(tick);
    };
    const bump = () => {
      loaded++;
      target = Math.min(100, (loaded / total) * 100);
    };
    CRITICAL.forEach((src) => {
      const img = new Image();
      img.onload = img.onerror = bump;
      img.src = src;
    });
    const fonts = document.fonts?.ready ?? Promise.resolve();
    Promise.race([fonts, new Promise((r) => setTimeout(r, 2500))]).then(bump);
    const cap = window.setTimeout(() => (target = 100), 4000);
    raf = requestAnimationFrame(tick);
    return () => {
      cancelAnimationFrame(raf);
      window.clearTimeout(cap);
      document.documentElement.style.overflow = "";
    };
  }, []);

  if (gone) return null;
  return (
    <div aria-hidden={leaving} className="fixed inset-0 z-[100]">
      <div
        className="absolute inset-0 bg-brand transition-[clip-path] delay-150 duration-1000 ease-quart"
        style={{ clipPath: leaving ? "inset(0 0 100% 0)" : "inset(0)" }}
      />
      <div
        className="absolute inset-0 grid place-items-center bg-ink text-bone transition-[clip-path] duration-1000 ease-quart"
        style={{ clipPath: leaving ? "inset(0 0 100% 0)" : "inset(0)" }}
      >
        <div className="grid justify-items-center gap-7 transition-[opacity,translate] duration-500" style={{ opacity: leaving ? 0 : 1, translate: leaving ? "0 -30px" : "0 0" }}>
          <LogoMark size={36} />
          <SymmetricWaveLoader size="lg" bars={11} label="Carregando a NEXT FIT" />
          <div className="flex items-baseline gap-3">
            <span className="display text-[clamp(3rem,9vw,6rem)] tabular-nums">{String(pct).padStart(3, "0")}</span>
            <span className="text-xs font-bold tracking-[0.3em] text-white/60 uppercase">%</span>
          </div>
          <p className="text-[0.7rem] font-semibold tracking-[0.42em] text-white/55 uppercase">Seu próximo nível</p>
        </div>
      </div>
    </div>
  );
}
