/** Junta classes condicionais (sem dependências). */
export const cn = (...c: (string | false | null | undefined)[]) => c.filter(Boolean).join(" ");
