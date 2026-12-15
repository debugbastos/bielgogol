import { useEffect, useRef, useState, type FormEvent, type ReactNode, type RefObject } from "react";
import { LuMapPin, LuPhone, LuClock, LuMessageCircle, LuAtSign, LuCircleCheck, LuCircleAlert } from "react-icons/lu";
import { SectionHead } from "../components/SectionHead";
import { Button } from "../components/Button";
import { SymmetricWaveLoader } from "../components/ui/symmetric-wave-loader";
import { contact, goals } from "../data/site";
import { cn } from "../lib/cn";
import { externalProps, hasAddress, hasWhatsapp, instagramLink, mapsEmbed, mapsLink, telLink, whatsappLink } from "../lib/links";
import { Reveal } from "../motion/Reveal";

const TBD = <span className="rounded-md bg-gold/25 px-2 py-0.5 text-[0.8rem] font-semibold">A definir</span>;

function InfoRow({ icon: Icon, title, children, i }: { icon: typeof LuMapPin; title: string; children: ReactNode; i: number }) {
  return (
    <Reveal as="li" delay={i * 0.07} y={24} className="group flex gap-4 border-b border-line py-5 first:pt-0">
      <span className="grid size-12 shrink-0 place-items-center rounded-xl bg-brand/10 text-xl text-brand transition-[background-color,color,rotate] duration-500 ease-back group-hover:-rotate-6 group-hover:bg-brand group-hover:text-white">
        <Icon aria-hidden="true" />
      </span>
      <div className="grid gap-1">
        <strong className="text-[0.95rem]">{title}</strong>
        <div className="text-muted [&_a]:font-semibold [&_a]:text-fg [&_a]:underline [&_a]:decoration-brand [&_a]:decoration-2 [&_a]:underline-offset-4 [&_a:hover]:text-brand">{children}</div>
      </div>
    </Reveal>
  );
}

export function Contact() {
  const maps = mapsLink();
  const embed = mapsEmbed();
  const wa = whatsappLink();
  const ig = instagramLink();
  const tel = telLink();

  return (
    <section id="contato" data-theme="white" aria-labelledby="contact-title" className="relative py-[clamp(90px,13vw,170px)] text-fg">
      <div className="container-nf">
        <SectionHead
          id="contact-title"
          eyebrow="Localização e contato"
          title="Venha treinar com a gente"
          accent={["treinar"]}
          lead="Encontre a NEXT FIT, fale com a equipe ou envie sua mensagem. Os dados abaixo são editáveis em src/data/site.ts."
        />

        <div className="grid gap-12 lg:grid-cols-[1fr_1.05fr] lg:gap-16">
          <div>
            <ul>
              <InfoRow i={0} icon={LuMapPin} title="Endereço">{contact.address || TBD}</InfoRow>
              <InfoRow i={1} icon={LuPhone} title="Telefone">
                {contact.phone ? tel ? <a href={tel}>{contact.phone}</a> : contact.phone : TBD}
              </InfoRow>
              <InfoRow i={2} icon={LuMessageCircle} title="WhatsApp">{wa ? <a href={wa} {...externalProps}>Chamar no WhatsApp</a> : TBD}</InfoRow>
              <InfoRow i={3} icon={LuAtSign} title="Instagram">
                {ig ? <a href={ig} {...externalProps}>@{contact.instagram.replace(/^@/, "")}</a> : TBD}
              </InfoRow>
              <InfoRow i={4} icon={LuClock} title="Horário de funcionamento">
                {contact.hours.length ? (
                  <ul className="grid gap-1">
                    {contact.hours.map((h) => (
                      <li key={h.days} className="flex justify-between gap-6">
                        <span>{h.days}</span>
                        <span className="font-semibold text-fg">{h.hours}</span>
                      </li>
                    ))}
                  </ul>
                ) : (
                  TBD
                )}
              </InfoRow>
            </ul>

            <Reveal delay={0.1} y={40} className="mt-8">
              <div className="aspect-[16/10] overflow-hidden rounded-[22px] border border-line bg-[#e9e7e2]">
                {embed ? (
                  <iframe title="Mapa com a localização da NEXT FIT" src={embed} loading="lazy" referrerPolicy="no-referrer-when-downgrade" allowFullScreen className="size-full border-0 grayscale-[.3]" />
                ) : (
                  <div className="relative grid size-full place-items-center p-8 text-center text-ink/70">
                    <div aria-hidden="true" className="absolute inset-0 bg-[linear-gradient(rgba(10,10,11,.06)_1px,transparent_1px),linear-gradient(90deg,rgba(10,10,11,.06)_1px,transparent_1px)] bg-[size:32px_32px]" />
                    <div className="relative grid justify-items-center gap-4">
                      <span className="relative grid size-14 place-items-center rounded-full bg-brand text-2xl text-white">
                        <span aria-hidden="true" className="absolute inset-0 animate-pulse-ring rounded-full bg-brand" />
                        <LuMapPin aria-hidden="true" className="relative" />
                      </span>
                      <p className="max-w-[34ch] text-sm">
                        O mapa interativo aparece aqui assim que o endereço for definido em <code className="font-semibold">src/data/site.ts</code>.
                      </p>
                    </div>
                  </div>
                )}
              </div>
              <div className="mt-5 flex flex-wrap items-center gap-3">
                {maps ? (
                  <Button variant="dark" arrow href={maps} {...externalProps}>
                    Abrir no Google Maps
                  </Button>
                ) : (
                  <Button variant="dark" disabled title="Defina o endereço em src/data/site.ts" magnetic={false}>
                    Abrir no Google Maps
                  </Button>
                )}
                {!hasAddress() && <p className="text-xs text-muted">Ativo quando o endereço for configurado.</p>}
              </div>
            </Reveal>
          </div>

          <Reveal delay={0.15} y={50}>
            <ContactForm />
          </Reveal>
        </div>
      </div>
    </section>
  );
}

