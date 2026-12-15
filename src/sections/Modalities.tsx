import { useEffect, useLayoutEffect, useRef, useState } from "react";
import { LuArrowUpRight, LuPlus } from "react-icons/lu";
import { modalities, SHOW_PLACEHOLDER_BADGES, type Modality } from "../data/site";
import { Badge, SectionHead } from "../components/SectionHead";
import { ModalityShowcase } from "../components/ModalityShowcase";
import { cn } from "../lib/cn";
import { clamp, onScrollFrame, requestScrollFrame } from "../motion/scroll";
import { useMedia, useReducedMotion } from "../motion/useReducedMotion";
import { Reveal } from "../motion/Reveal";

/** Card com inclinação 3D que segue o mouse e brilho por cima. */
function ModalityCard({ m, i, onOpen }: { m: Modality; i: number; onOpen: () => void }) {
  const ref = useRef<HTMLButtonElement>(null);
  const reduce = useReducedMotion();
  const Icon = m.icon;
  return (
    <button
      ref={ref}
      type="button"
      onClick={onOpen}
      data-cursor="Ver"
      aria-label={`${m.name}: ${m.short} Abrir detalhes`}
      onPointerMove={(e) => {
        if (reduce || e.pointerType !== "mouse") return;
        const el = ref.current!;
        const r = el.getBoundingClientRect();
        const x = (e.clientX - r.left) / r.width - 0.5;
        const y = (e.clientY - r.top) / r.height - 0.5;
        el.style.transitionDuration = "120ms";
        el.style.transform = `perspective(900px) rotateY(${x * 9}deg) rotateX(${-y * 9}deg) translateZ(0)`;
        el.style.setProperty("--mx", `${(x + 0.5) * 100}%`);
        el.style.setProperty("--my", `${(y + 0.5) * 100}%`);
      }}
      onPointerLeave={() => {
        const el = ref.current!;
        el.style.transitionDuration = "";
        el.style.transform = "";
      }}
      className="group relative isolate flex aspect-[4/5] flex-col w-[min(78vw,420px)] shrink-0 snap-start overflow-hidden rounded-[26px] border border-white/10 bg-ink-2 text-left text-white transition-transform duration-700 ease-expo [transform-style:preserve-3d] lg:w-[clamp(320px,29vw,440px)]"
    >
      <img
        data-par
        src={m.image}
        alt=""
        loading="lazy"
        className="absolute inset-0 -z-10 h-full w-full scale-110 object-cover transition-[scale,filter] duration-[1200ms] ease-expo group-hover:scale-125 group-hover:saturate-[1.15]"
      />
      <div aria-hidden="true" className="absolute inset-0 -z-10 bg-[linear-gradient(180deg,rgba(10,10,11,.15)_0%,rgba(10,10,11,.25)_45%,rgba(10,10,11,.92)_100%)]" />
      <div aria-hidden="true" className="absolute inset-0 -z-10 opacity-0 transition-opacity duration-500 group-hover:opacity-100 bg-[radial-gradient(circle_at_var(--mx,50%)_var(--my,50%),rgba(225,29,42,.45),transparent_55%)]" />

      <div className="flex items-start justify-between p-6">
        <span className="flex items-center gap-3">
          <span className="display text-[1.6rem] text-gold">{String(i + 1).padStart(2, "0")}</span>
          {SHOW_PLACEHOLDER_BADGES && m.placeholder && <Badge />}
        </span>
        <span className="grid size-12 place-items-center rounded-full border border-white/40 text-xl backdrop-blur transition-[rotate,background-color,border-color] duration-500 ease-back group-hover:rotate-90 group-hover:border-brand group-hover:bg-brand">
          <LuPlus aria-hidden="true" />
        </span>
      </div>
      <div className="absolute inset-x-0 bottom-0 grid gap-3 p-6">
        <span className="grid size-12 place-items-center rounded-xl bg-brand text-xl transition-[translate,rotate] duration-500 ease-back group-hover:-translate-y-1 group-hover:-rotate-12">
          <Icon aria-hidden="true" />
        </span>
        <h3 className="display text-[clamp(2.2rem,3vw,2.9rem)]">{m.name}</h3>
        <p className="text-[0.92rem] text-white/80">{m.short}</p>
        <span aria-hidden="true" className="grid grid-rows-[0fr] transition-[grid-template-rows] duration-500 ease-expo group-hover:grid-rows-[1fr]">
          <span className="flex items-center gap-2 overflow-hidden text-xs font-bold tracking-[0.2em] uppercase text-gold">
            Ver detalhes <LuArrowUpRight />
          </span>
        </span>
      </div>
    </button>
  );
}

/**
 * Modalidades.
 * Desktop: rolagem horizontal "presa" (a página rola para baixo e os cards andam para o lado).
 * Celular/menos movimento: carrossel com snap por toque. Clique abre a vitrine detalhada.
 */
