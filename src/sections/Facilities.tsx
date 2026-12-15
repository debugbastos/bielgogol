import { useState } from "react";
import { LuMaximize2 } from "react-icons/lu";
import { facilities } from "../data/site";
import { SectionHead } from "../components/SectionHead";
import { Lightbox } from "../components/Lightbox";
import { InfiniteSlider } from "../components/ui/infinite-slider";
import { ImageReveal } from "../motion/Reveal";
import { useMedia } from "../motion/useReducedMotion";
import { cn } from "../lib/cn";

/**
 * Estrutura. Desktop com mouse: carrossel vertical infinito (arrastar, roda após clique,
 * setas, botões). Toque ou "menos movimento": grade com cortinas e zoom.
 * Qualquer imagem abre a galeria ampliada.
 */
export function Facilities() {
  const [open, setOpen] = useState<number | null>(null);
  const desk = useMedia("(min-width: 960px) and (hover: hover) and (pointer: fine)");

  return (
    <section id="estrutura" data-theme="white" aria-labelledby="fac-title" className="relative py-[clamp(90px,13vw,170px)] text-fg">
      <div className="container-nf">
        <SectionHead
          id="fac-title"
          eyebrow="Estrutura e ambiente"
          title="Espaço pensado para o seu treino"
          accent={["treino"]}
          badge
          lead="Conheça os ambientes da NEXT FIT. Clique em uma imagem para ampliar."
        />

        {desk ? (
          <InfiniteSlider items={facilities} onOpen={setOpen} />
        ) : (
          <ul className="grid grid-cols-2 gap-3 md:grid-cols-3 md:gap-4">
            {facilities.map((f, i) => (
              <li key={f.id} className={cn(i === 0 && "col-span-2 md:col-span-2 md:row-span-2")}>
                <button
                  type="button"
                  onClick={() => setOpen(i)}
                  data-cursor="Ver"
                  aria-label={`Ampliar: ${f.title}`}
                  className="group relative block size-full text-left"
                >
                  <ImageReveal
                    src={f.image}
                    alt={f.title}
                    delay={(i % 3) * 0.08}
                    className={cn("rounded-2xl", i === 0 ? "aspect-[4/3] md:aspect-auto md:h-full" : "aspect-[3/4]")}
                    imgClassName="group-hover:scale-110"
                  >
                    <div className="absolute inset-0 bg-[linear-gradient(0deg,rgba(10,10,11,.85),transparent_55%)]" />
                    <span className="absolute top-3 right-3 grid size-10 place-items-center rounded-full bg-ink/50 text-white backdrop-blur transition-[background-color,scale] duration-300 group-hover:scale-110 group-hover:bg-brand">
                      <LuMaximize2 aria-hidden="true" />
                    </span>
                    <span className="absolute inset-x-0 bottom-0 grid gap-1 p-4 text-white">
                      <small className="text-[0.62rem] font-bold tracking-[0.18em] text-gold uppercase">{f.category}</small>
                      <strong className="display text-[clamp(1.05rem,4vw,1.6rem)] [overflow-wrap:anywhere]">{f.title}</strong>
                    </span>
                  </ImageReveal>
                </button>
              </li>
            ))}
          </ul>
        )}
      </div>
      <Lightbox items={facilities} index={open} onClose={() => setOpen(null)} onIndex={setOpen} />
    </section>
  );
}
