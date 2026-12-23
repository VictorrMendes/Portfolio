"use client";

import Link from "next/link";
import "@/components/home/home.css";

export default function Error({ reset }: { error: Error & { digest?: string }; reset: () => void }) {
  return (
    <div className="pv min-h-screen">
      <main id="conteudo-principal" tabIndex={-1} className="relative z-10 mx-auto flex min-h-screen max-w-3xl flex-col justify-center px-6 focus:outline-none">
        <p className="pv-mono text-xs uppercase tracking-[0.16em] text-[var(--accent)]">Algo deu errado</p>
        <h1 className="mt-3 text-5xl font-semibold tracking-[-0.03em] sm:text-7xl">Não consegui carregar a página<span className="text-[var(--accent)]">.</span></h1>
        <p className="mt-5 max-w-xl text-lg leading-relaxed text-[var(--muted)]">Foi um erro inesperado do lado do site. Tente de novo; se continuar, volte daqui a pouco.</p>
        <div className="mt-8 flex flex-wrap gap-3">
          <button type="button" onClick={reset} className="inline-flex min-h-11 cursor-pointer items-center rounded-full bg-[var(--ink)] px-6 text-sm font-medium text-[#0a0908] transition-transform hover:-translate-y-0.5">Tentar de novo</button>
          <Link href="/" className="inline-flex min-h-11 items-center rounded-full border border-[var(--line-strong)] px-6 text-sm font-medium transition-colors hover:border-[var(--accent)] hover:text-[var(--accent)]">Ir para o início</Link>
        </div>
      </main>
    </div>
  );
}
