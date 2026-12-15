import { cn } from "../lib/cn";

export function LogoMark({ size = 30, className }: { size?: number; className?: string }) {
  return (
    <svg width={size * 1.5} height={size} viewBox="0 0 48 32" fill="none" aria-hidden="true" focusable="false" className={className}>
      <path data-chev="1" d="M1 3h10l12 13L11 29H1l12-13z" className="fill-(--logo-mark,var(--color-brand)) transition-[translate] duration-500 ease-expo" />
      <path data-chev="2" d="M19 3h10l12 13-12 13H19l12-13z" className="fill-(--logo-mark,var(--color-brand)) transition-[translate] duration-500 ease-expo" />
      <circle cx="44.5" cy="4.5" r="2.5" className="fill-gold" />
    </svg>
  );
}

/** Logo NEXT FIT. As setas "correm" no hover (classe group no pai). */
export function Logo({ className, size = 28, sub = true }: { className?: string; size?: number; sub?: boolean }) {
  return (
    <span className={cn("inline-flex items-center gap-2.5", className)} aria-label="NEXT FIT Academia" role="img">
      <LogoMark
        size={size}
        className="[&_[data-chev='1']]:group-hover:translate-x-[3px] [&_[data-chev='2']]:group-hover:translate-x-[6px]"
      />
      <span className="grid leading-none" aria-hidden="true">
        <span className="display text-[1.7rem] tracking-[0.02em]">
          NEXT <em className="text-(--logo-accent,var(--color-brand))">FIT</em>
        </span>
        {sub && (
          <span className="mt-1 text-center text-[0.56rem] font-semibold tracking-[0.5em] uppercase opacity-70">Academia</span>
        )}
      </span>
    </span>
  );
}
