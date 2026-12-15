import { useEffect, useState } from "react";
import GlyphPortal from "../components/ui/glyph-portal";
import { manifesto } from "../data/site";
import { Reveal } from "../motion/Reveal";

const FALLBACK = '"Arial Black", "Arial", sans-serif';
const FACE = '"Barlow Condensed", "Arial Narrow", "Arial Black", Arial, sans-serif';

/** Espera a fonte de título (máx. 2,2 s): o portal congela a fonte ao montar. */
async function loadHeadingFont(): Promise<boolean> {
  const t0 = performance.now();
  while (performance.now() - t0 < 2200) {
    const face = Array.from(document.fonts).find(
      (f) => f.family.replace(/["']/g, "") === "Barlow Condensed" && f.weight === "900" && f.style === "normal",
    );
    if (face) {
      try {
        await face.load();
        return true;
      } catch {
        return false;
      }
    }
    await new Promise((r) => setTimeout(r, 100));
  }
  return false;
}

/**
 * Glyph Portal: a câmera mergulha numa letra de "NEXT FIT" conforme o scroll,
 * e do lado de dentro aparece o manifesto. O visitante escolhe a letra (hover/toque/setas).
 */
export function Portal() {
  const [family, setFamily] = useState<string | null>(null);

  useEffect(() => {
    let alive = true;
    loadHeadingFont().then((ok) => alive && setFamily(ok ? FACE : FALLBACK));
    return () => {
      alive = false;
    };
  }, []);

  return (
    <div id="portal" data-theme="red" data-header="black" className="relative bg-ink">
      {family ? (
        <GlyphPortal
          word="NEXT FIT"
          fontFamily={family}
          fontWeight={900}
          scrollLength={2.2}
          enterLabel="Entrar"
          hint="Escolha uma letra e role."
          style={{
            "--gp-paper": "#0a0a0b",
            "--gp-ink": "#f7f6f2",
            "--gp-field": "#8d0e16",
            "--gp-foreground": "#ffffff",
            fontFamily: "var(--font-body)",
            letterSpacing: "0.08em",
            textTransform: "uppercase",
            fontWeight: 600,
          }}
          background={
            <div className="absolute inset-0 overflow-hidden" style={{ transform: "scale(var(--gp-field-scale,1))" }}>
              <img src="/images/kettlebell-bw.jpg" alt="" decoding="async" className="h-full w-full object-cover [filter:grayscale(1)_brightness(2)_contrast(1.1)]" />
              <div className="absolute inset-0 bg-brand-deep/80 mix-blend-multiply" />
              <div className="absolute inset-0 bg-[radial-gradient(circle_at_50%_40%,transparent,rgba(10,10,11,.55))]" />
            </div>
          }
          front={
            <>
              <p className="absolute top-[13%] left-1/2 w-[min(92%,760px)] -translate-x-1/2 text-center text-[0.66rem] font-bold tracking-[0.3em] text-brand sm:text-[0.72rem] sm:tracking-[0.42em]">
                A decisão de evoluir começa aqui
              </p>
              <p className="absolute top-[calc(var(--gp-word-bottom,60%)+28px)] left-1/2 w-[min(92%,760px)] -translate-x-1/2 text-center text-[0.66rem] tracking-[0.24em] text-white/55 sm:text-[0.72rem] sm:tracking-[0.3em]">
                Cada letra é uma porta de entrada
              </p>
            </>
          }
        >
          <div className="mx-auto grid w-full max-w-6xl gap-12 normal-case tracking-normal">
            <h2 className="display max-w-[18ch] text-[clamp(2.4rem,5.6vw,5rem)]">{manifesto.title}</h2>
            <ol className="grid gap-5 md:grid-cols-3">
              {manifesto.items.map((it, i) => (
                <Reveal
                  as="li"
                  key={it.n}
                  delay={0.1 + i * 0.12}
                  className="group grid gap-3 rounded-2xl border border-white/20 bg-black/25 p-7 backdrop-blur-sm transition-colors duration-500 hover:bg-black/45"
                >
                  <span className="text-sm font-bold tracking-[0.3em] text-gold">{it.n}</span>
                  <h3 className="display text-[2.2rem]">{it.title}</h3>
                  <p className="text-[0.95rem] leading-relaxed font-normal text-white/80">{it.text}</p>
                  <span aria-hidden="true" className="mt-2 h-[2px] w-10 bg-white transition-[width] duration-700 ease-expo group-hover:w-full" />
                </Reveal>
              ))}
            </ol>
          </div>
        </GlyphPortal>
      ) : (
        <div role="status" className="grid min-h-svh place-items-center text-sm tracking-[0.3em] text-white/60 uppercase">
          Carregando…
        </div>
      )}
    </div>
  );
}
