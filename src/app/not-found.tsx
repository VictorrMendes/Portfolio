import Link from "next/link";
import "@/components/home/home.css";

export const metadata = { title: "Página não encontrada | Victor Mendes", robots: { index: false } };

export default function NotFound() {
  return (
    <div className="pv min-h-screen">
      <main id="conteudo-principal" tabIndex={-1} className="relative z-10 mx-auto flex min-h-screen max-w-3xl flex-col justify-center px-6 focus:outline-none">
        <p className="pv-mono text-xs uppercase tracking-[0.16em] text-[var(--accent)]">Erro 404</p>
        <h1 className="mt-3 text-5xl font-semibold tracking-[-0.03em] sm:text-7xl">Página não encontrada<span className="text-[var(--accent)]">.</span></h1>
        <p className="mt-5 max-w-xl text-lg leading-relaxed text-[var(--muted)]">O endereço não existe ou o projeto mudou de lugar. Volte para a página inicial e veja os projetos.</p>
        <div className="mt-8">
          <Link href="/" className="inline-flex min-h-11 items-center rounded-full bg-[var(--ink)] px-6 text-sm font-medium text-[#0a0908] transition-transform hover:-translate-y-0.5">Voltar ao início</Link>
        </div>
      </main>
    </div>
  );
}
