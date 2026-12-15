import { useRef } from "react";
import { differentials } from "../data/site";
import { Badge, SectionHead } from "../components/SectionHead";
import { Parallax } from "../motion/Parallax";
import { Reveal } from "../motion/Reveal";

/** Card com holofote que segue o ponteiro (borda e fundo). */
function SpotCard({ d, i }: { d: (typeof differentials)[number]; i: number }) {
  const ref = useRef<HTMLDivElement>(null);
  const Icon = d.icon;
  return (
    <Reveal delay={(i % 3) * 0.1} y={50} className="h-full">
      <div
        ref={ref}
        onPointerMove={(e) => {
          const r = ref.current!.getBoundingClientRect();
          ref.current!.style.setProperty("--x", `${e.clientX - r.left}px`);
          ref.current!.style.setProperty("--y", `${e.clientY - r.top}px`);
        }}
        className="group relative isolate h-full min-h-[260px] overflow-hidden rounded-[22px] bg-black/20 p-[1px] transition-transform duration-500 ease-expo hover:-translate-y-2"
      >
        {/* borda iluminada */}
        <div aria-hidden="true" className="absolute inset-0 -z-10 rounded-[inherit] bg-white/20 [mask:radial-gradient(260px_circle_at_var(--x,50%)_var(--y,50%),#000,transparent_70%)] opacity-0 transition-opacity duration-300 group-hover:opacity-100" />
        <div aria-hidden="true" className="absolute inset-0 -z-10 rounded-[inherit] border border-white/20" />
        <div className="relative grid h-full content-between gap-10 overflow-hidden rounded-[21px] bg-brand-theme/40 p-7">
          <div aria-hidden="true" className="absolute inset-0 -z-10 bg-[radial-gradient(320px_circle_at_var(--x,50%)_var(--y,50%),rgba(0,0,0,.35),transparent_70%)] opacity-0 transition-opacity duration-300 group-hover:opacity-100" />
          <div className="flex items-start justify-between">
            <span className="grid size-14 place-items-center rounded-2xl bg-white text-2xl text-brand transition-[rotate,scale,background-color,color] duration-500 ease-back group-hover:-rotate-12 group-hover:scale-110 group-hover:bg-ink group-hover:text-white">
              <Icon aria-hidden="true" />
            </span>
            <span className="display text-[2.6rem] text-white/25 transition-colors duration-500 group-hover:text-white/60">{String(i + 1).padStart(2, "0")}</span>
          </div>
          <div className="grid gap-2">
            <h3 className="display text-[clamp(1.7rem,2.4vw,2.1rem)]">{d.title}</h3>
            <p className="text-[0.95rem] text-white/85">{d.text}</p>
            {d.placeholder && <Badge className="mt-2 justify-self-start" />}
          </div>
        </div>
      </div>
    </Reveal>
  );
}

export function Differentials() {
  return (
    <section id="diferenciais" data-theme="red" aria-labelledby="diff-title" className="on-red relative overflow-clip py-[clamp(90px,13vw,170px)] text-white">
      <Parallax x={-900} speed={0} className="pointer-events-none absolute top-[6%] left-0 -z-0 whitespace-nowrap select-none" >
        <span aria-hidden="true" className="display text-outline text-[clamp(9rem,26vw,24rem)] [--stroke:rgba(255,255,255,.28)]">Next Fit · Next Fit · Next Fit</span>
      </Parallax>
      <div className="container-nf relative">
        <SectionHead
          id="diff-title"
          eyebrow="Por que a NEXT FIT"
          title="O que faz a diferença"
          accent={["diferença"]}
          badge
          lead="Os pontos abaixo são provisórios: substitua pelos diferenciais reais da academia em src/data/site.ts."
        />
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {differentials.map((d, i) => (
            <SpotCard key={d.title} d={d} i={i} />
          ))}
        </div>
      </div>
    </section>
  );
}