type Field = "name" | "phone" | "goal";
type Errors = Partial<Record<Field, string>>;

const input =
  "peer w-full rounded-xl border border-line bg-transparent px-4 pt-6 pb-2.5 text-[1rem] text-fg outline-none transition-[border-color,box-shadow] duration-300 placeholder:text-transparent focus:border-brand focus:shadow-[0_0_0_4px_rgba(225,29,42,.15)] aria-[invalid=true]:border-brand";
const label =
  "pointer-events-none absolute top-4 left-4 origin-left text-[0.95rem] text-muted transition-[translate,scale,color] duration-300 ease-expo peer-focus:-translate-y-2.5 peer-focus:scale-[.78] peer-focus:text-brand peer-[:not(:placeholder-shown)]:-translate-y-2.5 peer-[:not(:placeholder-shown)]:scale-[.78]";

/** Balança o campo a cada tentativa de envio com erro (sem remontar o input). */
function useShake(ref: RefObject<HTMLElement | null>, error: string | undefined, attempt: number) {
  useEffect(() => {
    if (!error || !ref.current) return;
    ref.current.animate(
      [{ translate: "0" }, { translate: "-8px" }, { translate: "7px" }, { translate: "-5px" }, { translate: "3px" }, { translate: "0" }],
      { duration: 450, easing: "ease-in-out" },
    );
  }, [ref, error, attempt]);
}

function FloatField({ id, name, label: text, error, attempt = 0, children }: { id: string; name: Field | "message"; label: string; error?: string; attempt?: number; children: ReactNode }) {
  const ref = useRef<HTMLDivElement>(null);
  useShake(ref, error ? `${name}:${error}` : undefined, attempt);
  return (
    <div ref={ref} className="grid gap-1.5">
      <div className="relative">
        {children}
        <label htmlFor={id} className={label}>
          {text}
        </label>
      </div>
      {error && (
        <p id={`${id}-err`} role="alert" className="flex animate-fade-up items-center gap-1.5 text-sm font-semibold text-brand">
          <LuCircleAlert aria-hidden="true" /> {error}
        </p>
      )}
    </div>
  );
}

