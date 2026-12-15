import { useSyncExternalStore } from "react";
import { getMotionMode, osPrefersReduced, setMotionMode, subscribeMotion } from "./motionMode";

/**
 * Aparece só quando o sistema do visitante pede "menos movimento".
 * Deixa ligar as animações completas (ou voltar ao modo reduzido) sem mexer no sistema.
 */
export function MotionToggle() {
  const mode = useSyncExternalStore(subscribeMotion, getMotionMode, () => "full" as const);
  if (typeof window === "undefined" || !osPrefersReduced()) return null;
  const soft = mode === "soft";
  return (
    <button
      type="button"
      onClick={() => setMotionMode(soft ? "full" : "soft")}
      aria-pressed={!soft}
      className="fixed bottom-4 left-4 z-[95] inline-flex items-center gap-2 rounded-full border border-white/20 bg-ink-2/95 px-4 py-2.5 text-xs font-semibold text-white shadow-[0_10px_30px_-10px_rgba(0,0,0,0.6)] backdrop-blur transition-colors hover:border-brand hover:bg-brand"
    >
      <span aria-hidden="true" className="size-2 rounded-full bg-brand" />
      {soft ? "Seu sistema reduz movimento · Ativar animações completas" : "Animações completas · Reduzir movimento"}
    </button>
  );
}
