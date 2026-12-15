import type { IconType } from "react-icons";
import { FaInstagram, FaWhatsapp, FaFacebookF, FaTiktok, FaYoutube } from "react-icons/fa6";
import { contact } from "../../data/site";
import { cn } from "../../lib/cn";
import { instagramLink, whatsappLink } from "../../lib/links";

/**
 * Botões de redes sociais (adaptado do "social-icon").
 * Viram link real quando a rede está configurada em src/data/site.ts;
 * senão ficam desativados com dica de configuração.
 */
type Network = { id: string; label: string; Icon: IconType; href: string | null };

export function getNetworks(): Network[] {
  return [
    { id: "instagram", label: "Instagram", Icon: FaInstagram, href: instagramLink() },
    { id: "whatsapp", label: "WhatsApp", Icon: FaWhatsapp, href: whatsappLink() },
    { id: "facebook", label: "Facebook", Icon: FaFacebookF, href: contact.facebook || null },
    { id: "tiktok", label: "TikTok", Icon: FaTiktok, href: contact.tiktok || null },
    { id: "youtube", label: "YouTube", Icon: FaYoutube, href: contact.youtube || null },
  ];
}

const btn =
  "group/s relative grid size-11 place-items-center overflow-hidden rounded-full border border-line text-[1.05rem] text-fg transition-[border-color,color,translate] duration-300 ease-expo";

export function SocialIcons({ className }: { className?: string }) {
  return (
    <ul className={cn("flex flex-wrap gap-2.5", className)} aria-label="Redes sociais da NEXT FIT">
      {getNetworks().map(({ id, label, Icon, href }) => (
        <li key={id}>
          {href ? (
            <a className={cn(btn, "hover:-translate-y-1 hover:border-brand hover:text-white")} href={href} target="_blank" rel="noopener noreferrer" aria-label={label}>
              <span aria-hidden="true" className="absolute inset-0 -z-0 scale-0 rounded-full bg-brand transition-transform duration-500 ease-expo group-hover/s:scale-100" />
              <Icon aria-hidden="true" className="relative" />
            </a>
          ) : (
            <button type="button" disabled className={cn(btn, "cursor-not-allowed opacity-45")} aria-label={`${label} (a configurar)`} title={`${label}: configure em src/data/site.ts`}>
              <Icon aria-hidden="true" />
            </button>
          )}
        </li>
      ))}
    </ul>
  );
}

export default SocialIcons;