export function Modalities() {
  const [open, setOpen] = useState<number | null>(null);
  const wide = useMedia("(min-width: 1024px)");
  const pinned = wide;
  const wrap = useRef<HTMLDivElement>(null);
  const rail = useRef<HTMLDivElement>(null);
  const bar = useRef<HTMLDivElement>(null);
  const [dist, setDist] = useState(0);

  useLayoutEffect(() => {
    if (!pinned) return;
    const measure = () => {
      const r = rail.current!;
      setDist(Math.max(0, r.scrollWidth - window.innerWidth));
      requestScrollFrame();
    };
    measure();
    const ro = new ResizeObserver(measure);
    ro.observe(rail.current!);
    window.addEventListener("resize", measure);
    return () => {
      ro.disconnect();
      window.removeEventListener("resize", measure);
    };
  }, [pinned]);

  useEffect(() => {
    if (!pinned) {
      if (rail.current) rail.current.style.translate = "";
      return;
    }
    return onScrollFrame(() => {
      const w = wrap.current, r = rail.current;
      if (!w || !r) return;
      const top = w.getBoundingClientRect().top;
      const p = clamp(-top / Math.max(1, w.offsetHeight - window.innerHeight));
      r.style.translate = `${(-p * dist).toFixed(1)}px 0`;
      if (bar.current) bar.current.style.scale = `${p} 1`;
      // parallax interno de cada foto
      r.querySelectorAll<HTMLElement>("[data-par]").forEach((img) => {
        const b = img.parentElement!.getBoundingClientRect();
        const c = (b.left + b.width / 2) / window.innerWidth - 0.5;
        img.style.translate = `${(-c * 12).toFixed(2)}% 0`;
      });
    });
  }, [pinned, dist]);

  const cards = modalities.map((m, i) => <ModalityCard key={m.id} m={m} i={i} onOpen={() => setOpen(i)} />);
  const endCard = (
    <div className="grid w-[min(78vw,360px)] shrink-0 snap-start content-center gap-6 rounded-[26px] border border-dashed border-white/20 p-8 lg:w-[clamp(280px,24vw,360px)]">
      <p className="display text-[clamp(2.2rem,3vw,2.8rem)]">
        Não sabe <span className="text-brand">por onde</span> começar?
      </p>
      <p className="text-sm text-white/70">Abra a vitrine e compare o foco de cada treino.</p>
      <button
        type="button"
        onClick={() => setOpen(0)}
        className="group inline-flex items-center gap-3 justify-self-start rounded-full bg-white px-6 py-3.5 text-[0.78rem] font-bold tracking-[0.1em] text-ink uppercase transition-colors hover:bg-brand hover:text-white"
      >
        Explorar todas <LuArrowUpRight className="transition-transform duration-500 ease-back group-hover:rotate-45" />
      </button>
    </div>
  );

  return (
    <section id="modalidades" data-theme="black" aria-labelledby="mod-title" className="relative pt-[clamp(90px,13vw,170px)] text-white">
      <div className="container-nf">
        <SectionHead
          id="mod-title"
          eyebrow="Modalidades e treinos"
          title="Treine do seu jeito"
          accent={["jeito"]}
          badge
          lead="Escolha o treino que combina com o seu objetivo. Toque em uma modalidade para ver os detalhes."
        />
      </div>

      {pinned ? (
        <div ref={wrap} style={{ height: `calc(100svh + ${dist}px)` }} className="relative">
          <div className="sticky top-0 flex h-svh flex-col justify-center overflow-hidden">
            <div ref={rail} className="flex w-max items-stretch gap-6 px-[max(clamp(20px,4.4vw,64px),calc((100vw-1440px)/2+64px))] will-change-transform">
              {cards}
              {endCard}
            </div>
            <div className="container-nf mt-10 flex items-center gap-5">
              <span className="text-xs font-bold tracking-[0.3em] text-white/60 uppercase">Role</span>
              <div className="h-[2px] flex-1 overflow-hidden rounded bg-white/12">
                <div ref={bar} className="h-full origin-left bg-brand" style={{ scale: "0 1" }} />
              </div>
              <span className="text-xs font-bold tracking-[0.3em] text-white/60 tabular-nums">{String(modalities.length).padStart(2, "0")}</span>
            </div>
          </div>
        </div>
      ) : (
        <Reveal className="pb-[clamp(90px,13vw,170px)]">
          <div className={cn("no-scrollbar flex snap-x snap-mandatory gap-4 overflow-x-auto pb-4 px-[clamp(20px,4.4vw,64px)] scroll-px-[clamp(20px,4.4vw,64px)]")}>
            {cards}
            {endCard}
          </div>
        </Reveal>
      )}

      <ModalityShowcase index={open} onClose={() => setOpen(null)} onIndex={setOpen} />
    </section>
  );
}
