import { useSyncExternalStore } from "react";
import { getMotionMode, subscribeMotion } from "./motionMode";

/** true no modo "soft": desliga só o movimento pesado (parallax, ímã, inclinação). */
export const useReducedMotion = () =>
  useSyncExternalStore(subscribeMotion, () => getMotionMode() === "soft", () => false);

/** Media query genérica e reativa. */
export function useMedia(query: string) {
  return useSyncExternalStore(
    (cb) => {
      const m = window.matchMedia(query);
      m.addEventListener("change", cb);
      return () => m.removeEventListener("change", cb);
    },
    () => window.matchMedia(query).matches,
    () => false,
  );
}
