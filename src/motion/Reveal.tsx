import {
  Fragment,
  useEffect,
  useRef,
  type CSSProperties,
  type ElementType,
  type ReactNode,
} from "react";
import { cn } from "../lib/cn";
import { useInView } from "./useInView";
import { useReducedMotion } from "./useReducedMotion";
import { clamp, onScrollFrame } from "./scroll";

/* ------------------------------------------------------------------ */
/* Reveal — sobe, aparece e desfoca → foca quando entra na tela        */
/* ------------------------------------------------------------------ */
type RevealProps = {
  as?: ElementType;
  children?: ReactNode;
  className?: string;
  delay?: number;
  y?: number;
  x?: number;
  scale?: number;
  blur?: boolean;
  /** Quando definido, ignora o scroll e anima quando `play` vira true. */
  play?: boolean;
  style?: CSSProperties;
  [k: string]: unknown;
};

export function Reveal({
  as: Tag = "div",
  children,
  className,
  delay = 0,
  y = 36,
  x = 0,
  scale = 1,
  blur = true,
  play,
  style,
  ...rest
}: RevealProps) {
  const ref = useRef<HTMLElement>(null);
  const seen = useInView(ref);
  const soft = useReducedMotion();
  const on = play ?? seen;
  if (soft) {
    y = Math.min(y, 12);
    x = 0;
    scale = 1;
    blur = false;
  }
  return (
    <Tag
      ref={ref}
      data-in={on}
      className={cn(
        "transition-[opacity,translate,scale,filter] duration-[1100ms] ease-expo",
        className,
      )}
      style={{
        transitionDelay: `${delay}s`,
        opacity: on ? 1 : 0,
        translate: on ? "0 0" : `${x}px ${y}px`,
        scale: on ? "1" : String(scale),
        filter: on || !blur ? "none" : "blur(8px)",
        ...style,
      }}
      {...rest}
    >
      {children}
    </Tag>
  );
}

/* ------------------------------------------------------------------ */
/* SplitText — palavras (ou letras) surgem de dentro de uma máscara     */
/* ------------------------------------------------------------------ */
type SplitProps = {
  text: string;
  as?: ElementType;
  className?: string;
  /** Palavras pintadas de vermelho */
  accent?: string[];
  accentClassName?: string;
  mode?: "words" | "chars";
  delay?: number;
  stagger?: number;
  play?: boolean;
  id?: string;
};

const norm = (w: string) => w.toLowerCase().replace(/[.,!?:;]/g, "");

export function SplitText({
  text,
  as: Tag = "h2",
  className,
  accent = [],
  accentClassName = "text-brand [.on-red_&]:text-ink",
  mode = "words",
  delay = 0,
  stagger,
  play,
  id,
}: SplitProps) {
  const ref = useRef<HTMLElement>(null);
  const seen = useInView(ref, { margin: "0px 0px -8% 0px" });
  const on = play ?? seen;
  const step = stagger ?? (mode === "chars" ? 0.028 : 0.07);
  const accents = accent.map(norm);
  let i = 0;
  const lines = text.split("\n");

  return (
    <Tag ref={ref} id={id} className={className} aria-label={text.replace(/\n/g, " ")}>
      {lines.map((line, li) => (
        <span key={li} className="block" aria-hidden="true">
          {line.split(" ").map((word, wi, arr) => {
            const isAccent = accents.includes(norm(word));
            const pieces = mode === "chars" ? Array.from(word) : [word];
            return (
              <Fragment key={wi}>
                <span className={cn("inline-block whitespace-nowrap", isAccent && accentClassName)}>
                  {pieces.map((p, pi) => {
                    const d = delay + i++ * step;
                    return (
                      <span
                        key={pi}
                        className="-mr-[0.12em] -mb-[0.14em] inline-block overflow-hidden pr-[0.12em] pb-[0.14em] align-top"
                      >
                        <span
                          className="inline-block origin-bottom-left transition-[translate,rotate] duration-[1200ms] ease-expo will-change-transform"
                          style={{
                            transitionDelay: `${d}s`,
                            translate: on ? "0 0" : "0 112%",
                            rotate: on ? "0deg" : "7deg",
                          }}
                        >
                          {p}
                        </span>
                      </span>
                    );
                  })}
                </span>
                {wi < arr.length - 1 ? " " : null}
              </Fragment>
            );
          })}
        </span>
      ))}
    </Tag>
  );
}

