import type { Metadata } from "next";
import ErrorView from "@/components/ErrorView";
import "./globals.css";

export const metadata: Metadata = { title: "404 | Victor Mendes", robots: { index: false } };

// Rotas fora de /[lang] (ex.: /nada). Sem layout raiz, então define html/body aqui.
export default function GlobalNotFound() {
  return (
    <html lang="pt-BR" style={{ colorScheme: "dark" }}>
      <body className="antialiased min-h-screen relative">
        <ErrorView kind="notFound" />
      </body>
    </html>
  );
}
