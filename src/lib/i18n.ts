// Idiomas do site: português na raiz (/), inglês sob /en. Sem imports, roda direto no node --test.
export const LANGS = ["pt", "en"] as const;
export type Lang = (typeof LANGS)[number];

export const isLang = (v: string): v is Lang => (LANGS as readonly string[]).includes(v);

export const LANG_TAG: Record<Lang, string> = { pt: "pt-BR", en: "en" };
export const OG_LOCALE: Record<Lang, string> = { pt: "pt_BR", en: "en_US" };

export const otherLang = (l: Lang): Lang => (l === "pt" ? "en" : "pt");
export const homePath = (l: Lang) => (l === "pt" ? "/" : "/en");
export const projectPath = (l: Lang, slug: string) => (l === "pt" ? `/projetos/${slug}` : `/en/projects/${slug}`);
