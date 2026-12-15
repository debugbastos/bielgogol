import { useEffect, useState, type RefObject } from "react";

/** Fica true quando o elemento entra na tela (uma vez, por padrão). */
export function useInView(
  ref: RefObject<Element | null>,
  { once = true, margin = "0px 0px -12% 0px", threshold = 0 }: { once?: boolean; margin?: string; threshold?: number } = {},
) {
  const [inView, setInView] = useState(false);
  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const io = new IntersectionObserver(
      ([e]) => {
        if (e.isIntersecting) {
          setInView(true);
          if (once) io.disconnect();
        } else if (!once) setInView(false);
      },
      { rootMargin: margin, threshold },
    );
    io.observe(el);
    return () => io.disconnect();
  }, [ref, once, margin, threshold]);
  return inView;
}
