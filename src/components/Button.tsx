import type { AnchorHTMLAttributes, ButtonHTMLAttributes, ReactNode } from "react";
import { LuArrowRight } from "react-icons/lu";
import { cn } from "../lib/cn";
import { Magnetic } from "../motion/Magnetic";

type Variant = "primary" | "dark" | "light" | "outline" | "ghost";
type Common = { variant?: Variant; arrow?: boolean; size?: "md" | "lg"; magnetic?: boolean; children: ReactNode; className?: string };
type AsLink = Common & AnchorHTMLAttributes<HTMLAnchorElement> & { href: string };
type AsButton = Common & ButtonHTMLAttributes<HTMLButtonElement> & { href?: undefined };

const styles: Record<Variant, string> = {
  primary: "bg-brand text-white shadow-[0_14px_40px_-12px_rgba(225,29,42,.75)] [--fill:var(--color-ink)]",
  dark: "bg-ink text-white [--fill:var(--color-brand)]",
  light: "bg-white text-ink [--fill:var(--color-brand)] hover-fine:text-white",
  outline: "border border-current text-fg [--fill:var(--color-brand)] hover-fine:border-brand hover-fine:text-white",
  ghost: "text-fg [--fill:transparent]",
};

/**
 * Botão com preenchimento que sobe por dentro no hover, seta que troca de lugar
 * e efeito magnético. Vira <a> quando recebe `href`.
 */
export function Button(props: AsLink | AsButton) {
  const { variant = "primary", arrow = false, size = "md", magnetic = true, children, className, ...rest } = props;
  const cls = cn(
    "group/btn relative isolate inline-flex items-center justify-center gap-3 overflow-hidden rounded-full font-bold tracking-[0.08em] uppercase",
    "transition-[color,box-shadow,border-color,opacity] duration-300 select-none",
    "disabled:cursor-not-allowed disabled:opacity-45 aria-disabled:cursor-not-allowed aria-disabled:opacity-45",
    size === "lg" ? "min-h-15 px-8 text-[0.86rem]" : "min-h-12 px-6 text-[0.78rem]",
    arrow && (size === "lg" ? "pr-3" : "pr-2"),
    styles[variant],
    className,
  );
  const inner = (
    <>
      <span
        aria-hidden="true"
        className="absolute inset-0 -z-10 translate-y-[101%] rounded-[inherit] bg-(--fill) transition-transform duration-500 ease-expo group-hover/btn:translate-y-0 group-disabled/btn:hidden"
      />
      <span className="relative">{children}</span>
      {arrow && (
        <span
          aria-hidden="true"
          className={cn(
            "relative grid place-items-center overflow-hidden rounded-full bg-white/20",
            size === "lg" ? "size-10" : "size-8",
          )}
        >
          <LuArrowRight className="transition-transform duration-500 ease-expo group-hover/btn:translate-x-[180%]" />
          <LuArrowRight className="absolute -translate-x-[180%] transition-transform duration-500 ease-expo group-hover/btn:translate-x-0" />
        </span>
      )}
    </>
  );
  const el =
    "href" in rest && rest.href !== undefined ? (
      <a className={cls} {...(rest as AnchorHTMLAttributes<HTMLAnchorElement>)}>
        {inner}
      </a>
    ) : (
      <button type="button" className={cls} {...(rest as ButtonHTMLAttributes<HTMLButtonElement>)}>
        {inner}
      </button>
    );
  return magnetic ? <Magnetic strength={0.25}>{el}</Magnetic> : el;
}
