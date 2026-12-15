import { useCallback, useEffect, useLayoutEffect, useRef, useState, type KeyboardEvent, type PointerEvent } from "react";
import { LuChevronUp, LuChevronDown } from "react-icons/lu";
import { cn } from "../../lib/cn";

/**
 * Infinite Slider (adaptado do "argent-loop-infinite-slider").
 *
 * Diferenças para a versão original:
 *  - vive dentro de um contêiner (não sequestra o scroll da página inteira);
 *  - a roda do mouse só é capturada depois de clicar no carrossel (Esc ou sair do mouse liberam);
 *  - arrastar com o mouse/dedo, setas do teclado e botões visíveis;
 *  - clique (sem arrastar) abre a imagem ampliada via `onOpen`;
 *  - o laço de animação pausa quando o carrossel não está na tela.
 */

export type SliderItem = {
  id: string;
  title: string;
  category: string;
  description: string;
  image: string;
};

const CONFIG = {
  WHEEL_SPEED: 0.75,
  MAX_WHEEL: 150,
  LERP: 0.1,
  SNAP_LERP: 0.14,
  SNAP_IDLE_MS: 140,
  BUFFER: 2,
  MINI_H: 230,
};

const mod = (i: number, n: number) => ((i % n) + n) % n;
const pad = (n: number) => String(n).padStart(2, "0");

