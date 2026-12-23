import { ArrowDown, BriefcaseBusiness, GraduationCap } from "lucide-react";
import type { GithubStats } from "@/lib/github";
import { timeline } from "@/content/timeline";
import { ui } from "@/content/ui";
import { LANG_TAG, type Lang } from "@/lib/i18n";
import GithubGraph from "./GithubGraph";

export default function About({ githubStats, lang }: { githubStats: GithubStats | null; lang: Lang }) {
  const t = ui[lang].about;
  const work = timeline[lang].find((item) => item.kind === "work");
  const education = timeline[lang].find((item) => item.kind === "education");

  return (
    <section id="sobre" aria-labelledby="about-title" className="mx-auto max-w-6xl scroll-mt-24 px-6 py-28">
      <p className="pv-mono text-xs uppercase tracking-[0.2em] text-[var(--accent)]">{t.eyebrow}</p>
      <h2 id="about-title" className="mt-4 text-[clamp(2.2rem,4.4vw,3.4rem)] font-semibold leading-[1.1] tracking-[-0.035em]">
        {t.title}
      </h2>

      <div className="mt-12 grid items-start gap-10 lg:grid-cols-[1.35fr_1fr] lg:gap-20">
        <div>
          <p className="max-w-xl text-xl leading-relaxed tracking-[-0.015em] text-[var(--ink)] sm:text-2xl">
            {t.lead}
          </p>
          <div className="mt-6 max-w-xl space-y-4 text-base leading-7 text-[var(--muted)]">

            <p>{t.body}</p>
          </div>

        </div>

        <aside aria-label={t.asideAria} className="rounded-2xl border border-[var(--line)] bg-[var(--surface)] p-6 sm:p-8">
          <dl className="space-y-7">
            {work && (
              <div>
                <dt className="flex items-center gap-2.5 text-sm text-[var(--muted)]"><BriefcaseBusiness size={16} className="text-[var(--accent)]" aria-hidden />{t.where}</dt>
                <dd className="mt-3 text-lg font-medium leading-snug">{work.title}</dd>
                <dd className="mt-1.5 text-sm text-[var(--muted)]">{work.subtitle}</dd>
              </div>
            )}
            {education && (
              <div className="border-t border-[var(--line)] pt-7">
                <dt className="flex items-center gap-2.5 text-sm text-[var(--muted)]"><GraduationCap size={18} className="text-[var(--accent)]" aria-hidden />{t.study}</dt>
                <dd className="mt-3 text-lg font-medium leading-snug">{education.title}</dd>
                <dd className="mt-1.5 text-sm leading-6 text-[var(--muted)]">{education.subtitle}<span className="pv-mono mt-1 block text-xs">{education.year}</span></dd>
              </div>
            )}
          </dl>
          <a href="#trajetoria" className="pv-ul mt-8 inline-flex min-h-10 items-center gap-2 text-sm font-medium">{t.journey} <ArrowDown size={15} aria-hidden /></a>
        </aside>
      </div>

      <div className="mt-14 rounded-2xl border border-[var(--line)] bg-[var(--surface)] p-5 sm:p-8">
        <div className="mb-7 flex flex-wrap items-start justify-between gap-6">
          <div>
            <h3 className="text-lg font-medium tracking-[-0.02em]">{t.codeTitle}</h3>
            <p className="mt-1.5 text-sm text-[var(--muted)]">{t.codeSub}</p>
          </div>
          {githubStats && (
            <dl className="flex flex-wrap gap-7 sm:gap-10">
              <div className="flex flex-col gap-1">
                <dt className="order-2 text-xs text-[var(--muted)]">{t.repos}</dt>
                <dd className="text-2xl font-semibold tracking-[-0.03em] tabular-nums">{githubStats.publicRepos.toLocaleString(LANG_TAG[lang])}</dd>
              </div>
              <div className="flex flex-col gap-1">
                <dt className="order-2 text-xs text-[var(--muted)]">{t.contributions}</dt>
                <dd className="text-2xl font-semibold tracking-[-0.03em] tabular-nums">{githubStats.totalContributions.toLocaleString(LANG_TAG[lang])}</dd>
              </div>
            </dl>
          )}
        </div>
        <GithubGraph weeks={githubStats?.weeks ?? []} lang={lang} />
      </div>
    </section>
  );
}
