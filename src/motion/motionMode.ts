/**
 * Modo de movimento da página.
 *  - "full": todas as animações.
 *  - "soft": respeita "reduzir movimento" do sistema. Desliga só o movimento pesado
 *    (parallax, ímã, inclinação, deriva de faixas, zoom do portal); fades, revelações,
 *    cursor, carrosséis, menu, modais e troca de cores por seção continuam.
 * O padrão segue o sistema; o visitante pode trocar pelo botão "Movimento".
 */
export type MotionMode = "full" | "soft";

const KEY = "nf-motion";
const osQuery = "(prefers-reduced-motion: reduce)";
const listeners = new Set<() => void>();

function read(): MotionMode {
  try {
    const v = localStorage.getItem(KEY);
    if (v === "full" || v === "soft") return v;
  } catch {
    /* storage indisponível */
  }
  return window.matchMedia(osQuery).matches ? "soft" : "full";
}

let mode: MotionMode = typeof window === "undefined" ? "full" : read();

function apply() {
  document.documentElement.dataset.motion = mode;
}

export function initMotion() {
  mode = read();
  apply();
  window.matchMedia(osQuery).addEventListener("change", () => {
    try {
      if (localStorage.getItem(KEY)) return;
    } catch {
      /* ignore */
    }
    mode = read();
    apply();
    listeners.forEach((l) => l());
  });
}

export const getMotionMode = () => mode;
export const isSoft = () => mode === "soft";
export const osPrefersReduced = () => window.matchMedia(osQuery).matches;

export function setMotionMode(next: MotionMode) {
  mode = next;
  try {
    localStorage.setItem(KEY, next);
  } catch {
    /* ignore */
  }
  apply();
  listeners.forEach((l) => l());
}

export function subscribeMotion(cb: () => void) {
  listeners.add(cb);
  return () => listeners.delete(cb);
}

/** Mesma forma de um MediaQueryList, para código que já usava matchMedia. */
export const softMedia = {
  get matches() {
    return mode === "soft";
  },
  addEventListener: (_: "change", cb: () => void) => void listeners.add(cb),
  removeEventListener: (_: "change", cb: () => void) => void listeners.delete(cb),
};
