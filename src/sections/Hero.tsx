import { useEffect, useRef } from "react";
import { LuArrowDown } from "react-icons/lu";
import { brand, heroValues } from "../data/site";
import { Button } from "../components/Button";
import { cn } from "../lib/cn";
import { SplitText } from "../motion/Reveal";
import { useAppReady } from "../motion/ready";
import { clamp, onScrollFrame } from "../motion/scroll";
import { useReducedMotion } from "../motion/useReducedMotion";

const LINES: { text: string; accent?: boolean; drift: number }[] = [
  { text: "Seu próximo", drift: -1 },
  { text: "nível", accent: true, drift: 1 },
  { text: "começa aqui", drift: -0.6 },
];

/**
 * Hero (layout inspirado no mockup "Forge", com a marca NEXT FIT).
 * Entrada: foto abre da direita e assenta o zoom; título sobe letra por letra;
 * "Melhor que ontem" é escrito da esquerda para a direita.
 * Scroll: foto em parallax, linhas do título se afastam e somem.
 * Mouse: brilho vermelho e foto acompanham o ponteiro.
 */
export function Hero() {
  const ready = useAppReady();
  const reduce = useReducedMotion();
  const section = useRef<HTMLElement>(null);
  const photo = useRef<HTMLDivElement>(null);
  const glow = useRef<HTMLDivElement>(null);
  const lines = useRef<(HTMLSpanElement | null)[]>([]);
  const content = useRef<HTMLDivElement>(null);

  // Scroll: parallax + título se abrindo
  useEffect(() => {
    if (reduce) return;
    return onScrollFrame((y) => {
      const h = section.current?.offsetHeight ?? 1;
      const p = clamp(y / h);
      if (photo.current) photo.current.style.translate = `0 ${(p * 22).toFixed(2)}%`;
      lines.current.forEach((el, i) => {
        if (!el) return;
        el.style.translate = `${(LINES[i].drift * p * 18).toFixed(2)}vw 0`;
        el.style.opacity = String(1 - p * 1.3);
      });
      if (content.current) content.current.style.opacity = String(1 - p * 1.8);
    });
  }, [reduce]);

  // Mouse: brilho e leve deslocamento da foto
  useEffect(() => {
    if (reduce || !window.matchMedia("(pointer: fine)").matches) return;
    const el = section.current!;
    let raf = 0, tx = 0, ty = 0, x = 0, y = 0;
    const move = (e: PointerEvent) => {
      const r = el.getBoundingClientRect();
      tx = (e.clientX - r.left) / r.width - 0.5;
      ty = (e.clientY - r.top) / r.height - 0.5;
      if (!raf) raf = requestAnimationFrame(tick);
    };
    const tick = () => {
      raf = 0;
      x += (tx - x) * 0.08;
      y += (ty - y) * 0.08;
      if (glow.current) glow.current.style.translate = `${x * 30}vw ${y * 30}vh`;
      const img = photo.current?.firstElementChild as HTMLElement | null;
      if (img) img.style.translate = `${x * -18}px ${y * -12}px`;
      if (Math.abs(tx - x) > 0.001 || Math.abs(ty - y) > 0.001) raf = requestAnimationFrame(tick);
    };
    el.addEventListener("pointermove", move);
    return () => {
      el.removeEventListener("pointermove", move);
      cancelAnimationFrame(raf);
    };
  }, [reduce]);

  let charDelay = 0.15;

  return (
    <section
      ref={section}
      id="inicio"
      data-theme="black"
      aria-labelledby="hero-title"
      className="relative isolate flex min-h-svh flex-col overflow-clip bg-ink pt-[calc(var(--header-h)+clamp(20px,4vh,48px))] text-bone"
    >
      {/* Foto */}
      <div aria-hidden="true" className="absolute inset-0 -z-10">
        <div
          ref={photo}
          className="absolute inset-y-0 right-0 w-full transition-[clip-path] duration-[1600ms] ease-quart will-change-transform md:w-[72%]"
          style={{ clipPath: ready ? "inset(0 0 0 0)" : "inset(0 0 0 100%)" }}
        >
          <img
            src="/images/hero-pullup.jpg"
            alt=""
            fetchPriority="high"
            className="absolute -inset-[4%] h-[108%] w-[108%] max-w-none object-cover object-[62%_28%] transition-[scale] duration-[2200ms] ease-expo"
            style={{ scale: ready ? "1" : "1.3" }}
          />
          <div className="absolute inset-0 bg-[linear-gradient(90deg,#0a0a0b_0%,rgba(10,10,11,.55)_38%,rgba(10,10,11,.1)_70%)] max-md:bg-[linear-gradient(180deg,rgba(10,10,11,.5)_0%,rgba(10,10,11,.75)_55%,#0a0a0b_100%)]" />
          <div className="absolute inset-0 bg-[radial-gradient(circle_at_78%_30%,rgba(225,29,42,.55),transparent_55%)] mix-blend-multiply" />
        </div>
        <div ref={glow} className="absolute top-[20%] left-[40%] size-[46vmax] rounded-full bg-brand/25 blur-[120px] will-change-transform" />
        <div className="absolute inset-0 bg-[repeating-linear-gradient(115deg,transparent_0_46px,rgba(255,255,255,.025)_46px_47px)]" />
      </div>

      <div className="container-nf relative flex flex-1 flex-col">
        <p
          className="flex flex-wrap gap-x-3 text-[0.72rem] font-bold tracking-[0.42em] text-white/75 uppercase transition-[opacity,translate] duration-1000 ease-expo"
          style={{ opacity: ready ? 1 : 0, translate: ready ? "0 0" : "0 16px", transitionDelay: "0.1s" }}
        >
          Força <span className="text-brand">/</span> Evolução <span className="text-brand">/</span> Superação
        </p>

        <h1 id="hero-title" aria-label="Seu próximo nível começa aqui" className="display relative mt-5 text-[clamp(3.3rem,8.6vw,8.8rem)] md:mt-7">
          {LINES.map((l, i) => {
            const d = charDelay;
            charDelay += l.text.length * 0.025 + 0.05;
            return (
              <span key={l.text} ref={(el) => { lines.current[i] = el; }} className="block will-change-transform" aria-hidden="true">
                <SplitText as="span" text={l.text} mode="chars" delay={d} stagger={0.025} play={ready} className={cn("block", l.accent && "text-brand")} />
              </span>
            );
          })}
          <span
            aria-hidden="true"
            className="font-script absolute top-[40%] left-[36%] hidden -rotate-[6deg] text-[clamp(2rem,3.6vw,3.6rem)] leading-[0.9] font-bold whitespace-nowrap text-brand normal-case not-italic transition-[clip-path] delay-[1.4s] duration-[1400ms] ease-quart md:block"
            style={{ clipPath: ready ? "inset(-20% -5% -20% -5%)" : "inset(-20% 105% -20% -5%)" }}
          >
            Melhor que ontem
          </span>
        </h1>

        <div ref={content} className="mt-7 grid gap-7 md:mt-8">
          <p
            className="max-w-[46ch] text-[clamp(1rem,1.3vw,1.15rem)] leading-relaxed text-white/80 transition-[opacity,translate,filter] duration-1000 ease-expo"
            style={{ opacity: ready ? 1 : 0, translate: ready ? "0 0" : "0 24px", filter: ready ? "none" : "blur(6px)", transitionDelay: "0.9s" }}
          >
            {brand.description}
          </p>
          <div
            className="flex flex-wrap items-center gap-6 transition-[opacity,translate] duration-1000 ease-expo"
            style={{ opacity: ready ? 1 : 0, translate: ready ? "0 0" : "0 24px", transitionDelay: "1.05s" }}
          >
            <Button href="#matricula" arrow size="lg">
              Comece agora
            </Button>
            <a href="#portal" className="group flex items-center gap-4 text-white">
              <span className="relative grid size-14 place-items-center overflow-hidden rounded-full border border-white/30 transition-colors duration-300 group-hover:border-brand group-hover:bg-brand">
                <LuArrowDown className="animate-scroll-cue text-lg" />
              </span>
              <span className="grid leading-tight">
                <strong className="text-[0.95rem]">Conheça a NEXT FIT</strong>
                <span className="text-xs text-white/60">role para explorar</span>
              </span>
            </a>
          </div>
        </div>

        <ul className="mt-auto grid grid-cols-2 border-t border-white/12 pt-4 pb-6 md:mt-12 lg:grid-cols-4">
          {heroValues.map(({ icon: Icon, label, sub }, i) => (
            <li
              key={label}
              className="group flex items-center gap-4 py-3 transition-[opacity,translate] duration-1000 ease-expo lg:border-l lg:border-white/12 lg:px-7 lg:first:border-l-0 lg:first:pl-0"
              style={{ opacity: ready ? 1 : 0, translate: ready ? "0 0" : "0 30px", transitionDelay: `${1.2 + i * 0.08}s` }}
            >
              <span className="grid size-11 shrink-0 place-items-center rounded-xl bg-brand/15 text-xl text-brand transition-[background-color,color,rotate] duration-500 ease-back group-hover:-rotate-12 group-hover:bg-brand group-hover:text-white">
                <Icon aria-hidden="true" />
              </span>
              <span className="grid">
                <strong className="display text-[1.35rem] not-italic">{label}</strong>
                <span className="text-xs text-white/60">{sub}</span>
              </span>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
