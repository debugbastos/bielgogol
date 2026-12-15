import type { ReactNode } from "react";
import { SHOW_PLACEHOLDER_BADGES } from "../data/site";
import { cn } from "../lib/cn";
import { Reveal, SplitText } from "../motion/Reveal";

export function Badge({ children = "Provisório", className }: { children?: ReactNode; className?: string }) {
  if (!SHOW_PLACEHOLDER_BADGES) return null;
  return (
    <span
      title="Conteúdo provisório: edite em src/data/site.ts"
      className={cn("inline-flex items-center rounded-full bg-gold px-2.5 py-1 text-[0.6rem] font-extrabold tracking-[0.14em] text-ink uppercase", className)}
    >
      {children}
    </span>
  );
}

export function Eyebrow({ children, className }: { children: ReactNode; className?: string }) {
  return (
    <span className={cn("inline-flex items-center gap-3 text-[0.72rem] font-bold tracking-[0.28em] text-brand uppercase [.on-red_&]:text-white", className)}>
      <span aria-hidden="true" className="h-[3px] w-6 skew-x-[-20deg] bg-current" />
      {children}
    </span>
  );
}

export function SectionHead({
  eyebrow,
  title,
  accent,
  lead,
  badge,
  id,
  align = "left",
  aside,
}: {
  eyebrow: string;
  title: string;
  accent?: string[];
  lead?: string;
  badge?: boolean;
  id?: string;
  align?: "left" | "center";
  aside?: ReactNode;
}) {
  return (
    <div className={cn("mb-12 grid gap-8 md:mb-16 lg:grid-cols-[1fr_auto] lg:items-end", align === "center" && "justify-items-center text-center lg:grid-cols-1")}>
      <div className={cn("grid gap-5", align === "center" && "justify-items-center")}>
        <Reveal className="flex flex-wrap items-center gap-3" y={16}>
          <Eyebrow>{eyebrow}</Eyebrow>
          {badge && <Badge />}
        </Reveal>
        <SplitText id={id} text={title} accent={accent} className="display max-w-[16ch] text-[clamp(2.7rem,7vw,6.2rem)] [text-wrap:balance]" />
        {lead && (
          <Reveal as="p" delay={0.15} className="max-w-[58ch] text-[1.04rem] leading-relaxed text-muted">
            {lead}
          </Reveal>
        )}
      </div>
      {aside && <Reveal delay={0.2}>{aside}</Reveal>}
    </div>
  );
}
