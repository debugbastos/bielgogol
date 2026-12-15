import { useEffect, useRef, useState, type RefObject } from "react";
import { navLeft, navRight } from "../data/site";
import { useDialog } from "../hooks/useDialog";
import { cn } from "../lib/cn";
import { Button } from "./Button";
import { SocialIcons } from "./ui/social-icon";

const items = [...navLeft, ...navRight];

/**
 * Menu em tela cheia (celular/tablet). Abre como um círculo que cresce a partir
 * do botão, links sobem em sequência; Esc fecha, foco fica preso dentro.
 */
export function MobileMenu({
  open,
  onClose,
  origin,
  active,
}: {
  open: boolean;
  onClose: () => void;
  origin: RefObject<HTMLButtonElement | null>;
  active: string;
}) {
  const ref = useRef<HTMLDivElement>(null);
  const [mounted, setMounted] = useState(false);
  const [shown, setShown] = useState(false);
  const [center, setCenter] = useState("calc(100% - 44px) 38px");
  useDialog(open, onClose, ref);

  useEffect(() => {
    if (open) {
      const r = origin.current?.getBoundingClientRect();
      if (r) setCenter(`${r.left + r.width / 2}px ${r.top + r.height / 2}px`);
      setMounted(true);
      const id = requestAnimationFrame(() => requestAnimationFrame(() => setShown(true)));
      return () => cancelAnimationFrame(id);
    }
    setShown(false);
    const t = window.setTimeout(() => setMounted(false), 750);
    return () => window.clearTimeout(t);
  }, [open, origin]);

  if (!mounted) return null;
  return (
    <div
      id="mobile-menu"
      ref={ref}
      role="dialog"
      aria-modal="true"
      aria-label="Menu"
      tabIndex={-1}
      className="fixed inset-0 z-40 flex flex-col justify-between overflow-y-auto bg-ink px-[clamp(20px,4.4vw,64px)] pt-[calc(var(--header-h)+28px)] pb-[calc(28px+env(safe-area-inset-bottom))] text-bone outline-none transition-[clip-path] duration-700 ease-quart"
      style={{ clipPath: `circle(${shown ? "150%" : "0%"} at ${center})` }}
    >
      <div aria-hidden="true" className="pointer-events-none absolute -top-40 -right-40 size-[520px] rounded-full bg-brand/25 blur-3xl" />
      <nav aria-label="Menu" className="relative">
        <ul className="grid">
          {items.map((n, i) => (
            <li key={n.href} className="overflow-hidden border-b border-white/10">
              <a
                href={n.href}
                onClick={onClose}
                aria-current={active === n.href.slice(1) ? "true" : undefined}
                className="group flex items-baseline gap-4 py-3 transition-[translate,opacity] duration-700 ease-expo"
                style={{
                  transitionDelay: shown ? `${0.18 + i * 0.06}s` : "0s",
                  translate: shown ? "0 0" : "0 105%",
                  opacity: shown ? 1 : 0,
                }}
              >
                <span className="w-7 text-xs font-bold tracking-widest text-gold">{String(i + 1).padStart(2, "0")}</span>
                <span
                  className={cn(
                    "display text-[clamp(2.4rem,11vw,4.4rem)] transition-[color,translate] duration-500 ease-expo group-hover:translate-x-3 group-hover:text-brand",
                    active === n.href.slice(1) && "text-brand",
                  )}
                >
                  {n.label}
                </span>
              </a>
            </li>
          ))}
        </ul>
      </nav>
      <div
        className="relative mt-10 grid gap-6 transition-[opacity,translate] duration-700 ease-expo"
        style={{ transitionDelay: shown ? "0.6s" : "0s", opacity: shown ? 1 : 0, translate: shown ? "0 0" : "0 20px" }}
      >
        <Button href="#matricula" onClick={onClose} arrow size="lg" magnetic={false} className="justify-self-start">
          Quero me matricular
        </Button>
        <SocialIcons className="[--fg:#f7f6f2] [--line:rgba(255,255,255,.14)]" />
      </div>
    </div>
  );
}
