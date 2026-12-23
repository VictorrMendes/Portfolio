import { MetadataRoute } from 'next';
import { SITE } from '@/content/site';
import { projects } from '@/content/projects';

// data estável: atualize ao publicar mudanças relevantes (new Date() mudaria a cada build)
const LAST_MODIFIED = new Date('2026-12-22');

export default function sitemap(): MetadataRoute.Sitemap {
  return [
    {
      url: SITE.url,
      lastModified: LAST_MODIFIED,
      changeFrequency: 'monthly',
      priority: 1,
    },
    ...projects.map((p) => ({
      url: `${SITE.url}/projetos/${p.slug}`,
      lastModified: LAST_MODIFIED,
      changeFrequency: 'monthly' as const,
      priority: 0.7,
    })),
  ];
}
