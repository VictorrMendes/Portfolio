"use client";

import { useEffect, useRef, useState, type CSSProperties, type ReactNode } from "react";
import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight, Mail, MessageCircle, X } from "lucide-react";
import { SITE } from "@/content/site";
import { skills } from "@/content/skills";
import type { Project } from "@/content/projects";
import { localizedProjects } from "@/content/projects-i18n";
import { timeline } from "@/content/timeline";
import { ui } from "@/content/ui";
import { homePath, otherLang, projectPath, type Lang } from "@/lib/i18n";
import type { GithubStats } from "@/lib/github";
import Modal from "@/components/ui/Modal";
import About from "./About";
import ContactForm from "./ContactForm";
import Hero from "./Hero";
import "./home.css";

/* ================= DADOS ================= */
const STACK = skills.map((s) => s.s);
const SHORT_NAME = SITE.name.split(" ").slice(0, 2).join(" ");
const FEATURED = 3; // os N primeiros da lista filtrada ganham destaque; o resto vira card pequeno

const ALL = "__all__"; // chave interna do filtro "Todos"/"All"

const HALO = [
  "conic-gradient(from 90deg, #ff6b3d, #ffb347, #ff6b3d)",
  "linear-gradient(135deg, #ffb347, #ff4d6d)",
  "linear-gradient(135deg, #ff6b3d, #ffd166)",
];

const GithubIcon = () => (
  <svg width="16" height="16" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M12 .5a12 12 0 0 0-3.8 23.4c.6.1.8-.3.8-.6v-2c-3.3.7-4-1.6-4-1.6-.6-1.4-1.3-1.8-1.3-1.8-1.1-.7 0-.7 0-.7 1.2 0 1.9 1.2 1.9 1.2 1.1 1.8 2.8 1.3 3.5 1 .1-.8.4-1.3.8-1.6-2.7-.3-5.5-1.3-5.5-5.9 0-1.3.5-2.4 1.2-3.2 0-.3-.5-1.5.2-3.1 0 0 1-.3 3.3 1.2a11.5 11.5 0 0 1 6 0c2.3-1.5 3.3-1.2 3.3-1.2.7 1.6.2 2.8.1 3.1.8.8 1.2 1.9 1.2 3.2 0 4.6-2.8 5.6-5.5 5.9.4.4.8 1.1.8 2.2v3.3c0 .3.2.7.8.6A12 12 0 0 0 12 .5Z" /></svg>
);

const LinkedinIcon = () => (
  <svg width="16" height="16" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M20.5 2h-17A1.5 1.5 0 0 0 2 3.5v17A1.5 1.5 0 0 0 3.5 22h17a1.5 1.5 0 0 0 1.5-1.5v-17A1.5 1.5 0 0 0 20.5 2zM8 19H5V8h3v11zM6.5 6.7a1.8 1.8 0 1 1 0-3.5 1.8 1.8 0 0 1 0 3.5zM19 19h-3v-5.6c0-1.4-.5-2.3-1.7-2.3-.9 0-1.5.6-1.7 1.2-.1.2-.1.5-.1.8V19h-3V8h3v1.5c.4-.6 1.1-1.5 2.8-1.5 2 0 3.5 1.3 3.5 4.2V19z" /></svg>
);

const SOCIALS = [
  { href: `mailto:${SITE.email}`, icon: <Mail size={16} />, label: "E-mail" },
  { href: SITE.whatsapp, icon: <MessageCircle size={16} />, label: "WhatsApp" },
  { href: SITE.github, icon: <GithubIcon />, label: "GitHub" },
  { href: SITE.linkedin, icon: <LinkedinIcon />, label: "LinkedIn" },
];