/* ------------------------------------------------------------------ */
/* ImageReveal — cortina que abre + zoom que assenta                   */
/* ------------------------------------------------------------------ */
export function ImageReveal({
  src,
  alt,
  className,
  imgClassName,
  from = "bottom",
  delay = 0,
  parallax = 0,
  loading = "lazy",
  children,
}: {
  src: string;
  alt: string;
  className?: string;
  imgClassName?: string;
  from?: "bottom" | "left" | "right" | "top";
  delay?: number;
  /** Deslocamento vertical da foto dentro da moldura (0–0.3) */
  parallax?: number;
  loading?: "lazy" | "eager";
  children?: ReactNode;
}) {
  const ref = useRef<HTMLDivElement>(null);
  const imgRef = useRef<HTMLImageElement>(null);
  const seen = useInView(ref);
  const reduce = useReducedMotion();
  const on = seen;
  const hidden = {
    bottom: "inset(100% 0 0 0)",
    top: "inset(0 0 100% 0)",
    left: "inset(0 100% 0 0)",
    right: "inset(0 0 0 100%)",
  }[from];

  useEffect(() => {
    if (!parallax || reduce) return;
    return onScrollFrame(() => {
      const el = ref.current;
      const img = imgRef.current;
      if (!el || !img) return;
      const r = el.getBoundingClientRect();
      const vh = window.innerHeight;
      const p = clamp((vh - r.top) / (vh + r.height)) - 0.5;
      img.style.translate = `0 ${(-p * parallax * 100).toFixed(2)}%`;
    });
  }, [parallax, reduce]);

  return (
    <div
      ref={ref}
      className={cn("relative overflow-hidden transition-[clip-path] duration-[1400ms] ease-quart", className)}
      style={{ clipPath: on ? "inset(0 0 0 0)" : hidden, transitionDelay: `${delay}s` }}
    >
      <img
        ref={imgRef}
        src={src}
        alt={alt}
        loading={loading}
        decoding="async"
        className={cn(
          "w-full object-cover transition-[scale] duration-[1800ms] ease-expo",
          parallax ? "absolute inset-x-0 -top-[15%] h-[130%] max-w-none" : "h-full",
          imgClassName,
        )}
        style={{ scale: on ? undefined : "1.25", transitionDelay: on ? undefined : `${delay}s` }}
      />
      {children}
    </div>
  );
}

/* ------------------------------------------------------------------ */
/* ScrollWords — as palavras acendem conforme o texto passa pela tela */
/* ------------------------------------------------------------------ */
export function ScrollWords({
  text,
  as: Tag = "p",
  className,
  accent = [],
}: {
  text: string;
  as?: ElementType;
  className?: string;
  accent?: string[];
}) {
  const ref = useRef<HTMLElement>(null);
  const words = text.split(" ");
  const accents = accent.map(norm);

  useEffect(() => {
    return onScrollFrame(() => {
      const el = ref.current;
      if (!el) return;
      const r = el.getBoundingClientRect();
      const vh = window.innerHeight;
      // acende entre 85% e 35% da altura da tela
      const p = clamp((vh * 0.85 - r.top) / (vh * 0.5 + r.height * 0.6));
      const spans = el.querySelectorAll<HTMLElement>("[data-w]");
      const n = spans.length;
      spans.forEach((s, i) => {
        const local = clamp(p * n - i);
        s.style.opacity = String(0.16 + local * 0.84);
      });
    });
  }, []);

  return (
    <Tag ref={ref} className={className}>
      {words.map((w, i) => (
        <Fragment key={i}>
          <span
            data-w
            className={cn("transition-opacity duration-200", accents.includes(norm(w)) && "text-brand")}
            style={{ opacity: 0.16 }}
          >
            {w}
          </span>
          {i < words.length - 1 ? " " : null}
        </Fragment>
      ))}
    </Tag>
  );
}
