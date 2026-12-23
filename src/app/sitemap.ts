import { MetadataRoute } from 'next';
import { SITE } from '@/content/site';
import { projects } from '@/content/projects';
import { LANGS, homePath, projectPath } from '@/lib/i18n';

// data estável: atualize ao publicar mudanças relevantes (new Date() mudaria a cada build)
const LAST_MODIFIED = new Date('2026-12-22');

const abs = (path: string) => (path === '/' ? SITE.url : `${SITE.url}${path}`);
// hreflang entre as versões de cada página
const languages = (path: (l: (typeof LANGS)[number]) => string) => ({
  'pt-BR': abs(path('pt')),
  en: abs(path('en')),
  'x-default': abs(path('pt')),
});

export default function sitemap(): MetadataRoute.Sitemap {
  return [
    ...LANGS.map((l) => ({
      url: abs(homePath(l)),
      lastModified: LAST_MODIFIED,
      changeFrequency: 'monthly' as const,
      priority: l === 'pt' ? 1 : 0.9,
      alternates: { languages: languages(homePath) },
    })),
    ...projects.flatMap((p) =>
      LANGS.map((l) => ({
        url: abs(projectPath(l, p.slug)),
        lastModified: LAST_MODIFIED,
        changeFrequency: 'monthly' as const,
        priority: l === 'pt' ? 0.7 : 0.6,
        alternates: { languages: languages((x) => projectPath(x, p.slug)) },
      })),
    ),
  ];
}
