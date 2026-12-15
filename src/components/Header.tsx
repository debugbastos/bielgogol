import { useEffect, useRef, useState } from "react";
import { navLeft, navRight } from "../data/site";
import { useActiveSection } from "../hooks/useActiveSection";
import { cn } from "../lib/cn";
import { Logo } from "./Logo";
import { Button } from "./Button";
import { MobileMenu } from "./MobileMenu";
import { useAppReady } from "../motion/ready";

const all = [...navLeft, ...navRight];

function NavLink({ href, label, active, i, ready }: { href: string; label: string; active: boolean; i: number; ready: boolean }) {
  return (
    <a
      href={href}
      aria-current={active ? "true" : undefined}
      className="group/nav relative overflow-hidden py-2 text-[0.88rem] font-medium text-(--hmuted) transition-[color,translate,opacity] duration-700 ease-expo hover:text-(--hfg) aria-[current]:text-(--hfg)"
      style={{ transitionDelay: ready ? `${0.35 + i * 0.05}s, ${0.35 + i * 0.05}s, ${0.35 + i * 0.05}s` : "0s", translate: ready ? "0 0" : "0 -14px", opacity: ready ? 1 : 0 }}
    >
      {/* texto que rola para cima no hover */}
      <span className="relative block overflow-hidden">
        <span className="block transition-transform duration-500 ease-expo group-hover/nav:-translate-y-full">{label}</span>
        <span aria-hidden="true" className="absolute inset-0 translate-y-full text-brand transition-transform duration-500 ease-expo group-hover/nav:translate-y-0 [html[data-htheme=red]_&]:text-white">
          {label}
        </span>
      </span>
      <span
        aria-hidden="true"
        className={cn(
          "absolute inset-x-0 bottom-0 h-[2px] bg-brand transition-transform duration-500 ease-expo [html[data-htheme=red]_&]:bg-white",
          active ? "origin-left scale-x-100" : "origin-right scale-x-0",
        )}
      />
    </a>
  );
}

export function Header() {
  const active = useActiveSection(all.map((n) => n.href.slice(1)));
  const [open, setOpen] = useState(false);
  const ready = useAppReady();
  const burger = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    document.documentElement.dataset.menu = open ? "open" : "closed";
  }, [open]);

  return (
    <>
      <header
        className={cn(
          "nf-header fixed inset-x-0 top-0 z-50 h-(--header-h) text-(--hfg)",
          "transition-[translate,background-color,box-shadow] duration-500 ease-expo",
          "[html[data-hidden=true]_&]:-translate-y-[calc(100%+48px)]",
          "[html[data-scrolled=true]:not([data-menu=open])_&]:bg-(--hbg) [html[data-scrolled=true]:not([data-menu=open])_&]:shadow-[0_1px_0_var(--hline)] [html[data-scrolled=true]_&]:backdrop-blur-xl",
        )}
      >
        <div className="container-nf grid h-full grid-cols-[minmax(0,1fr)_auto_minmax(0,1fr)] items-center gap-6">
          <nav aria-label="Menu principal (esquerda)" className="hidden items-center gap-[clamp(18px,2.4vw,34px)] justify-self-start xl:flex">
            {navLeft.map((n, i) => (
              <NavLink key={n.href} {...n} i={i} ready={ready} active={active === n.href.slice(1)} />
            ))}
          </nav>

          <a
            href="#inicio"
            aria-label="NEXT FIT — voltar ao início"
            className="group col-start-2 justify-self-center transition-[scale,opacity,translate] duration-1000 ease-expo"
            style={{ opacity: ready ? 1 : 0, translate: ready ? "0 0" : "0 -20px", transitionDelay: ready ? "0.2s" : "0s" }}
          >
            <Logo />
          </a>

          <div className="col-start-3 flex items-center gap-[clamp(18px,2.4vw,34px)] justify-self-end">
            <nav aria-label="Menu principal (direita)" className="hidden items-center gap-[clamp(18px,2.4vw,34px)] xl:flex">
              {navRight.map((n, i) => (
                <NavLink key={n.href} {...n} i={i + 3} ready={ready} active={active === n.href.slice(1)} />
              ))}
            </nav>
            <span
              className="hidden transition-[opacity,translate] duration-1000 ease-expo lg:inline-flex"
              style={{ opacity: ready ? 1 : 0, translate: ready ? "0 0" : "0 -14px", transitionDelay: ready ? "0.6s" : "0s" }}
            >
              <Button href="#matricula" arrow className="bg-(--cta-bg) [html[data-menu=open]_&]:invisible">
                Matricule-se
              </Button>
            </span>
            <button
              ref={burger}
              type="button"
              onClick={() => setOpen((o) => !o)}
              aria-expanded={open}
              aria-controls="mobile-menu"
              aria-label={open ? "Fechar menu" : "Abrir menu"}
              className="group/b relative z-[60] grid size-12 place-items-center rounded-full border border-(--hline) transition-colors duration-300 hover:border-brand hover:bg-brand hover:text-white xl:hidden"
            >
              <span aria-hidden="true" className="relative block h-3 w-5">
                <span className={cn("absolute left-0 h-[2px] w-full bg-current transition-[top,rotate] duration-500 ease-expo", open ? "top-[5px] rotate-45" : "top-0")} />
                <span className={cn("absolute left-0 h-[2px] bg-current transition-[top,rotate,width] duration-500 ease-expo", open ? "top-[5px] w-full -rotate-45" : "top-[10px] w-3/5 group-hover/b:w-full")} />
              </span>
            </button>
          </div>
        </div>
      </header>
      <MobileMenu open={open} onClose={() => setOpen(false)} origin={burger} active={active} />
    </>
  );
}
