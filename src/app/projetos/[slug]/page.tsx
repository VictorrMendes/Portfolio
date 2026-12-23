import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowUpRight } from "lucide-react";
import { SITE } from "@/content/site";
import { projects } from "@/content/projects";
import "@/components/home/home.css";

export const dynamicParams = false;

export function generateStaticParams() {
  return projects.map((p) => ({ slug: p.slug }));
}

type Props = { params: Promise<{ slug: string }> };

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const project = projects.find((p) => p.slug === slug);
  if (!project) return {};

  const title = `${project.title} | Victor Mendes`;
  const url = `/projetos/${slug}`;
  // sem imagem própria, usa a opengraph-image padrão da home (o Next não a herda quando openGraph é redefinido aqui)
  const images = project.image
    ? [{ url: project.image, alt: `Captura de tela do projeto ${project.title}` }]
    : [{ url: "/opengraph-image", width: 1200, height: 630, alt: "Portfólio de Victor Mendes de Souza" }];

  return {
    title,
    description: project.shortDesc,
    alternates: { canonical: url },
    openGraph: { type: "article", locale: "pt_BR", url, title, description: project.shortDesc, siteName: "Victor Mendes Portfolio", images },
    twitter: { card: "summary_large_image", title, description: project.shortDesc, images: images.map((i) => i.url) },
  };
}

export default async function ProjectPage({ params }: Props) {
  const { slug } = await params;
  const project = projects.find((p) => p.slug === slug);
  if (!project) notFound();

  const pageUrl = `${SITE.url}/projetos/${slug}`;
  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "SoftwareSourceCode",
    "@id": `${pageUrl}#project`,
    name: project.title,
    description: project.shortDesc,
    url: pageUrl,
    sameAs: project.link,
    inLanguage: "pt-BR",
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
        <Link href="/#projetos" className="pv-ul inline-flex min-h-11 items-center text-sm text-[var(--muted)] hover:text-[var(--ink)]">
          ← Voltar aos projetos
        </Link>

        <article className="mt-8">
          <header>
            <p className="pv-mono text-xs uppercase tracking-[0.16em] text-[var(--accent)]">{project.cat}</p>
            <h1 className="mt-3 text-4xl font-semibold tracking-[-0.03em] sm:text-6xl">{project.title}</h1>
            <p className="mt-5 max-w-2xl text-lg leading-relaxed text-[var(--muted)]">{project.shortDesc}</p>
            <ul className="mt-6 flex flex-wrap gap-2" aria-label="Tecnologias">
              {project.tech.map((t) => (
                <li key={t} className="pv-mono rounded-full border border-[var(--line-strong)] px-3 py-1 text-xs text-[var(--muted)]">{t}</li>
              ))}
            </ul>
          </header>

          {project.image && (
            <div className="relative mt-10 aspect-[16/10] overflow-hidden rounded-xl border border-[var(--line-strong)] bg-[var(--surface)]">
              <Image src={project.image} alt={`Captura de tela do projeto ${project.title}`} fill priority sizes="(max-width: 896px) 100vw, 896px" className="object-cover object-top" />
            </div>
          )}

          <div className="mt-10 border-t border-[var(--line)] pt-10">{project.content}</div>

          {project.demo && (
            <section aria-labelledby="demo-title" className="mt-14">
              <h2 id="demo-title" className="pv-mono text-xs uppercase tracking-[0.16em] text-[var(--accent)]">Preview interativo</h2>
              <div className="mt-6">{project.demo}</div>
              <p className="mt-6 text-center text-xs text-[var(--muted)]">Demonstração simulada, com dados fictícios.</p>
            </section>
          )}

          <div className="mt-10 border-t border-[var(--line)] pt-8">
            <a href={project.link} target="_blank" rel="noreferrer" className="inline-flex min-h-11 items-center gap-2 rounded-full bg-[var(--ink)] px-6 py-3.5 text-sm font-medium text-[#0a0908] transition-transform hover:-translate-y-0.5">
              Acessar projeto <ArrowUpRight size={16} aria-hidden />
            </a>
          </div>
        </article>
      </main>
    </div>
  );
}
