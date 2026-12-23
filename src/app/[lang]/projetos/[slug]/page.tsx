import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowUpRight } from "lucide-react";
import { SITE } from "@/content/site";
import { projects } from "@/content/projects";
import { localizedProjects } from "@/content/projects-i18n";
import { ui } from "@/content/ui";
import { LANGS, LANG_TAG, OG_LOCALE, homePath, isLang, otherLang, projectPath } from "@/lib/i18n";
import "@/components/home/home.css";

export const dynamicParams = false;

export function generateStaticParams() {
  return LANGS.flatMap((lang) => projects.map((p) => ({ lang, slug: p.slug })));
}

type Props = { params: Promise<{ lang: string; slug: string }> };

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { lang, slug } = await params;
  if (!isLang(lang)) return {};
  const t = ui[lang];
  const project = localizedProjects(lang).find((p) => p.slug === slug);
  if (!project) return {};

  const title = `${project.title} | ${t.meta.projectSuffix}`;
  const url = projectPath(lang, slug);
  // sem imagem própria, usa a opengraph-image padrão da home (o Next não a herda quando openGraph é redefinido aqui)
  const images = project.image
    ? [{ url: project.image, alt: t.projects.shotAlt(project.title) }]
    : [{ url: "/opengraph-image", width: 1200, height: 630, alt: t.meta.ogImageAlt }];

  return {
    title,
    description: project.shortDesc,
    alternates: { canonical: url, languages: { "pt-BR": projectPath("pt", slug), en: projectPath("en", slug), "x-default": projectPath("pt", slug) } },
    openGraph: { type: "article", locale: OG_LOCALE[lang], url, title, description: project.shortDesc, siteName: "Victor Mendes Portfolio", images },
    twitter: { card: "summary_large_image", title, description: project.shortDesc, images: images.map((i) => i.url) },
  };
}

export default async function ProjectPage({ params }: Props) {
  const { lang, slug } = await params;
  if (!isLang(lang)) notFound();
  const t = ui[lang].projects;
  const project = localizedProjects(lang).find((p) => p.slug === slug);
  if (!project) notFound();

  const pageUrl = `${SITE.url}${projectPath(lang, slug)}`;
  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "SoftwareSourceCode",
    "@id": `${pageUrl}#project`,
    name: project.title,
    description: project.shortDesc,
    url: pageUrl,
    sameAs: project.link,
    inLanguage: LANG_TAG[lang],
    keywords: project.tech.join(", "),
    ...(project.image ? { image: `${SITE.url}${project.image}` } : {}),
    author: { "@id": `${SITE.url}/#person` },
  };

  return (
    <div className="pv min-h-screen">
      <script
        type="application/ld+json"
        // escapa "<" para o JSON não fechar a tag <script>
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd).replace(/</g, "\\u003c") }}
      />
      <main id="conteudo-principal" tabIndex={-1} className="relative z-10 mx-auto max-w-4xl px-6 pb-24 pt-10 focus:outline-none">
        <Link href={`${homePath(lang)}#projetos`} className="pv-ul inline-flex min-h-11 items-center text-sm text-[var(--muted)] hover:text-[var(--ink)]">
          {t.back}
        </Link>
        <Link href={projectPath(otherLang(lang), slug)} hrefLang={otherLang(lang)} lang={otherLang(lang)} aria-label={ui[lang].nav.switchLabel} className="pv-mono float-right inline-flex min-h-9 items-center rounded-full border border-[var(--line-strong)] px-3 text-xs text-[var(--muted)] transition-colors hover:border-[var(--accent)] hover:text-[var(--ink)]">
          {ui[lang].nav.switchShort}
        </Link>

        <article className="mt-8">
          <header>
            <p className="pv-mono text-xs uppercase tracking-[0.16em] text-[var(--accent)]">{t.cats[project.cat] ?? project.cat}</p>
            <h1 className="mt-3 text-4xl font-semibold tracking-[-0.03em] sm:text-6xl">{project.title}</h1>
            <p className="mt-5 max-w-2xl text-lg leading-relaxed text-[var(--muted)]">{project.shortDesc}</p>
            <ul className="mt-6 flex flex-wrap gap-2" aria-label={t.techAria}>
              {project.tech.map((t) => (
                <li key={t} className="pv-mono rounded-full border border-[var(--line-strong)] px-3 py-1 text-xs text-[var(--muted)]">{t}</li>
              ))}
            </ul>
          </header>

          {project.image && (
            <div className="relative mt-10 aspect-[16/10] overflow-hidden rounded-xl border border-[var(--line-strong)] bg-[var(--surface)]">
              <Image src={project.image} alt={t.shotAlt(project.title)} fill priority sizes="(max-width: 896px) 100vw, 896px" className="object-cover object-top" />
            </div>
          )}

          <div className="mt-10 border-t border-[var(--line)] pt-10">{project.content}</div>

          {project.demo && (
            <section aria-labelledby="demo-title" className="mt-14">
              <h2 id="demo-title" className="pv-mono text-xs uppercase tracking-[0.16em] text-[var(--accent)]">{t.tabPreview}</h2>
              <p className="mt-6 flex items-center justify-center gap-2 rounded-lg border border-[var(--accent)]/40 bg-[var(--accent)]/10 px-4 py-2.5 text-center text-sm text-[var(--ink)]">
                <span aria-hidden className="h-1.5 w-1.5 shrink-0 rounded-full bg-[var(--accent)]" />
                {t.demoNoteShort}
              </p>
              <div className="mt-4">{project.demo}</div>
            </section>
          )}

          <div className="mt-10 border-t border-[var(--line)] pt-8">
            <a href={project.link} target="_blank" rel="noreferrer" className="inline-flex min-h-11 items-center gap-2 rounded-full bg-[var(--ink)] px-6 py-3.5 text-sm font-medium text-[#0a0908] transition-transform hover:-translate-y-0.5">
              {t.access} <ArrowUpRight size={16} aria-hidden />
            </a>
          </div>
        </article>
      </main>
    </div>
  );
}