/* ================= UTIL ================= */
function Reveal({ children, delay = 0, className = "" }: { children: ReactNode; delay?: number; className?: string }) {
  const ref = useRef<HTMLDivElement>(null);
  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const io = new IntersectionObserver(([e]) => { if (e.isIntersecting) { el.classList.add("pv-in"); io.disconnect(); } }, { threshold: 0.12, rootMargin: "0px 0px -6% 0px" });
    io.observe(el);
    return () => io.disconnect();
  }, []);
  return <div ref={ref} className={`pv-reveal ${className}`} style={{ "--d": `${delay}ms` } as CSSProperties}>{children}</div>;
}

function spot(e: React.MouseEvent<HTMLElement>) {
  const r = e.currentTarget.getBoundingClientRect();
  e.currentTarget.style.setProperty("--x", `${e.clientX - r.left}px`);
  e.currentTarget.style.setProperty("--y", `${e.clientY - r.top}px`);
}

/* ================= NAV flutuante com scroll-spy ================= */
function FloatingNav({ lang }: { lang: Lang }) {
  const t = ui[lang].nav;
  const other = otherLang(lang);
  const [active, setActive] = useState("inicio");
  const listRef = useRef<HTMLUListElement>(null);
  const indRef = useRef<HTMLSpanElement>(null);

  useEffect(() => {
    const io = new IntersectionObserver(
      (entries) => entries.forEach((e) => { if (e.isIntersecting) setActive(e.target.id); }),
      { rootMargin: "-45% 0px -50% 0px" },
    );
    t.items.forEach(([id]) => { const el = document.getElementById(id); if (el) io.observe(el); });
    return () => io.disconnect();
  }, [t.items]);

  useEffect(() => {
    const li = listRef.current?.querySelector<HTMLElement>(`[data-id="${active}"]`);
    const ind = indRef.current;
    if (li && ind) { ind.style.width = `${li.offsetWidth}px`; ind.style.transform = `translateX(${li.offsetLeft}px)`; }
  }, [active]);

  return (
    <header className="pointer-events-none fixed inset-x-2 top-3 z-40 flex justify-center sm:top-5">
      <nav aria-label={t.aria} className="pointer-events-auto flex min-w-0 max-w-full items-center gap-1 rounded-full border border-[var(--line-strong)] bg-[#0a0908]/70 p-1 backdrop-blur-xl sm:p-1.5">
        <ul ref={listRef} className="relative flex min-w-0 items-center overflow-x-auto [scrollbar-width:none] [&::-webkit-scrollbar]:hidden">
          <span ref={indRef} aria-hidden className="pv-nav-ind absolute left-0 top-0 h-full rounded-full bg-[var(--surface-2)] ring-1 ring-[var(--line-strong)]" />
          {t.items.map(([id, label]) => (
            <li key={id} data-id={id} className="relative">
              <a href={`#${id}`} aria-current={active === id ? "true" : undefined}
                className={`block whitespace-nowrap rounded-full px-2.5 py-2 text-xs transition-colors sm:px-4 sm:text-[13px] ${active === id ? "text-[var(--ink)]" : "text-[var(--muted)] hover:text-[var(--ink)]"}`}>
                {label}
              </a>
            </li>
          ))}
        </ul>
        <Link href={homePath(other)} hrefLang={other} lang={other} aria-label={t.switchLabel}
          className="pv-mono ml-1 inline-flex min-h-9 shrink-0 items-center rounded-full border border-[var(--line-strong)] px-3 text-xs text-[var(--muted)] transition-colors hover:border-[var(--accent)] hover:text-[var(--ink)]">
          {t.switchShort}
        </Link>
      </nav>
    </header>
  );
}