function ContactForm() {
  const form = useRef<HTMLFormElement>(null);
  const [errors, setErrors] = useState<Errors>({});
  const [goal, setGoal] = useState("");
  const [status, setStatus] = useState<"idle" | "sending" | "sent" | "pending-config">("idle");
  const [attempt, setAttempt] = useState(0);
  const goalRef = useRef<HTMLFieldSetElement>(null);
  useShake(goalRef, errors.goal, attempt);

  const onSubmit = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const f = form.current!;
    const fd = new FormData(f);
    const name = String(fd.get("name") ?? "").trim();
    const phoneRaw = String(fd.get("phone") ?? "");
    const phone = phoneRaw.replace(/\D/g, "");
    const message = String(fd.get("message") ?? "").trim();

    const next: Errors = {};
    if (name.length < 2) next.name = "Informe seu nome.";
    if (phone.length < 10 || phone.length > 13) next.phone = "Informe um telefone com DDD.";
    if (!goal) next.goal = "Escolha seu objetivo.";
    setErrors(next);
    setAttempt((a) => a + 1);
    if (Object.keys(next).length) {
      setStatus("idle");
      const first = Object.keys(next)[0];
      const el = first === "goal" ? f.querySelector<HTMLInputElement>('input[name="goal"]') : (f.elements.namedItem(first) as HTMLElement | null);
      el?.focus();
      return;
    }

    setStatus("sending");
    window.setTimeout(() => {
      if (hasWhatsapp()) {
        const text = `Olá! Meu nome é ${name}. Objetivo: ${goal}. Telefone: ${phoneRaw}.${message ? ` ${message}` : ""}`;
        const link = whatsappLink(text);
        if (link) window.open(link, "_blank", "noopener,noreferrer");
        setStatus("sent");
        f.reset();
        setGoal("");
      } else {
        setStatus("pending-config");
      }
    }, 700);
  };

  return (
    <form
      ref={form}
      onSubmit={onSubmit}
      noValidate
      aria-labelledby="cform-title"
      className="relative grid gap-5 overflow-hidden rounded-[28px] bg-ink p-[clamp(24px,4vw,48px)] text-bone shadow-[0_40px_100px_-40px_rgba(0,0,0,.6)] [--fg:#f7f6f2] [--fg-muted:rgba(247,246,242,.6)] [--line:rgba(255,255,255,.14)]"
    >
      <div aria-hidden="true" className="pointer-events-none absolute -top-24 -right-24 size-64 rounded-full bg-brand/35 blur-[90px]" />
      <div className="relative grid gap-2">
        <h3 id="cform-title" className="display text-[clamp(2.2rem,4vw,3.2rem)]">
          Fale com a <span className="text-brand">NEXT FIT</span>
        </h3>
        <p className="text-sm text-muted">Preencha e a equipe retorna pelo WhatsApp.</p>
      </div>

      <FloatField id="cf-name" name="name" label="Nome" error={errors.name} attempt={attempt}>
        <input id="cf-name" name="name" type="text" autoComplete="name" placeholder="Nome" className={input} aria-invalid={!!errors.name} aria-describedby={errors.name ? "cf-name-err" : undefined} />
      </FloatField>
      <FloatField id="cf-phone" name="phone" label="Telefone / WhatsApp" error={errors.phone} attempt={attempt}>
        <input id="cf-phone" name="phone" type="tel" inputMode="tel" autoComplete="tel" placeholder="(00) 00000-0000" className={input} aria-invalid={!!errors.phone} aria-describedby={errors.phone ? "cf-phone-err" : undefined} />
      </FloatField>

      <fieldset ref={goalRef} className="grid gap-3">
        <legend className="mb-3 text-[0.95rem] text-muted">Seu objetivo</legend>
        <div className="flex flex-wrap gap-2" role="radiogroup" aria-label="Seu objetivo" aria-describedby={errors.goal ? "cf-goal-err" : undefined}>
          {goals.map((g) => (
            <label key={g} className="cursor-pointer">
              <input type="radio" name="goal" value={g} checked={goal === g} onChange={() => setGoal(g)} className="peer sr-only" />
              <span className="inline-flex items-center rounded-full border border-line px-4 py-2 text-[0.82rem] font-semibold text-muted transition-[background-color,border-color,color,scale] duration-300 ease-back peer-checked:scale-[1.04] peer-checked:border-brand peer-checked:bg-brand peer-checked:text-white peer-focus-visible:outline-2 peer-focus-visible:outline-offset-2 peer-focus-visible:outline-gold hover:border-white/40 hover:text-fg">
                {g}
              </span>
            </label>
          ))}
        </div>
        {errors.goal && (
          <p id="cf-goal-err" role="alert" className="flex animate-fade-up items-center gap-1.5 text-sm font-semibold text-brand">
            <LuCircleAlert aria-hidden="true" /> {errors.goal}
          </p>
        )}
      </fieldset>

      <FloatField id="cf-msg" name="message" label="Mensagem (opcional)">
        <textarea id="cf-msg" name="message" rows={3} placeholder="Mensagem" className={cn(input, "resize-y")} />
      </FloatField>

      <div className="flex flex-wrap items-center gap-4">
        <Button type="submit" size="lg" arrow disabled={status === "sending"}>
          {status === "sending" ? "Enviando" : "Enviar mensagem"}
        </Button>
        {status === "sending" && <SymmetricWaveLoader size="sm" bars={7} label="Preparando envio" />}
      </div>

      <div aria-live="polite" className="min-h-6">
        {status === "sent" && (
          <p className="flex animate-fade-up items-start gap-2 text-sm text-emerald-300">
            <LuCircleCheck aria-hidden="true" className="mt-0.5 shrink-0 animate-pop" /> Abrimos o WhatsApp com a sua mensagem. Basta enviar!
          </p>
        )}
        {status === "pending-config" && (
          <p data-status="pending" className="flex animate-fade-up items-start gap-2 rounded-xl bg-gold/15 p-3 text-sm text-gold">
            <LuCircleAlert aria-hidden="true" className="mt-0.5 shrink-0 animate-pop" />
            <span>
              Dados validados. O envio ainda não está ativo: defina o WhatsApp da academia em <code className="font-semibold">src/data/site.ts</code>.
            </span>
          </p>
        )}
      </div>
    </form>
  );
}
