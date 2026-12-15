import { useLayoutEffect, useRef, useState, type KeyboardEvent } from "react";
import { about } from "../data/site";
import { Badge, Eyebrow } from "../components/SectionHead";
import { LogoMark } from "../components/Logo";
import { ImageReveal, Reveal, ScrollWords, SplitText } from "../motion/Reveal";
import { Parallax } from "../motion/Parallax";

/** Selo giratório com texto em círculo. */
function SpinBadge() {
  return (
    <div className="relative grid size-36 place-items-center rounded-full bg-brand text-white shadow-[0_20px_60px_-15px_rgba(225,29,42,.8)] md:size-40">
      <svg viewBox="0 0 100 100" className="absolute inset-0 size-full animate-spin-slow" aria-hidden="true">
        <defs>
          <path id="nf-circle" d="M50,50 m-38,0 a38,38 0 1,1 76,0 a38,38 0 1,1 -76,0" />
        </defs>
        <text className="fill-white text-[9.4px] font-bold tracking-[0.32em] uppercase">
          <textPath href="#nf-circle">Next Fit • Academia • Evolução • </textPath>
        </text>
      </svg>
      <LogoMark size={24} className="[--logo-mark:#fff]" />
    </div>
  );
}

export function About() {
  const [tab, setTab] = useState(about.tabs[0].id);
  const list = useRef<HTMLDivElement>(null);
  const [ind, setInd] = useState({ x: 0, w: 0 });
  const current = about.tabs.find((t) => t.id === tab)!;

  useLayoutEffect(() => {
    const measure = () => {
      const b = list.current?.querySelector<HTMLButtonElement>(`[data-tab="${tab}"]`);
      if (b) setInd({ x: b.offsetLeft, w: b.offsetWidth });
    };
    measure();
    window.addEventListener("resize", measure);
    return () => window.removeEventListener("resize", measure);
  }, [tab]);

  const onKey = (e: KeyboardEvent) => {
    const i = about.tabs.findIndex((t) => t.id === tab);
    let n = i;
    if (e.key === "ArrowRight") n = (i + 1) % about.tabs.length;
    else if (e.key === "ArrowLeft") n = (i - 1 + about.tabs.length) % about.tabs.length;
    else if (e.key === "Home") n = 0;
    else if (e.key === "End") n = about.tabs.length - 1;
    else return;
    e.preventDefault();
    setTab(about.tabs[n].id);
    list.current?.querySelector<HTMLButtonElement>(`[data-tab="${about.tabs[n].id}"]`)?.focus();
  };

  return (
    <section id="sobre" data-theme="white" aria-labelledby="about-title" className="relative py-[clamp(90px,13vw,180px)] text-fg">
      <div className="container-nf grid items-center gap-16 lg:grid-cols-[1.02fr_1fr] lg:gap-20">
        {/* Fotos */}
        <div className="relative order-2 lg:order-1">
          <ImageReveal
            src={about.photos.main}
            alt="Aluno treinando supino com acompanhamento de instrutor na NEXT FIT"
            parallax={0.16}
            className="aspect-[4/5] w-[82%] rounded-[28px]"
          />
          <Parallax speed={-0.12} className="absolute right-0 bottom-[-8%] w-[46%]">
            <ImageReveal
              src={about.photos.secondary}
              alt="Atleta se preparando para levantar a barra"
              from="left"
              delay={0.25}
              className="aspect-[3/4] rounded-[22px] border-[6px] border-page shadow-[0_30px_80px_-30px_rgba(0,0,0,.45)]"
            />
          </Parallax>
          <Reveal delay={0.4} scale={0.6} y={0} className="absolute top-[6%] right-[6%] md:right-[10%]">
            <SpinBadge />
          </Reveal>
        </div>

        {/* Texto */}
        <div className="order-1 grid gap-8 lg:order-2">
          <Reveal className="flex flex-wrap items-center gap-3" y={16}>
            <Eyebrow>{about.eyebrow}</Eyebrow>
          </Reveal>
          <SplitText id="about-title" text={about.title} accent={["Evoluir."]} className="display text-[clamp(2.8rem,6.4vw,5.8rem)]" />
          <ScrollWords text={about.lead} accent={["NEXT", "FIT", "próximo", "nível"]} className="text-[clamp(1.25rem,2vw,1.7rem)] leading-snug font-medium" />

          <Reveal delay={0.1} className="grid gap-6">
            <div ref={list} role="tablist" aria-label="Sobre a NEXT FIT" onKeyDown={onKey} className="no-scrollbar relative flex gap-1 overflow-x-auto rounded-full border border-line p-1.5">
              <span
                aria-hidden="true"
                className="absolute top-1.5 bottom-1.5 rounded-full bg-brand transition-[translate,width] duration-500 ease-expo"
                style={{ translate: `${ind.x}px 0`, width: ind.w, left: 0 }}
              />
              {about.tabs.map((t) => (
                <button
                  key={t.id}
                  data-tab={t.id}
                  role="tab"
                  id={`tab-${t.id}`}
                  aria-selected={tab === t.id}
                  aria-controls={`panel-${t.id}`}
                  tabIndex={tab === t.id ? 0 : -1}
                  onClick={() => setTab(t.id)}
                  className="relative z-10 shrink-0 rounded-full px-5 py-2.5 text-[0.82rem] font-semibold whitespace-nowrap text-muted transition-colors duration-300 hover:text-fg aria-selected:text-white"
                >
                  {t.label}
                </button>
              ))}
            </div>
            <div
              key={current.id}
              role="tabpanel"
              id={`panel-${current.id}`}
              aria-labelledby={`tab-${current.id}`}
              className="grid min-h-[160px] animate-fade-up content-start gap-3 rounded-2xl bg-card p-7 shadow-[0_20px_60px_-40px_rgba(0,0,0,.35)]"
            >
              <div className="flex flex-wrap items-center gap-3">
                <h3 className="display text-[1.9rem]">{current.title}</h3>
                {current.placeholder && <Badge />}
              </div>
              <p className="leading-relaxed text-muted">{current.text}</p>
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