/* ================= Screenshot do projeto dentro de uma moldura ================= */
function Shot({ src, alt }: { src?: string; alt: string }) {
  return (
    <div className="pv-shot overflow-hidden rounded-xl border border-[var(--line-strong)] bg-[var(--bg)] shadow-[0_40px_90px_-30px_rgba(0,0,0,.9)]">
      <div className="flex items-center gap-1.5 border-b border-[var(--line)] bg-[var(--surface)] px-3 py-2.5">
        <i className="h-2 w-2 rounded-full bg-[var(--line-strong)]" /><i className="h-2 w-2 rounded-full bg-[var(--line-strong)]" /><i className="h-2 w-2 rounded-full bg-[var(--line-strong)]" />
        <span className="ml-3 h-4 flex-1 rounded bg-[var(--surface-2)]" />
      </div>
      <div className="relative aspect-[16/10]">
        {src ? (
          <Image src={src} alt={alt} fill sizes="(max-width: 1024px) 90vw, 520px" className="object-cover object-top" />
        ) : (
          <div className="absolute inset-0 flex items-center justify-center bg-[var(--surface)] p-6 text-center">
            <span className="pv-serif text-3xl text-[var(--accent-2)] sm:text-4xl">{alt}</span>
          </div>
        )}
      </div>
    </div>
  );
}

