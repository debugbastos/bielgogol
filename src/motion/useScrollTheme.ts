import { useEffect } from "react";
import { clamp, easeInOut, onScrollFrame } from "./scroll";

/**
 * Transição automática de cores conforme o scroll.
 * Cada seção declara `data-theme="black | white | red"`. Quando a próxima seção entra,
 * as variáveis --page-bg, --fg, --fg-muted, --line e --card são interpoladas entre os
 * dois temas (contraste preservado). Também publica no <html>:
 *  - data-htheme: tema da seção sob o cabeçalho (`data-header` sobrepõe);
 *  - data-scrolled: passou de 24px;
 *  - data-hidden: cabeçalho escondido (rolando para baixo).
 */
type RGBA = [number, number, number, number];
type Theme = Record<"bg" | "fg" | "muted" | "line" | "card", RGBA>;

const themes: Record<string, Theme> = {
  black: {
    bg: [10, 10, 11, 1],
    fg: [247, 246, 242, 1],
    muted: [247, 246, 242, 0.68],
    line: [255, 255, 255, 0.12],
    card: [20, 20, 22, 1],
  },
  white: {
    bg: [246, 245, 242, 1],
    fg: [12, 12, 13, 1],
    muted: [12, 12, 13, 0.66],
    line: [12, 12, 13, 0.13],
    card: [255, 255, 255, 1],
  },
  red: {
    bg: [196, 17, 28, 1],
    fg: [255, 255, 255, 1],
    muted: [255, 255, 255, 0.86],
    line: [255, 255, 255, 0.3],
    card: [0, 0, 0, 0.18],
  },
};

const mix = (a: RGBA, b: RGBA, t: number) => {
  const c = a.map((v, i) => v + (b[i] - v) * t);
  return `rgba(${Math.round(c[0])},${Math.round(c[1])},${Math.round(c[2])},${c[3].toFixed(3)})`;
};

export function useScrollTheme() {
  useEffect(() => {
    const root = document.documentElement;
    let els: HTMLElement[] = [];
    let lastY = window.scrollY;
    let acc = 0;
    const collect = () => {
      // só seções da página (ignora data-theme colocado no <html> por quem hospeda o site)
      els = Array.from(document.querySelectorAll<HTMLElement>("body [data-theme]")).filter((e) => e.dataset.theme! in themes);
    };
    collect();

    const off = onScrollFrame((y) => {
      root.dataset.scrolled = String(y > 24);
      // esconder ao descer, mostrar ao subir (com histerese)
      const d = y - lastY;
      lastY = y;
      acc = Math.sign(d) === Math.sign(acc) ? acc + d : d;
      const menuOpen = root.dataset.menu === "open";
      if (y < 160 || menuOpen) root.dataset.hidden = "false";
      else if (acc > 40) root.dataset.hidden = "true";
      else if (acc < -24) root.dataset.hidden = "false";

      if (!els.length) return;
      const probe = 38;
      const under = els.find((e) => {
        const r = e.getBoundingClientRect();
        return r.top <= probe && r.bottom > probe;
      });
      root.dataset.htheme = under ? (under.dataset.header ?? under.dataset.theme ?? "black") : "black";

      const vh = window.innerHeight;
      let prev = themes[els[0].dataset.theme ?? "black"];
      let cur = prev;
      let t = 0;
      for (let i = 1; i < els.length; i++) {
        const top = els[i].getBoundingClientRect().top;
        const p = easeInOut(clamp((vh * 0.85 - top) / (vh * 0.55)));
        if (p <= 0) break;
        prev = themes[els[i - 1].dataset.theme ?? "black"];
        cur = themes[els[i].dataset.theme ?? "black"];
        t = p;
      }
      const s = root.style;
      s.setProperty("--page-bg", mix(prev.bg, cur.bg, t));
      s.setProperty("--fg", mix(prev.fg, cur.fg, t));
      s.setProperty("--fg-muted", mix(prev.muted, cur.muted, t));
      s.setProperty("--line", mix(prev.line, cur.line, t));
      s.setProperty("--card", mix(prev.card, cur.card, t));
    });

    const mo = new MutationObserver(collect);
    mo.observe(document.body, { childList: true, subtree: true });
    window.addEventListener("resize", collect);
    return () => {
      off();
      mo.disconnect();
      window.removeEventListener("resize", collect);
    };
  }, []);
}