export function InfiniteSlider({
  items,
  onOpen,
  label = "Galeria da estrutura",
}: {
  items: SliderItem[];
  onOpen?: (index: number) => void;
  label?: string;
}) {
  const n = items.length;
  const wrapRef = useRef<HTMLDivElement>(null);
  const slides = useRef(new Map<number, HTMLDivElement>());
  const minis = useRef(new Map<number, HTMLDivElement>());
  const infos = useRef(new Map<number, HTMLDivElement>());
  const raf = useRef(0);
  const onOpenRef = useRef(onOpen);
  onOpenRef.current = onOpen;

  const st = useRef({
    cur: 0,
    target: 0,
    H: 600,
    idx: 0,
    drag: false,
    startY: 0,
    startT: 0,
    moved: 0,
    last: 0,
    gestureStart: 0,
    settled: true,
    active: false,
    visible: true,
  });

  const [range, setRange] = useState({ min: -CONFIG.BUFFER, max: CONFIG.BUFFER });
  const [index, setIndex] = useState(0);
  const [active, setActive] = useState(false);

  const apply = useCallback(() => {
    const s = st.current;
    const miniY = (s.cur * CONFIG.MINI_H) / s.H;
    slides.current.forEach((el, i) => {
      const y = i * s.H + s.cur;
      el.style.transform = `translate3d(0,${y}px,0)`;
      const img = el.firstElementChild as HTMLElement | null;
      if (img) img.style.transform = `translate3d(0,${-y * 0.08}px,0) scale(1.2)`;
    });
    minis.current.forEach((el, i) => {
      el.style.transform = `translate3d(0,${i * CONFIG.MINI_H + miniY}px,0)`;
    });
    infos.current.forEach((el, i) => {
      el.style.transform = `translate3d(0,${i * CONFIG.MINI_H + miniY}px,0)`;
    });
  }, []);

  /** Marca o índice de onde o gesto começou (para o snap saber a direção pretendida). */
  const begin = useCallback(() => {
    const s = st.current;
    if (s.settled) {
      s.gestureStart = Math.round(-s.target / s.H);
      s.settled = false;
    }
  }, []);

  const go = useCallback(
    (d: number) => {
      const s = st.current;
      begin();
      s.target = -(Math.round(-s.target / s.H) + d) * s.H;
      s.last = performance.now();
    },
    [begin],
  );

  useEffect(() => {
    const wrap = wrapRef.current!;
    const s = st.current;

    const measure = () => {
      const h = wrap.clientHeight || 600;
      if (h !== s.H) {
        s.H = h;
        s.target = -s.idx * h;
        s.cur = s.target;
        apply();
      }
    };
    measure();
    const ro = new ResizeObserver(measure);
    ro.observe(wrap);

    const io = new IntersectionObserver(([e]) => {
      s.visible = e.isIntersecting;
    });
    io.observe(wrap);

    const tick = () => {
      raf.current = requestAnimationFrame(tick);
      if (!s.visible) return;
      const now = performance.now();
      if (!s.drag && now - s.last > CONFIG.SNAP_IDLE_MS) {
        // Snap com intenção: passar de ~12% do caminho já avança para a próxima imagem
        // (uma única "volta" da roda do mouse é suficiente).
        const frac = -s.target / s.H;
        const d = frac - s.gestureStart;
        let idx = Math.round(frac);
        if (Math.abs(d) >= 0.07) {
          idx = d > 0 ? Math.max(idx, s.gestureStart + 1) : Math.min(idx, s.gestureStart - 1);
        } else {
          idx = s.gestureStart;
        }
        const snap = -idx * s.H;
        s.target += (snap - s.target) * CONFIG.SNAP_LERP;
        if (Math.abs(snap - s.target) < 1) {
          s.target = snap;
          s.settled = true;
        }
      }
      s.cur += (s.target - s.cur) * CONFIG.LERP;
      apply();
      const idx = Math.round(-s.target / s.H);
      if (idx !== s.idx) {
        s.idx = idx;
        setRange({ min: idx - CONFIG.BUFFER, max: idx + CONFIG.BUFFER });
        setIndex(mod(idx, n));
      }
    };
    raf.current = requestAnimationFrame(tick);

    const onWheel = (e: WheelEvent) => {
      if (!s.active) return; // só captura depois do clique
      e.preventDefault();
      begin();
      s.last = performance.now();
      const d = Math.max(Math.min(e.deltaY * CONFIG.WHEEL_SPEED, CONFIG.MAX_WHEEL), -CONFIG.MAX_WHEEL);
      s.target -= d;
    };
    wrap.addEventListener("wheel", onWheel, { passive: false });

    return () => {
      cancelAnimationFrame(raf.current);
      ro.disconnect();
      io.disconnect();
      wrap.removeEventListener("wheel", onWheel);
    };
  }, [apply, n, begin]);

  useLayoutEffect(() => {
    apply();
  }, [range, apply]);

  const setActiveBoth = (v: boolean) => {
    st.current.active = v;
    setActive(v);
  };

  const onPointerDown = (e: PointerEvent) => {
    if ((e.target as HTMLElement).closest("[data-slider-ctrl]")) return;
    const s = st.current;
    begin();
    s.drag = true;
    s.startY = e.clientY;
    s.startT = s.target;
    s.moved = 0;
    s.last = performance.now();
    setActiveBoth(true);
    (e.currentTarget as HTMLElement).setPointerCapture?.(e.pointerId);
  };
  const onPointerMove = (e: PointerEvent) => {
    const s = st.current;
    if (!s.drag) return;
    const dy = e.clientY - s.startY;
    s.moved = Math.max(s.moved, Math.abs(dy));
    s.target = s.startT + dy * 1.3;
    s.last = performance.now();
  };
  const onPointerUp = () => {
    const s = st.current;
    if (!s.drag) return;
    s.drag = false;
    s.last = performance.now();
    if (s.moved < 6) onOpenRef.current?.(mod(s.idx, n));
  };
  const onKeyDown = (e: KeyboardEvent) => {
    if (["ArrowDown", "ArrowRight", "PageDown"].includes(e.key)) {
      e.preventDefault();
      go(1);
    } else if (["ArrowUp", "ArrowLeft", "PageUp"].includes(e.key)) {
      e.preventDefault();
      go(-1);
    } else if (e.key === "Enter" || e.key === " ") {
      e.preventDefault();
      onOpenRef.current?.(mod(st.current.idx, n));
    } else if (e.key === "Escape") {
      setActiveBoth(false);
    }
  };

  const indices: number[] = [];
  for (let i = range.min; i <= range.max; i++) indices.push(i);
  const item = (i: number) => items[mod(i, n)];
  const current = items[index];

  return (
    <div
      ref={wrapRef}
      data-active={active}
      data-cursor={active ? "Abrir" : "Arraste"}
      tabIndex={0}
      role="region"
      aria-roledescription="carrossel"
      aria-label={label}
      onPointerDown={onPointerDown}
      onPointerMove={onPointerMove}
      onPointerUp={onPointerUp}
      onPointerCancel={onPointerUp}
      onPointerLeave={() => {
        if (!st.current.drag) setActiveBoth(false);
      }}
      onKeyDown={onKeyDown}
      className={cn(
        "relative h-[min(86vh,760px)] touch-pan-x overflow-hidden rounded-[28px] bg-ink text-white outline-none select-none",
        "ring-2 ring-transparent transition-shadow duration-500 data-[active=true]:ring-brand focus-visible:ring-gold",
      )}
    >
      <div className="absolute inset-0">
        {indices.map((i) => {
          const d = item(i);
          return (
            <div
              key={i}
              className="absolute inset-0 overflow-hidden will-change-transform"
              ref={(el) => {
                if (el) slides.current.set(i, el);
                else slides.current.delete(i);
              }}
            >
              <img src={d.image} alt={d.title} draggable={false} decoding="async" className="absolute inset-0 h-full w-full object-cover object-[50%_30%] will-change-transform" />
            </div>
          );
        })}
      </div>
      <div aria-hidden="true" className="pointer-events-none absolute inset-0 bg-[linear-gradient(90deg,rgba(10,10,11,.78)_0%,rgba(10,10,11,.15)_55%,rgba(10,10,11,.55)_100%)]" />

      <div key={current.id} aria-hidden="true" className="absolute bottom-[clamp(24px,5vw,56px)] left-[clamp(20px,4vw,48px)] grid max-w-[60%] gap-3">
        <span className="animate-fade-up text-sm font-bold tracking-[0.3em] text-gold tabular-nums">{pad(index + 1)} / {pad(n)}</span>
        <span className="display animate-fade-up text-[clamp(2.6rem,6vw,5.6rem)] [animation-delay:.08s]">{current.title}</span>
        <span className="animate-fade-up text-[0.95rem] text-white/75 [animation-delay:.16s]">{current.description}</span>
      </div>

      <div aria-hidden="true" className="pointer-events-none absolute top-1/2 right-[clamp(16px,2.4vw,32px)] hidden h-[230px] w-[min(360px,40%)] -translate-y-1/2 grid-cols-[120px_1fr] overflow-hidden rounded-2xl border border-white/15 bg-ink/75 backdrop-blur-md md:grid">
        <div className="relative h-[230px] overflow-hidden">
          {indices.map((i) => (
            <div
              key={i}
              className="absolute inset-0 overflow-hidden p-2 will-change-transform"
              ref={(el) => {
                if (el) minis.current.set(i, el);
                else minis.current.delete(i);
              }}
            >
              <img src={item(i).image} alt="" draggable={false} loading="lazy" className="h-full w-full rounded-xl object-cover" />
            </div>
          ))}
        </div>
        <div className="relative h-[230px] overflow-hidden">
          {indices.map((i) => {
            const d = item(i);
            return (
              <div
                key={i}
                className="absolute inset-0 grid content-center gap-2 p-4 will-change-transform"
                ref={(el) => {
                  if (el) infos.current.set(i, el);
                  else infos.current.delete(i);
                }}
              >
                <div className="flex justify-between text-[0.62rem] font-bold tracking-[0.18em] uppercase">
                  <span className="text-gold">{pad(mod(i, n) + 1)}</span>
                  <span className="text-white/60">{d.category}</span>
                </div>
                <strong className="display text-[1.5rem]">{d.title}</strong>
                <p className="text-[0.8rem] leading-snug text-white/70">{d.description}</p>
              </div>
            );
          })}
        </div>
      </div>

      <div className="absolute top-5 right-5 flex gap-2" data-slider-ctrl>
        <button type="button" onClick={() => go(-1)} aria-label="Imagem anterior" data-slider-ctrl className="grid size-11 place-items-center rounded-full border border-white/25 bg-ink/40 backdrop-blur transition-colors hover:border-brand hover:bg-brand">
          <LuChevronUp />
        </button>
        <button type="button" onClick={() => go(1)} aria-label="Próxima imagem" data-slider-ctrl className="grid size-11 place-items-center rounded-full border border-white/25 bg-ink/40 backdrop-blur transition-colors hover:border-brand hover:bg-brand">
          <LuChevronDown />
        </button>
      </div>

      <div aria-hidden="true" className="absolute top-1/2 left-4 hidden -translate-y-1/2 flex-col gap-2 md:flex">
        {items.map((it, i) => (
          <span key={it.id} className={cn("w-[3px] rounded-full transition-[height,background-color] duration-500 ease-expo", i === index ? "h-8 bg-brand" : "h-3 bg-white/35")} />
        ))}
      </div>

      <p aria-hidden="true" className="absolute top-5 left-5 rounded-full bg-ink/55 px-4 py-2 text-[0.66rem] font-bold tracking-[0.2em] uppercase backdrop-blur">
        {active ? "Rolagem ativa · Esc para sair" : "Clique e role, ou arraste"}
      </p>
      <span className="sr-only" aria-live="polite">
        {`${index + 1} de ${n}: ${current.title}. Pressione Enter para ampliar.`}
      </span>
    </div>
  );
}