/* ================= PÁGINA ================= */
export default function HomePage({ githubStats, lang }: { githubStats: GithubStats | null; lang: Lang }) {
  const t = ui[lang];
  const projects = localizedProjects(lang);
  const cats = [ALL, ...Array.from(new Set(projects.map((p) => p.cat)))];
  const countOf = (c: string) => (c === ALL ? projects.length : projects.filter((p) => p.cat === c).length);
  const rootRef = useRef<HTMLDivElement>(null);
  const tlRef = useRef<HTMLDivElement>(null);
  const [cat, setCat] = useState(ALL);
  const [selected, setSelected] = useState<Project | null>(null);
  const [tab, setTab] = useState<"preview" | "sobre">("sobre");
  const openProject = (p: Project) => { setSelected(p); setTab(p.demo ? "preview" : "sobre"); };
  // clique simples abre o modal; ctrl/cmd/meio e crawlers seguem o href para /projetos/[slug]
  const openFromLink = (e: React.MouseEvent, p: Project) => {
    if (e.button !== 0 || e.metaKey || e.ctrlKey || e.shiftKey || e.altKey) return;
    e.preventDefault();
    openProject(p);
  };

  const list = projects.filter((p) => cat === ALL || p.cat === cat);
  const feat = list.slice(0, FEATURED);
  const small = list.slice(FEATURED);

  // grade + brilho seguem o cursor (rAF, sem re-render)
  useEffect(() => {
    const root = rootRef.current;
    if (!root) return;
    let raf = 0, x = window.innerWidth / 2, y = 240;
    const onMove = (e: MouseEvent) => {
      x = e.clientX; y = e.clientY;
      if (!raf) raf = requestAnimationFrame(() => { root.style.setProperty("--mx", `${x}px`); root.style.setProperty("--my", `${y}px`); raf = 0; });
    };
    window.addEventListener("mousemove", onMove, { passive: true });
    return () => { window.removeEventListener("mousemove", onMove); cancelAnimationFrame(raf); };
  }, []);

  // linha da timeline preenche conforme a rolagem
  useEffect(() => {
    const el = tlRef.current;
    if (!el) return;
    const onScroll = () => {
      const r = el.getBoundingClientRect();
      const p = Math.min(Math.max((window.innerHeight * 0.65 - r.top) / r.height, 0), 1);
      el.style.setProperty("--p", String(p));
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <div ref={rootRef} className="pv min-h-screen">
      <div className="pv-grid" aria-hidden />
      <div className="pv-grid-lit" aria-hidden />
      <div className="pv-glow" aria-hidden />
      <FloatingNav lang={lang} />

      <main id="conteudo-principal" tabIndex={-1} className="relative z-10 focus:outline-none">
        {/* ============ HERO ============ */}
        <Hero lang={lang} />

        {/* ============ MARQUEE ============ */}
        <div className="border-y border-[var(--line)] bg-[var(--surface)]/40 py-5 [mask-image:linear-gradient(to_right,transparent,#000_12%,#000_88%,transparent)]" aria-label={t.marqueeAria}>
          <div className="pv-marquee">
            {[...STACK, ...STACK].map((s, i) => (
              <span key={i} className="pv-mono flex items-center gap-10 pr-10 text-sm uppercase tracking-[0.18em] text-[var(--muted)]">
                {s}<i className="h-1 w-1 rounded-full bg-[var(--accent)]" />
              </span>
            ))}
          </div>
        </div>

        {/* ============ SOBRE ============ */}
        <Reveal><About githubStats={githubStats} lang={lang} /></Reveal>

        {/* ============ PROJETOS ============ */}
        <section id="projetos" className="mx-auto max-w-6xl px-6 py-28">
          <Reveal>
            <p className="pv-mono text-xs uppercase tracking-[0.2em] text-[var(--accent)]">{t.projects.eyebrow}</p>
            <h2 className="mt-4 max-w-3xl text-[clamp(1.9rem,4.4vw,3.4rem)] font-semibold leading-[1.05] tracking-[-0.03em]">
              {t.projects.titleParts[0]}<span className="pv-serif text-[var(--accent-2)]">{t.projects.titleParts[1]}</span>{t.projects.titleParts[2]}
            </h2>
          </Reveal>

          <Reveal delay={120}>
            <div role="group" aria-label={t.projects.filterAria} className="mt-10 flex flex-wrap gap-2">
              {cats.map((c) => (
                <button key={c} type="button" aria-pressed={cat === c} onClick={() => setCat(c)}
                  className={`pv-mono inline-flex items-center gap-2 rounded-full border px-4 py-2 text-xs uppercase tracking-[0.12em] transition-colors ${cat === c ? "border-[var(--ink)] bg-[var(--ink)] text-[#0a0908]" : "border-[var(--line-strong)] text-[var(--muted)] hover:border-[var(--accent)] hover:text-[var(--ink)]"}`}>
                  {c === ALL ? t.projects.all : (t.projects.cats[c] ?? c)}<span>{countOf(c)}</span>
                </button>
              ))}
            </div>
          </Reveal>

          <div className="mt-14 space-y-24">
            {feat.map((p, i) => (
              <Reveal key={`${cat}-${p.title}`}>
                <div className={`pv-proj group grid items-center gap-10 lg:grid-cols-2 ${i % 2 ? "lg:[&>*:first-child]:order-2" : ""}`}>
                  <button type="button" onClick={() => openProject(p)} onMouseMove={spot} aria-label={t.projects.open(p.title)}
                    className="pv-card relative block min-h-[300px] w-full cursor-pointer p-8 text-left sm:p-12">
                    <div className="pv-halo absolute left-1/2 top-1/2 h-[70%] w-[70%] -translate-x-1/2 -translate-y-1/2 rounded-full opacity-50 blur-3xl" style={{ background: HALO[i % HALO.length] }} aria-hidden />
                    <div className="relative w-full"><Shot src={p.image} alt={p.title} /></div>
                  </button>
                  <div>
                    <span className="pv-mono text-sm text-[var(--accent)]">{String(i + 1).padStart(2, "0")}</span>
                    <h3 className="mt-3 text-3xl font-semibold tracking-[-0.025em] sm:text-4xl">{p.title}</h3>
                    <p className="pv-mono mt-2 text-xs uppercase tracking-[0.14em] text-[var(--muted)]">{t.projects.cats[p.cat] ?? p.cat}</p>
                    <p className="mt-5 max-w-md leading-relaxed text-[var(--muted)]">{p.shortDesc}</p>
                    <div className="mt-6 flex flex-wrap gap-2">
                      {p.tech.map((tech) => <span key={tech} className="pv-mono rounded-full border border-[var(--line-strong)] px-3 py-1 text-xs text-[var(--muted)]">{tech}</span>)}
                    </div>
                    <Link href={projectPath(lang, p.slug)} onClick={(e) => openFromLink(e, p)} className="pv-ul mt-6 inline-flex min-h-11 cursor-pointer items-center gap-2 text-sm font-medium">
                      {t.projects.viewCase} <ArrowUpRight size={16} className="transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
                    </Link>
                  </div>
                </div>
              </Reveal>
            ))}
          </div>

          {small.length > 0 && (
            <Reveal key={cat} className="mt-28">
              <p className="pv-mono mb-5 text-xs uppercase tracking-[0.2em] text-[var(--muted)]">{t.projects.others}</p>
              <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
                {small.map((p) => (
                  <div key={p.slug} onMouseMove={spot} className="pv-card group flex flex-col p-6 text-left">
                    <div className="flex items-start justify-between gap-3">
                      {/* link esticado: o ::after cobre o card inteiro, então o card todo é clicável */}
                      <h3 className="text-lg font-medium">
                        <Link href={projectPath(lang, p.slug)} onClick={(e) => openFromLink(e, p)} className="cursor-pointer after:absolute after:inset-0 after:rounded-[18px] focus-visible:outline-none focus-visible:after:outline-2 focus-visible:after:outline-[var(--accent)]">{p.title}</Link>
                      </h3>
                      <ArrowUpRight size={18} className="shrink-0 text-[var(--muted)] transition-all group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-[var(--accent)]" />
                    </div>
                    <p className="mt-3 flex-grow text-sm leading-relaxed text-[var(--muted)]">{p.shortDesc}</p>
                    <div className="mt-5 flex flex-wrap gap-x-3 gap-y-1">{p.tech.map((tech) => <span key={tech} className="pv-mono text-xs text-[var(--muted)]">#{tech}</span>)}</div>
                  </div>
                ))}
              </div>
            </Reveal>
          )}
        </section>

        {/* ============ TRAJETÓRIA ============ */}
        <section id="trajetoria" className="mx-auto max-w-6xl px-6 py-28">
          <Reveal>
            <p className="pv-mono text-xs uppercase tracking-[0.2em] text-[var(--accent)]">{t.journey.eyebrow}</p>
            <h2 className="mt-4 max-w-3xl text-[clamp(1.9rem,4.4vw,3.4rem)] font-semibold leading-[1.05] tracking-[-0.03em]">
              {t.journey.titleParts[0]}<span className="pv-serif text-[var(--accent-2)]">{t.journey.titleParts[1]}</span>{t.journey.titleParts[2]}
            </h2>
          </Reveal>
          <div ref={tlRef} className="relative mt-16 pl-8 sm:pl-12">
            <div className="absolute bottom-0 left-[7px] top-0 w-px bg-[var(--line)] sm:left-[11px]" aria-hidden />
            <div className="pv-tl-fill absolute bottom-0 left-[7px] top-0 w-px bg-gradient-to-b from-[var(--accent)] to-[var(--accent-2)] sm:left-[11px]" aria-hidden />
            <ol className="space-y-14">
              {timeline[lang].map((it, i) => (
                <li key={i} className="relative">
                  <span className="absolute -left-8 top-1.5 h-[15px] w-[15px] rounded-full border-2 border-[var(--accent)] bg-[var(--bg)] sm:-left-12 sm:h-[23px] sm:w-[23px]" aria-hidden />
                  <Reveal>
                    <p className="pv-mono text-xs uppercase tracking-[0.16em] text-[var(--accent)]">{it.title ? `${it.category} · ` : ""}{it.year}</p>
                    <h3 className="mt-2 text-2xl font-semibold tracking-[-0.02em]">
                      {it.title || it.category}
                      {it.subtitle && <span className="pv-serif text-[var(--muted)]"> · {it.subtitle}</span>}
                    </h3>
                    {it.description && <p className="mt-3 max-w-2xl leading-relaxed text-[var(--muted)]">{it.description}</p>}
                    {it.list.length > 0 && (
                      <ul className="mt-4 flex flex-wrap gap-2">
                        {it.list.map((li) => <li key={li.name} className="pv-mono rounded-full border border-[var(--line-strong)] px-3 py-1 text-xs text-[var(--muted)]">{li.name}</li>)}
                      </ul>
                    )}
                  </Reveal>
                </li>
              ))}
            </ol>
          </div>
        </section>

        {/* ============ CONTATO ============ */}
        <section id="contato" className="relative mx-auto max-w-6xl px-6 pb-24 pt-28">
          <Reveal>
            <div onMouseMove={spot} className="pv-card relative grid gap-12 px-8 py-16 sm:px-14 lg:grid-cols-[1.1fr_1fr] lg:items-center">
              <div className="pv-ember left-0 top-0 h-[300px] w-[500px] bg-[var(--accent)]/20" aria-hidden />
              <div className="relative">
                <p className="pv-mono text-xs uppercase tracking-[0.2em] text-[var(--accent)]">{t.contact.eyebrow}</p>
                <h2 className="mt-5 text-[clamp(2.2rem,5vw,4rem)] font-semibold leading-[1] tracking-[-0.035em]">
                  {t.contact.titleParts[0]}<span className="pv-serif pv-gradtext pr-1">{t.contact.titleParts[1]}</span>{t.contact.titleParts[2]}
                </h2>
                <p className="mt-6 max-w-md text-[var(--muted)]">{t.contact.text}</p>
                <div className="mt-8 flex flex-wrap gap-3">
                  {SOCIALS.map((s) => (
                    <a key={s.label} href={s.href} {...(s.href.startsWith("http") ? { target: "_blank", rel: "noreferrer" } : {})}
                      className="inline-flex items-center gap-2 rounded-full border border-[var(--line-strong)] px-4 py-2.5 text-sm transition-colors hover:border-[var(--accent)] hover:text-[var(--accent)]">
                      {s.icon}{s.label}
                    </a>
                  ))}
                </div>
              </div>
              <div className="relative"><ContactForm lang={lang} /></div>
            </div>
          </Reveal>
        </section>
      </main>

      <footer className="relative z-10 mx-auto max-w-6xl overflow-hidden px-6 pt-8 [container-type:inline-size]">
        <div className="flex flex-wrap items-center justify-between gap-3 border-t border-[var(--line)] pt-8 text-sm text-[var(--muted)]">
          <span>© {new Date().getFullYear()} {SITE.name}</span>
          <nav aria-label={t.contact.socialsAria} className="flex gap-6">
            {SOCIALS.filter((s) => s.href.startsWith("http")).map((s) => (
              <a key={s.label} href={s.href} target="_blank" rel="noreferrer" className="pv-ul inline-flex min-h-9 items-center hover:text-[var(--ink)]">{s.label}</a>
            ))}
          </nav>
        </div>
        <div onMouseMove={spot} aria-hidden className="pv-wordmark pv-serif">{SHORT_NAME}</div>
      </footer>

      <Modal
        open={selected !== null}
        onClose={() => setSelected(null)}
        label={selected?.title}
        panelClassName="flex max-h-[92dvh] w-full sm:max-h-[85vh] max-w-4xl flex-col overflow-hidden rounded-2xl border border-[var(--line-strong)] bg-[var(--surface)] shadow-2xl"
      >
        {selected && (
          <>
            <div className={`relative shrink-0 overflow-hidden border-b border-[var(--line)] ${selected.demo && tab === "preview" ? "h-24 sm:h-32" : "h-40 sm:h-56"}`}>
              {selected.image && <Image src={selected.image} alt="" fill sizes="896px" className="object-cover opacity-30 blur-[2px]" />}
              <div className="absolute inset-0 bg-gradient-to-t from-[var(--surface)] to-transparent" />
              <button type="button" onClick={() => setSelected(null)} aria-label={t.projects.close}
                className="absolute right-4 top-4 z-20 cursor-pointer rounded-full border border-[var(--line-strong)] bg-[var(--bg)]/70 p-2 text-[var(--ink)] backdrop-blur transition-colors hover:border-[var(--accent)] hover:text-[var(--accent)]">
                <X size={18} />
              </button>
              <div className="absolute bottom-5 left-6 z-10 sm:left-8">
                <p className="pv-mono text-xs uppercase tracking-[0.16em] text-[var(--accent)]">{t.projects.cats[selected.cat] ?? selected.cat}</p>
                <h3 className="mt-1 text-3xl font-semibold tracking-[-0.025em] sm:text-5xl">{selected.title}</h3>
              </div>
            </div>
            {selected.demo && (
              <div role="tablist" aria-label={t.projects.tabsAria} className="flex shrink-0 gap-1 border-b border-[var(--line)] px-6 pt-3 sm:px-10">
                {(["preview", "sobre"] as const).map((tabKey) => (
                  <button key={tabKey} type="button" role="tab" aria-selected={tab === tabKey} onClick={() => setTab(tabKey)}
                    className={`pv-mono -mb-px cursor-pointer border-b-2 px-4 py-2.5 text-xs uppercase tracking-[0.14em] transition-colors ${tab === tabKey ? "border-[var(--accent)] text-[var(--ink)]" : "border-transparent text-[var(--muted)] hover:text-[var(--ink)]"}`}>
                    {tabKey === "preview" ? t.projects.tabPreview : t.projects.tabAbout}
                  </button>
                ))}
              </div>
            )}
            {selected.demo && tab === "preview" ? (
              <div className="overflow-y-auto p-4 sm:p-10">
                <p className="mb-4 flex items-center justify-center gap-2 rounded-lg border border-[var(--accent)]/40 bg-[var(--accent)]/10 px-4 py-2.5 text-center text-sm text-[var(--ink)]">
                  <span aria-hidden className="h-1.5 w-1.5 shrink-0 rounded-full bg-[var(--accent)]" />
                  {t.projects.demoNote}
                </p>
                {selected.demo}
                <div className="mt-8 border-t border-[var(--line)] pt-8">
                  <div className="flex flex-wrap items-center gap-x-6 gap-y-2">
                    <a href={selected.link} target="_blank" rel="noreferrer" className="inline-flex items-center gap-2 rounded-full bg-[var(--ink)] px-6 py-3.5 text-sm font-medium text-[#0a0908] transition-transform hover:-translate-y-0.5">
                      {t.projects.access} <ArrowUpRight size={16} />
                    </a>
                    <Link href={projectPath(lang, selected.slug)} className="pv-ul inline-flex min-h-11 items-center text-sm font-medium">{t.projects.openPage}</Link>
                  </div>
                </div>
              </div>
            ) : (
            <div className="overflow-y-auto p-6 sm:p-10">
              <div className="mb-8 flex flex-wrap gap-2 border-b border-[var(--line)] pb-6">
                {selected.tech.map((tech) => <span key={tech} className="pv-mono rounded-full border border-[var(--line-strong)] px-3 py-1 text-xs text-[var(--muted)]">{tech}</span>)}
              </div>
              <div>{selected.content}</div>
              <div className="mt-10 border-t border-[var(--line)] pt-8">
                <div className="flex flex-wrap items-center gap-x-6 gap-y-2">
                  <a href={selected.link} target="_blank" rel="noreferrer" className="inline-flex items-center gap-2 rounded-full bg-[var(--ink)] px-6 py-3.5 text-sm font-medium text-[#0a0908] transition-transform hover:-translate-y-0.5">
                    {t.projects.access} <ArrowUpRight size={16} />
                  </a>
                  <Link href={projectPath(lang, selected.slug)} className="pv-ul inline-flex min-h-11 items-center text-sm font-medium">{t.projects.openPage}</Link>
                </div>
              </div>
            </div>
            )}
          </>
        )}
      </Modal>
    </div>
  );
}
