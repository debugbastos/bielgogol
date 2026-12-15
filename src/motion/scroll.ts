/**
 * Um único laço de scroll para o site todo.
 * Componentes se inscrevem com `onScrollFrame` e recebem uma chamada por quadro (rAF),
 * nunca via estado do React. Isso mantém as animações ligadas ao scroll leves.
 */
type Fn = (y: number, vel: number) => void;
const subs = new Set<Fn>();
let raf = 0;
let lastY = 0;
let vel = 0;
let started = false;

const frame = () => {
  raf = 0;
  const y = window.scrollY;
  const d = y - lastY;
  vel += (d - vel) * 0.25;
  lastY = y;
  subs.forEach((f) => f(y, vel));
  // continua a decair a velocidade até parar
  if (Math.abs(vel) > 0.05) raf = requestAnimationFrame(frame);
};
const schedule = () => {
  if (!raf) raf = requestAnimationFrame(frame);
};

export function onScrollFrame(fn: Fn) {
  if (!started && typeof window !== "undefined") {
    started = true;
    lastY = window.scrollY;
    window.addEventListener("scroll", schedule, { passive: true });
    window.addEventListener("resize", schedule);
  }
  subs.add(fn);
  schedule();
  return () => {
    subs.delete(fn);
  };
}

export const requestScrollFrame = schedule;

export const clamp = (n: number, a = 0, b = 1) => Math.min(b, Math.max(a, n));
export const lerp = (a: number, b: number, t: number) => a + (b - a) * t;
export const easeOutCubic = (t: number) => 1 - Math.pow(1 - t, 3);
export const easeInOut = (t: number) => (t < 0.5 ? 2 * t * t : 1 - Math.pow(-2 * t + 2, 2) / 2);

/**
 * Progresso de um elemento atravessando a tela.
 * 0 = topo do elemento encostando no fundo da tela; 1 = fundo do elemento saindo pelo topo.
 */
export function elementProgress(el: Element, startOffset = 1, endOffset = 0) {
  const r = el.getBoundingClientRect();
  const vh = window.innerHeight;
  const start = vh * startOffset;
  const end = vh * endOffset - r.height;
  return clamp((start - r.top) / (start - end));
}
