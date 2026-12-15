import { LuStar } from "react-icons/lu";
import { enrollment, marquee } from "../data/site";
import { Button } from "../components/Button";
import { Eyebrow } from "../components/SectionHead";
import { Marquee } from "../motion/Marquee";
import { ImageReveal, Reveal, SplitText } from "../motion/Reveal";
import { externalProps, whatsappLink } from "../lib/links";

/** Matrícula: letreiro que reage ao scroll + chamada final com foto da equipe. */
export function Enrollment() {
  const wa = whatsappLink();
  return (
    <section id="matricula" data-theme="black" aria-labelledby="enroll-title" className="relative overflow-clip pt-14 pb-[clamp(90px,13vw,170px)] text-white">
      <div className="-rotate-2 border-y border-white/12 bg-brand py-5">
        <Marquee speed={70}>
          {marquee.map((w) => (
            <span key={w} className="display flex items-center gap-8 px-8 text-[clamp(2.4rem,6vw,5rem)]">
              {w}
              <LuStar aria-hidden="true" className="text-[0.45em] fill-gold text-gold" />
            </span>
          ))}
        </Marquee>
      </div>
      <div className="-mt-3 rotate-1 border-y border-white/12 bg-ink py-3">
        <Marquee speed={45} reverse>
          {marquee.map((w) => (
            <span key={w} className="display text-outline flex items-center gap-8 px-8 text-[clamp(1.8rem,4vw,3.2rem)] [--stroke:rgba(255,255,255,.55)]">
              {w}
              <span aria-hidden="true" className="size-2 rounded-full bg-brand" />
            </span>
          ))}
        </Marquee>
      </div>

      <div className="container-nf mt-[clamp(80px,10vw,140px)]">
        <div className="relative grid overflow-hidden rounded-[32px] border border-white/10 bg-ink-2 lg:grid-cols-[1.1fr_1fr]">
          <div aria-hidden="true" className="pointer-events-none absolute -top-1/3 -left-1/4 size-[70%] rounded-full bg-brand/30 blur-[120px]" />
          <div className="relative grid content-center gap-7 p-[clamp(28px,5vw,72px)]">
            <Reveal y={16}>
              <Eyebrow>{enrollment.eyebrow}</Eyebrow>
            </Reveal>
            <SplitText id="enroll-title" text={enrollment.title} accent={["próximo", "nível"]} className="display text-[clamp(2.8rem,6vw,5.6rem)]" />
            <Reveal as="p" delay={0.15} className="max-w-[48ch] text-[1.05rem] leading-relaxed text-white/75">
              {enrollment.text}
            </Reveal>
            <Reveal delay={0.25} className="flex flex-wrap items-center gap-4">
              <span className="relative inline-flex">
                <span aria-hidden="true" className="absolute inset-0 animate-pulse-ring rounded-full bg-brand/60" />
                {wa ? (
                  <Button href={wa} {...externalProps} arrow size="lg">
                    Quero me matricular
                  </Button>
                ) : (
                  <Button href="#contato" arrow size="lg">
                    Quero me matricular
                  </Button>
                )}
              </span>
              <Button href="#contato" variant="outline" size="lg" className="text-white">
                Tirar dúvidas
              </Button>
            </Reveal>
            {!wa && <p className="text-xs text-white/45">Com o WhatsApp configurado em src/data/site.ts, o botão abre a conversa direto.</p>}
          </div>
          <ImageReveal
            src={enrollment.photo}
            alt="Equipe e alunos da NEXT FIT"
            from="right"
            parallax={0.14}
            className="min-h-[360px] lg:min-h-[620px]"
          >
            <div className="absolute inset-0 bg-[linear-gradient(90deg,#141416_0%,transparent_35%)] max-lg:bg-[linear-gradient(0deg,#141416_0%,transparent_40%)]" />
          </ImageReveal>
        </div>
      </div>
    </section>
  );
}
