import { ArrowDown, BriefcaseBusiness, GraduationCap } from "lucide-react";
import type { GithubStats } from "@/lib/github";
import { timeline } from "@/content/timeline";
import GithubGraph from "./GithubGraph";

export default function About({ githubStats }: { githubStats: GithubStats | null }) {
  const work = timeline.find((item) => item.category === "Experiência");
  const education = timeline.find((item) => item.category === "Educação");

  return (
    <section id="sobre" aria-labelledby="about-title" className="mx-auto max-w-6xl scroll-mt-24 px-6 py-28">
      <p className="pv-mono text-xs uppercase tracking-[0.2em] text-[var(--accent)]">01 — Sobre</p>
      <h2 id="about-title" className="mt-4 text-[clamp(2.2rem,4.4vw,3.4rem)] font-semibold leading-[1.1] tracking-[-0.035em]">
        Um pouco sobre mim.
      </h2>

      <div className="mt-12 grid items-start gap-10 lg:grid-cols-[1.35fr_1fr] lg:gap-20">
        <div>
          <p className="max-w-xl text-xl leading-relaxed tracking-[-0.015em] text-[var(--ink)] sm:text-2xl">
            Engenheiro de software com foco em aplicações web bem estruturadas e fáceis de evoluir.
          </p>
          <div className="mt-6 max-w-xl space-y-4 text-base leading-7 text-[var(--muted)]">

            <p>
              Atuo com desenvolvedor full stack em uma fintech, construindo e aprimorando sistemas em produção. Meu trabalho envolve modelagem de dados, integração de APIs e desenvolvimento de interfaces, com atenção à clareza do código e à manutenção das aplicações. Também curso Ciência da Computação, conectando esse aprendizado aos desafios do dia a dia.
            </p>
          </div>

        </div>

        <aside aria-label="Trabalho e formação" className="rounded-2xl border border-[var(--line)] bg-[var(--surface)] p-6 sm:p-8">
          <dl className="space-y-7">
            {work && (
              <div>
                <dt className="flex items-center gap-2.5 text-sm text-[var(--muted)]"><BriefcaseBusiness size={16} className="text-[var(--accent)]" aria-hidden />Onde trabalho</dt>
                <dd className="mt-3 text-lg font-medium leading-snug">{work.title}</dd>
                <dd className="mt-1.5 text-sm text-[var(--muted)]">{work.subtitle}</dd>
              </div>
            )}
            {education && (
              <div className="border-t border-[var(--line)] pt-7">
                <dt className="flex items-center gap-2.5 text-sm text-[var(--muted)]"><GraduationCap size={18} className="text-[var(--accent)]" aria-hidden />O que estudo</dt>
                <dd className="mt-3 text-lg font-medium leading-snug">{education.title}</dd>
                <dd className="mt-1.5 text-sm leading-6 text-[var(--muted)]">{education.subtitle}<span className="pv-mono mt-1 block text-xs">{education.year}</span></dd>
              </div>
            )}
          </dl>
          <a href="#trajetoria" className="pv-ul mt-8 inline-flex min-h-10 items-center gap-2 text-sm font-medium">Ver minha trajetória <ArrowDown size={15} aria-hidden /></a>
        </aside>
      </div>

      <div className="mt-14 rounded-2xl border border-[var(--line)] bg-[var(--surface)] p-5 sm:p-8">
        <div className="mb-7 flex flex-wrap items-start justify-between gap-6">
          <div>
            <h3 className="text-lg font-medium tracking-[-0.02em]">Código em movimento</h3>
            <p className="mt-1.5 text-sm text-[var(--muted)]">Minha atividade no GitHub ao longo do último ano.</p>
          </div>
          {githubStats && (
            <dl className="flex flex-wrap gap-7 sm:gap-10">
              <div className="flex flex-col gap-1">
                <dt className="order-2 text-xs text-[var(--muted)]">repositórios públicos</dt>
                <dd className="text-2xl font-semibold tracking-[-0.03em] tabular-nums">{githubStats.publicRepos.toLocaleString("pt-BR")}</dd>
              </div>
              <div className="flex flex-col gap-1">
                <dt className="order-2 text-xs text-[var(--muted)]">contribuições no ano</dt>
                <dd className="text-2xl font-semibold tracking-[-0.03em] tabular-nums">{githubStats.totalContributions.toLocaleString("pt-BR")}</dd>
              </div>
            </dl>
          )}
        </div>
        <GithubGraph weeks={githubStats?.weeks ?? []} />
      </div>
    </section>
  );
}
