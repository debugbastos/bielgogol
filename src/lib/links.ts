import { contact } from "../data/site";

export const hasWhatsapp = () => contact.whatsapp.replace(/\D/g, "").length >= 10;
export const hasAddress = () => contact.address.trim().length > 0;

export function whatsappLink(message?: string): string | null {
  if (!hasWhatsapp()) return null;
  const phone = contact.whatsapp.replace(/\D/g, "");
  const text = encodeURIComponent(message ?? contact.whatsappMessage);
  return `https://wa.me/${phone}?text=${text}`;
}

export function mapsLink(): string | null {
  if (!hasAddress()) return null;
  return `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(contact.address)}`;
}

export function mapsEmbed(): string | null {
  if (!hasAddress()) return null;
  return `https://www.google.com/maps?q=${encodeURIComponent(contact.address)}&output=embed`;
}

export const instagramLink = () =>
  contact.instagram ? `https://instagram.com/${contact.instagram.replace(/^@/, "")}` : null;

export const telLink = () => (contact.phoneRaw ? `tel:+${contact.phoneRaw.replace(/\D/g, "")}` : null);

export const externalProps = { target: "_blank", rel: "noopener noreferrer" } as const;
