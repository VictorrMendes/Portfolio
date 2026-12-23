import Image from "next/image";
import { ArrowDown, Download } from "lucide-react";
import { SITE } from "@/content/site";
import "./hero.css";

export default function Hero() {
  return (
    <section id="inicio" aria-labelledby="hero-title" className="pv-hero relative mx-auto grid min-h-[100svh] max-w-6xl items-center gap-14 px-6 pb-20 pt-32 lg:grid-cols-[1.15fr_1fr]">
      <div className="pointer-events-none absolute -left-40 top-10 h-[420px] w-[420px] rounded-full bg-[var(--accent)]/20 blur-[90px]" aria-hidden />
      <div className="pointer-events-none absolute -right-20 bottom-0 h-[360px] w-[360px] rounded-full bg-[var(--accent-2)]/10 blur-[90px]" aria-hidden />

      <div className="pv-hero-intro relative">
        <p className="pv-mono text-xs tracking-[0.04em] text-[var(--muted)]">{SITE.jobTitle}</p>
        <h1 id="hero-title" className="mt-7 font-semibold tracking-[-0.045em]">
          <span className="block text-[clamp(3.5rem,8vw,6rem)] leading-[1.02]">Victor<br />Mendes<span className="text-[var(--accent)]">.</span></span>
        </h1>
        <p className="mt-7 max-w-md text-base leading-relaxed text-[var(--muted)] sm:text-lg">
          Desenvolvedor full stack e estudante de Ciência da Computação. Este é meu espaço para compartilhar o que construo e o que aprendo pelo caminho.
        </p>
        <div className="mt-9 flex flex-wrap items-center gap-3">
          <a href="#projetos" className="group inline-flex items-center gap-2 rounded-full bg-[var(--ink)] px-6 py-3.5 text-sm font-medium text-[#0a0908] transition-transform motion-safe:hover:-translate-y-0.5">
            Ver projetos <ArrowDown size={16} className="transition-transform motion-safe:group-hover:translate-y-0.5" aria-hidden />
          </a>
          <a href={SITE.resumeUrl} download className="inline-flex items-center gap-2 rounded-full border border-[var(--line-strong)] px-6 py-3.5 text-sm font-medium transition-colors hover:border-[var(--accent)] hover:text-[var(--accent)]">
            <Download size={16} aria-hidden /> Baixar currículo
          </a>
        </div>
      </div>

      <div className="pv-hero-terminal relative w-full max-w-md justify-self-center overflow-hidden rounded-2xl border border-[var(--line-strong)] bg-[var(--surface)] shadow-[0_30px_80px_-30px_rgba(255,107,61,.2)] lg:justify-self-end">
        <div className="flex items-center gap-2 border-b border-[var(--line)] px-5 py-3.5">
          <span className="flex gap-2" aria-hidden>
            <i className="h-2.5 w-2.5 rounded-full bg-[#ff5f57]" /><i className="h-2.5 w-2.5 rounded-full bg-[#febc2e]" /><i className="h-2.5 w-2.5 rounded-full bg-[#28c840]" />
          </span>
          <span className="pv-mono ml-3 text-[11px] text-[var(--muted)]">~/victor/portfolio</span>
        </div>
        <div className="p-5 sm:p-7">
          <p className="pv-mono flex items-center gap-2 text-[13px]" aria-label="Comando: whoami">
            <span className="text-[var(--accent)]" aria-hidden>❯</span>
            <span className="pv-hero-command" aria-hidden>whoami</span>
          </p>

          <div className="pv-hero-profile mt-6 flex items-center gap-5">
            <div className="pv-hero-portrait relative shrink-0 overflow-hidden rounded-xl border border-[var(--line-strong)]">
              <Image src="/image_perfil.png" alt="Retrato de Victor Mendes" width={120} height={132} sizes="(max-width: 639px) 96px, 120px" preload className="h-[108px] w-24 object-cover sm:h-[132px] sm:w-[120px]" />
            </div>
            <div className="min-w-0">
              <p className="text-lg font-medium leading-snug tracking-[-0.02em] sm:text-xl">{SITE.name}</p>
              <p className="pv-mono mt-2 text-xs leading-relaxed text-[var(--accent-2)]">Desenvolvedor full stack</p>
            </div>
          </div>

          <p className="pv-hero-bio mt-6 text-sm leading-7 text-[var(--muted)]">
            Assim como Ícaro desafiou os céus, devemos desafiar o impossível, não pela certeza do sucesso, mas pela coragem de criar.
          </p>

          <p className="pv-hero-prompt pv-mono mt-8 flex items-center gap-2 text-[13px] text-[var(--accent)]" aria-hidden>❯<span className="pv-hero-cursor" /></p>
        </div>
      </div>
    </section>
  );
}
