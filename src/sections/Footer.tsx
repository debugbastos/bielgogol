import { LuArrowUp } from "react-icons/lu";
import { Logo } from "../components/Logo";
import { SocialIcons } from "../components/ui/social-icon";
import { brand, contact, navLeft, navRight } from "../data/site";
import { externalProps, instagramLink, telLink, whatsappLink } from "../lib/links";
import { Magnetic } from "../motion/Magnetic";
import { Reveal, SplitText } from "../motion/Reveal";

const tbd = (t: string) => <span className="text-white/40">{t} a definir</span>;
const link = "relative inline-block text-white/75 transition-colors hover:text-white after:absolute after:inset-x-0 after:-bottom-0.5 after:h-px after:origin-right after:scale-x-0 after:bg-brand after:transition-transform after:duration-500 after:ease-expo hover:after:origin-left hover:after:scale-x-100";

export function Footer() {
  const year = new Date().getFullYear();
  const wa = whatsappLink();
  const ig = instagramLink();
  const tel = telLink();

  return (
    <footer data-theme="black" className="relative overflow-clip border-t border-white/10 bg-ink pt-[clamp(70px,9vw,120px)] text-bone">
      <div className="container-nf grid gap-12 md:grid-cols-2 lg:grid-cols-[1.4fr_1fr_1fr_1.2fr]">
        <Reveal className="grid content-start gap-6">
          <a href="#inicio" aria-label="NEXT FIT — voltar ao topo" className="group justify-self-start">
            <Logo size={32} />
          </a>
          <p className="max-w-[38ch] text-sm leading-relaxed text-white/60">{brand.description}</p>
          <SocialIcons className="[--fg:#f7f6f2] [--line:rgba(255,255,255,.14)]" />
        </Reveal>

        <Reveal as="nav" delay={0.08} aria-label="Navegação do rodapé" className="grid content-start gap-4">
          <h2 className="text-xs font-bold tracking-[0.3em] text-gold uppercase">Navegação</h2>
          <ul className="grid gap-2.5 text-sm">
            {[...navLeft, ...navRight, { label: "Matrícula", href: "#matricula" }].map((l) => (
              <li key={l.href}>
                <a href={l.href} className={link}>{l.label}</a>
              </li>
            ))}
          </ul>
        </Reveal>

        <Reveal delay={0.16} className="grid content-start gap-4">
          <h2 className="text-xs font-bold tracking-[0.3em] text-gold uppercase">Contato</h2>
          <ul className="grid gap-2.5 text-sm">
            <li>{contact.phone ? tel ? <a className={link} href={tel}>{contact.phone}</a> : contact.phone : tbd("Telefone")}</li>
            <li>{wa ? <a className={link} href={wa} {...externalProps}>WhatsApp</a> : tbd("WhatsApp")}</li>
            <li>{ig ? <a className={link} href={ig} {...externalProps}>@{contact.instagram.replace(/^@/, "")}</a> : tbd("Instagram")}</li>
            <li>{contact.email ? <a className={link} href={`mailto:${contact.email}`}>{contact.email}</a> : tbd("E-mail")}</li>
          </ul>
        </Reveal>

        <Reveal delay={0.24} className="grid content-start gap-4">
          <h2 className="text-xs font-bold tracking-[0.3em] text-gold uppercase">Endereço e horário</h2>
          <ul className="grid gap-2.5 text-sm text-white/75">
            <li>{contact.address || tbd("Endereço")}</li>
            {contact.hours.length ? contact.hours.map((h) => <li key={h.days}>{h.days}: {h.hours}</li>) : <li>{tbd("Horários")}</li>}
          </ul>
        </Reveal>
      </div>

      <div className="container-nf relative mt-16">
        <SplitText as="p" text="NEXT FIT" mode="chars" stagger={0.05} className="display pointer-events-none text-center text-[clamp(3.4rem,16vw,17rem)] leading-[0.8] whitespace-nowrap text-white/[0.06] select-none" />
        <div className="absolute right-[clamp(20px,4.4vw,64px)] -top-6 md:top-auto md:bottom-[45%]">
          <Magnetic strength={0.4}>
            <a href="#inicio" aria-label="Voltar ao topo" className="group relative grid size-16 place-items-center overflow-hidden rounded-full bg-brand text-xl text-white">
              <LuArrowUp className="transition-transform duration-500 ease-expo group-hover:-translate-y-[260%]" />
              <LuArrowUp className="absolute translate-y-[260%] transition-transform duration-500 ease-expo group-hover:translate-y-0" />
            </a>
          </Magnetic>
        </div>
      </div>

      <div className="container-nf flex flex-wrap justify-between gap-3 border-t border-white/10 py-6 text-xs text-white/45">
        <p>© {year} NEXT FIT. Todos os direitos reservados.</p>
        <p>Imagens ilustrativas. Conteúdos marcados como provisórios serão substituídos.</p>
      </div>
    </footer>
  );
}
