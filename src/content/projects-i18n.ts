import { projects, type Project } from "@/content/projects";
import { projectsEn } from "@/content/projects-en";
import type { Lang } from "@/lib/i18n";

/** Projetos com texto no idioma pedido. Sem tradução para um slug, mantém o português. */
export function localizedProjects(lang: Lang): Project[] {
  return lang === "pt" ? projects : projects.map((p) => ({ ...p, ...projectsEn[p.slug] }));
}
