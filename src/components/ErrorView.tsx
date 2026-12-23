"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { ui } from "@/content/ui";
import { homePath } from "@/lib/i18n";
import "@/components/home/home.css";

/** Tela de erro/404 no idioma da URL (o Next não repassa params a not-found e error). */
export default function ErrorView({ kind, reset }: { kind: "notFound" | "error"; reset?: () => void }) {
  const lang = usePathname().startsWith("/en") ? "en" : "pt";
  const t = ui[lang].errors;
  const btn = "inline-flex min-h-11 cursor-pointer items-center rounded-full px-6 text-sm font-medium";
  return (
    <div className="pv min-h-screen">
      <main id="conteudo-principal" tabIndex={-1} className="relative z-10 mx-auto flex min-h-screen max-w-3xl flex-col justify-center px-6 focus:outline-none">
        <p className="pv-mono text-xs uppercase tracking-[0.16em] text-[var(--accent)]">{kind === "notFound" ? t.notFoundEyebrow : t.errorEyebrow}</p>
        <h1 className="mt-3 text-5xl font-semibold tracking-[-0.03em] sm:text-7xl">{kind === "notFound" ? t.notFoundTitle : t.errorTitle}<span className="text-[var(--accent)]">.</span></h1>
        <p className="mt-5 max-w-xl text-lg leading-relaxed text-[var(--muted)]">{kind === "notFound" ? t.notFoundText : t.errorText}</p>
        <div className="mt-8 flex flex-wrap gap-3">
          {kind === "error" && (
            <button type="button" onClick={reset} className={`${btn} bg-[var(--ink)] text-[#0a0908] transition-transform hover:-translate-y-0.5`}>{t.retry}</button>
          )}
          <Link href={homePath(lang)} className={kind === "error" ? `${btn} border border-[var(--line-strong)] transition-colors hover:border-[var(--accent)] hover:text-[var(--accent)]` : `${btn} bg-[var(--ink)] text-[#0a0908] transition-transform hover:-translate-y-0.5`}>
            {kind === "notFound" ? t.backHome : t.goHome}
          </Link>
        </div>
      </main>
    </div>
  );
}
