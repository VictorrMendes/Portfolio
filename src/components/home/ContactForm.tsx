"use client";

import { useRef, useState } from "react";

const FIELD =
  "w-full rounded-xl border border-[var(--line-strong)] bg-transparent px-4 py-3 text-sm text-[var(--ink)] outline-none transition-colors placeholder:text-[var(--muted)] focus:border-[var(--accent)]";

export default function ContactForm() {
  const form = useRef<HTMLFormElement>(null);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [status, setStatus] = useState<"idle" | "success" | "error" | "limit">("idle");

  const sendEmail = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    if (!form.current) return;

    setIsSubmitting(true);
    setStatus("idle");

    const data = Object.fromEntries(new FormData(form.current));

    try {
      const res = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(data),
      });

      if (res.status === 429) {
        setStatus("limit");
        return;
      }
      if (!res.ok) throw new Error("request failed");

      setStatus("success");
      form.current.reset();
      setTimeout(() => setStatus("idle"), 5000);
    } catch (error) {
      console.error("FAILED...", error);
      setStatus("error");
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <form ref={form} onSubmit={sendEmail} className="space-y-3">
      <input type="text" name="website" tabIndex={-1} autoComplete="off" aria-hidden="true" className="absolute -left-[9999px] h-0 w-0 opacity-0" />
      <input type="text" name="user_name" required placeholder="Nome" aria-label="Nome" className={FIELD} />
      <input type="email" name="user_email" required placeholder="E-mail" aria-label="E-mail" className={FIELD} />
      <textarea name="message" required placeholder="Mensagem" aria-label="Mensagem" rows={4} className={`${FIELD} resize-none`} />

      <button
        type="submit"
        disabled={isSubmitting}
        className="w-full rounded-full bg-[var(--ink)] px-6 py-3.5 text-sm font-medium text-[#0a0908] transition-transform hover:-translate-y-0.5 disabled:cursor-not-allowed disabled:opacity-60 disabled:hover:translate-y-0"
      >
        {isSubmitting ? "Enviando..." : "Enviar mensagem"}
      </button>

      <div role="status" aria-live="polite">
        {status === "success" && <p className="pt-1 text-center text-sm text-[#4ade80]">Mensagem enviada com sucesso! Logo retornarei o contato.</p>}
        {status === "limit" && <p className="pt-1 text-center text-sm text-[#ff6b6b]">Muitas tentativas seguidas. Tente novamente em alguns minutos.</p>}
        {status === "error" && <p className="pt-1 text-center text-sm text-[#ff6b6b]">Erro ao enviar a mensagem. Tente novamente mais tarde.</p>}
      </div>
    </form>
  );
}
