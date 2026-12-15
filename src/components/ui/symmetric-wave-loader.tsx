import type { CSSProperties } from "react";
import { cn } from "../../lib/cn";

export interface SymmetricWaveLoaderProps {
  /** Quantidade de barras (ímpar deixa uma barra central exata). Padrão: 9 */
  bars?: number;
  /** Tamanho do indicador. Padrão: "md" */
  size?: "sm" | "md" | "lg";
  /** Duração de um ciclo, em segundos. Padrão: 1.2 */
  speed?: number;
  /** Texto lido por leitores de tela. Padrão: "Carregando" */
  label?: string;
  /** Mostra o texto ao lado das barras (senão fica só para leitores de tela). */
  showLabel?: boolean;
  /** Destaca a barra central em amarelo. Padrão: true */
  accentCenter?: boolean;
  className?: string;
  style?: CSSProperties;
}

const dims = {
  sm: { h: "h-4", w: "w-[3px]", gap: "gap-[3px]" },
  md: { h: "h-9", w: "w-[5px]", gap: "gap-[5px]" },
  lg: { h: "h-16", w: "w-2", gap: "gap-2" },
};

/**
 * Symmetric Wave — spinner de barras pulsando em onda simétrica a partir do centro.
 * Só React + Tailwind (keyframe `nf-wave` em src/index.css). Cor = currentColor.
 * Acessível: role="status" e rótulo para leitores de tela; com "menos movimento"
 * as barras ficam paradas desenhando a onda.
 */
export function SymmetricWaveLoader({
  bars = 9,
  size = "md",
  speed = 1.2,
  label = "Carregando",
  showLabel = false,
  accentCenter = true,
  className,
  style,
}: SymmetricWaveLoaderProps) {
  const count = Math.max(3, Math.min(21, Math.round(bars)));
  const mid = (count - 1) / 2;
  const maxDist = Math.max(1, mid);
  const step = speed / (maxDist * 2.6);
  const d = dims[size];

  return (
    <span
      role="status"
      aria-live="polite"
      className={cn("inline-flex items-center gap-3 text-brand", className)}
      style={{ "--wave-speed": `${speed}s`, ...style } as CSSProperties}
    >
      <span aria-hidden="true" className={cn("inline-flex items-center", d.h, d.gap)}>
        {Array.from({ length: count }, (_, i) => {
          const dist = Math.abs(i - mid);
          const center = accentCenter && dist < 0.75;
          const rest = 1 - (dist / maxDist) * 0.55;
          return (
            <span
              key={i}
              className={cn(
                "h-full origin-center animate-wave rounded-full motion-reduce:animate-none",
                d.w,
                center ? "bg-gold" : "bg-current",
              )}
              style={{ animationDelay: `${(dist * step - speed).toFixed(3)}s`, scale: `1 ${rest.toFixed(2)}` }}
            />
          );
        })}
      </span>
      <span className={showLabel ? "text-xs font-bold tracking-[0.2em] uppercase" : "sr-only"}>{label}</span>
    </span>
  );
}

export default SymmetricWaveLoader;
