"use client";

import { useState } from "react";
import { Nunito, Literata } from "next/font/google";
import type { Lang } from "@/lib/i18n";
import { BookOpen, Bookmark, BarChart3, Settings, Plus, Compass, Flame, Trophy, CalendarDays, Languages, ChevronLeft, ChevronRight, ArrowLeft, Sparkles, MoreHorizontal, Download, Volume2, Layers, GraduationCap, FileQuestion, Puzzle } from "lucide-react";

/* Réplica do Entrelinhas (D:\projetos\entrelinhas): cores de Theme.kt, telas das capturas e o texto de "Frankenstein" (domínio público). */

const nunito = Nunito({ subsets: ["latin"], variable: "--font-nunito" });
const literata = Literata({ subsets: ["latin"], variable: "--font-literata" });

type Tab = "livros" | "vocab" | "progresso";
type Book = { id: number; title: string; level: string; progress: number; cover: string; done?: boolean };

const BOOKS: Book[] = [
  { id: 1, title: "Frankenstein; or, the modern prometheus", level: "C1", progress: 7, cover: "from-[#6f7d3c] to-[#3d4a22]" },
  { id: 2, title: "Alice's Adventures in Wonderland", level: "B2", progress: 4, cover: "from-[#2d4a73] to-[#16253c]" },
  { id: 3, title: "Pride and Prejudice", level: "B2", progress: 100, cover: "from-[#7a3b4b] to-[#3d1a24]", done: true },
];

const TEXT: { en: string; pt?: string }[] = [
  { en: "To Mrs. Saville, England.", pt: "À Sra. Saville, Inglaterra." },
  { en: "Archangel, 28th March, 17—.", pt: "Arcanjo, 28 de março de 17—." },
  { en: "How slowly the time passes here, encompassed as I am by frost and snow!", pt: "Como o tempo passa devagar aqui, cercado como estou por geada e neve!" },
  { en: "Yet a second step is taken towards my enterprise.", pt: "No entanto, dou mais um passo em direção ao meu empreendimento." },
  { en: "I have hired a vessel and am occupied in collecting my sailors; those whom I have already engaged appear to be men on whom I can depend and are certainly possessed of dauntless courage.", pt: "Aluguei uma embarcação e estou ocupado reunindo meus marinheiros; aqueles que já contratei parecem ser homens em quem posso confiar e certamente possuem coragem indômita." },
];

const DICT = Object.fromEntries(
  "to:a|mrs:sra.|saville:Saville|england:Inglaterra|archangel:arcanjo|28th:28|march:março|how:como|slowly:devagar|the:o|time:tempo|passes:passa|here:aqui|encompassed:cercado|as:como|i:eu|am:estou|by:por|frost:geada|and:e|snow:neve|yet:no entanto|a:um|second:segundo|step:passo|is:é|taken:dado|towards:em direção a|my:meu|enterprise:empreendimento|have:tenho|hired:contratei|vessel:embarcação|occupied:ocupado|in:em|collecting:reunindo|sailors:marinheiros|those:aqueles|whom:quem|already:já|engaged:contratados|appear:parecem|be:ser|men:homens|on:em|can:posso|depend:confiar|are:são|certainly:certamente|possessed:possuídos|of:de|dauntless:indômita|courage:coragem|possessed of:dotadas de"
    .split("|").map((p) => p.split(":") as [string, string]),
);
const IA: Record<string, string> = {
  "possessed of": "\"Possessed of\" significa \"dotado de\" ou \"possuindo\", sendo uma forma mais formal e literária de dizer que alguém tem uma qualidade ou característica. A gramática aqui usa um particípio passado com sentido adjetivo, comum em textos clássicos como Frankenstein. Note que não indica posse de um objeto material, mas sim de um atributo pessoal. Exemplo: She entered the room possessed of great confidence. Tradução: Ela entrou na sala dotada de muita confiança.",
};

// Interface por idioma. O conteúdo do produto (livro em inglês e traduções para o português) não muda: é o que o app faz.
const pt = {
  back: "Voltar", translating: "A traduzir", mode: (on: boolean) => `Modo Entrelinhas ${on ? "ligado" : "desligado"}`,
  prevWord: "Incluir palavra anterior", nextWord: "Incluir próxima palavra", saved: "Salvo ✓", save: "Salvar", close: "Fechar",
  library: "Biblioteca", streak: "1 dia de ofensiva", goalDone: "Meta de hoje concluída ✓",
  filters: { all: "Todos", ongoing: "Em andamento", done: "Concluídos" },
  addBook: "Adicionar livro", addBookDesc: "EPUB, PDF, FB2 ou TXT do aparelho", free: "Livros grátis", freeDesc: "Clássicos do Gutenberg e outros acervos",
  onlyFirst: "Apenas o primeiro livro tem texto na demonstração", doneTag: "CONCLUÍDO", ongoingTag: "EM ANDAMENTO", level: "Nível", savedProgress: "Progresso salvo",
  vocab: "Vocabulário", flip: "Virar cartão", cardN: (n: number) => `Cartão ${n}`, noWords: "Nenhuma palavra salva ainda.",
  words: (n: number) => `${n} palavras`, forToday: (n: number) => `${n} para hoje`, newW: "Novas", learning: "Aprendendo", mastered: "Dominadas",
  study: "Estudar", studyNote: "Modo de estudo disponível no app completo",
  cards: "Cartões", cardsDesc: (n: number) => `${n} para revisar hoje`, learn: "Aprender", learnDesc: "Escolha o significado e depois escreva a palavra",
  quiz: "Avaliar", quizDesc: "Monte um teste e veja a sua nota", match: "Combinar", matchDesc: "Junte os pares contra o relógio",
  progress: "Progresso de leitura", levelN: (n: number) => `Nível ${n}`, toNext: (x: number, n: number) => `Faltam ${x} XP para o nível ${n}`,
  ranges: ["7 d", "1 m", "6 m", "1 a"], readingDays: "Dias de leitura", streakLabel: "Ofensiva", oneDay: "1 dia", translations: "Traduções", booksRead: "Livros lidos",
  tapNote: "Cada palavra que você toca no leitor soma uma tradução e 1 XP.",
  tabs: { livros: "Livros", vocab: "Vocabulário", progresso: "Progresso" }, settings: "Ajustes",
};
const en: typeof pt = {
  back: "Back", translating: "Translating", mode: (on) => `Entrelinhas mode ${on ? "on" : "off"}`,
  prevWord: "Include previous word", nextWord: "Include next word", saved: "Saved ✓", save: "Save", close: "Close",
  library: "Library", streak: "1 day streak", goalDone: "Today's goal complete ✓",
  filters: { all: "All", ongoing: "In progress", done: "Finished" },
  addBook: "Add book", addBookDesc: "EPUB, PDF, FB2 or TXT from your device", free: "Free books", freeDesc: "Gutenberg classics and other collections",
  onlyFirst: "Only the first book has text in the demo", doneTag: "FINISHED", ongoingTag: "IN PROGRESS", level: "Level", savedProgress: "Saved progress",
  vocab: "Vocabulary", flip: "Flip card", cardN: (n) => `Card ${n}`, noWords: "No saved words yet.",
  words: (n) => `${n} words`, forToday: (n) => `${n} for today`, newW: "New", learning: "Learning", mastered: "Mastered",
  study: "Study", studyNote: "Study mode available in the full app",
  cards: "Cards", cardsDesc: (n) => `${n} to review today`, learn: "Learn", learnDesc: "Pick the meaning, then write the word",
  quiz: "Quiz", quizDesc: "Build a test and see your score", match: "Match", matchDesc: "Pair them up against the clock",
  progress: "Reading progress", levelN: (n) => `Level ${n}`, toNext: (x, n) => `${x} XP to level ${n}`,
  ranges: ["7 d", "1 m", "6 m", "1 y"], readingDays: "Reading days", streakLabel: "Streak", oneDay: "1 day", translations: "Translations", booksRead: "Books read",
  tapNote: "Every word you tap in the reader adds a translation and 1 XP.",
  tabs: { livros: "Books", vocab: "Vocabulary", progresso: "Progress" }, settings: "Settings",
};
const T = { pt, en };

const clean = (w: string) => w.toLowerCase().replace(/[,;.!—]+$/g, "").replace(/^[,;.!—]+/g, "");
const sentenceWords = (s: string) => s.split(" ");

export default function EntrelinhasDemo({ lang = "pt" }: { lang?: Lang }) {
  const t = T[lang];
  const [tab, setTab] = useState<Tab>("livros");
  const [reading, setReading] = useState(false);
  const [filter, setFilter] = useState<"all" | "ongoing" | "done">("all");
  const [bilingual, setBilingual] = useState(true);
  const [translated, setTranslated] = useState<Set<number>>(new Set());
  const [sel, setSel] = useState<{ s: number; a: number; b: number } | null>({ s: 4, a: 30, b: 32 });
  const [saved, setSaved] = useState<{ w: string; pt: string }[]>([{ w: "activity", pt: "atividade" }, { w: "camo", pt: "acampamento" }]);
  const [cardIdx, setCardIdx] = useState(0);
  const [flipped, setFlipped] = useState(false);
  const [taps, setTaps] = useState(0);
  const [range, setRange] = useState(0);

  const ci = Math.min(cardIdx, saved.length - 1);
  const card = saved[ci];
  const xp = 92 + taps;
  const phrase = sel ? sentenceWords(TEXT[sel.s].en).slice(sel.a, sel.b).map(clean).join(" ") : "";
  const wordPt = (p: string) => DICT[p] ?? p.split(" ").map((w) => DICT[w] ?? w).join(" ");
  const books = BOOKS.filter((b) => filter === "all" || (filter === "done" ? b.done : !b.done));
  const nav: [Tab, string, typeof BookOpen][] = [["livros", t.tabs.livros, BookOpen], ["vocab", t.tabs.vocab, Bookmark], ["progresso", t.tabs.progresso, BarChart3]];

  const pick = (s: number, i: number) => { setSel({ s, a: i, b: i + 1 }); setTaps((t) => t + 1); };
  const extend = (d: -1 | 1) => sel && setSel(d < 0 ? { ...sel, a: Math.max(0, sel.a - 1) } : { ...sel, b: Math.min(sentenceWords(TEXT[sel.s].en).length, sel.b + 1) });
  const save = () => { if (phrase && !saved.some((x) => x.w === phrase)) setSaved((l) => [{ w: phrase, pt: wordPt(phrase) }, ...l]); };

  return (
    <div className={`${nunito.variable} ${literata.variable} mx-auto w-full max-w-[320px]`} style={{ fontFamily: "var(--font-nunito), system-ui, sans-serif" }}>
      <div className="rounded-[2.4rem] border border-[var(--line-strong)] bg-black p-2 shadow-2xl">
        <div className={`relative flex h-[580px] flex-col overflow-hidden rounded-[1.9rem] ${reading ? "bg-[#f1e8d8] text-[#3b3226]" : "bg-[#12111F] text-[#EDEBF7]"}`}>
          <div className="flex shrink-0 items-center justify-between px-6 pb-1 pt-3 text-[11px] font-semibold opacity-80"><span>11:47</span><span>●●●</span></div>

          {reading ? (
            <>
              <div className="flex shrink-0 items-center gap-3 px-4 py-2">
                <button type="button" aria-label={t.back} onClick={() => setReading(false)} className="cursor-pointer"><ArrowLeft size={20} /></button>
                <p className="flex-1 truncate text-[15px] font-bold">Frankenstein; or, th…</p>
                <span className="text-[11px] font-bold text-[#3B3A98]">EN → PT</span>
              </div>
              <div className="flex-1 space-y-3.5 overflow-y-auto px-5 pb-24 pt-2" style={{ fontFamily: "var(--font-literata), Georgia, serif" }}>
                {TEXT.map((line, s) => (
                  <div key={s}>
                    <p className="text-[15.5px] leading-[1.6]">
                      {sentenceWords(line.en).map((w, i) => {
                        const on = sel?.s === s && i >= sel.a && i < sel.b;
                        return <span key={i}><button type="button" onClick={() => pick(s, i)} className={`cursor-pointer rounded-[3px] ${on ? "bg-[#3B3A98]/25" : "hover:bg-[#3B3A98]/10"}`}>{w}</button>{" "}</span>;
                      })}
                    </p>
                    {bilingual && line.pt && (s > 0 || translated.has(0)) && <p className="mt-0.5 text-[13px] leading-snug text-[#3B3A98]">{line.pt}</p>}
                    {bilingual && s === 0 && !translated.has(0) && (
                      <button type="button" onClick={() => setTranslated(new Set([0]))} className="ml-auto mt-0.5 flex cursor-pointer items-center gap-1 text-[12px] font-semibold text-[#3B3A98]" style={{ fontFamily: "var(--font-nunito)" }}><Languages size={13} />{t.translating}</button>
                    )}
                  </div>
                ))}
              </div>
              <div className="absolute inset-x-0 bottom-0 flex items-center justify-between border-t border-black/5 bg-[#f1e8d8] px-5 py-3 text-xs font-semibold">
                <span>6%</span>
                <button type="button" onClick={() => setBilingual((v) => !v)} aria-pressed={bilingual} className="cursor-pointer rounded-full border border-[#3B3A98]/30 px-3 py-1 text-[11px] text-[#3B3A98]">{t.mode(bilingual)}</button>
              </div>
              {sel && (
                <div className="absolute inset-x-0 bottom-0 z-10 max-h-[78%] overflow-y-auto rounded-t-[28px] bg-[#efe4cc] px-5 pb-5 pt-3 shadow-[0_-12px_40px_rgba(0,0,0,.35)]">
                  <div className="mx-auto mb-3 h-1 w-10 rounded-full bg-[#3b3226]/30" />
                  <div className="flex items-center justify-between">
                    <button type="button" aria-label={t.prevWord} onClick={() => extend(-1)} className="cursor-pointer p-1"><ChevronLeft size={20} /></button>
                    <p className="text-xl">{phrase}</p>
                    <button type="button" aria-label={t.nextWord} onClick={() => extend(1)} className="cursor-pointer p-1"><ChevronRight size={20} /></button>
                  </div>
                  <p className="mt-3 text-[11px] text-[#6b6050]">English → Portuguese</p>
                  <p className="mt-1 text-xl font-extrabold">{wordPt(phrase)}</p>
                  {IA[phrase] && <div className="mt-3 flex gap-2.5 rounded-2xl bg-[#3b3226]/15 p-3.5 text-[12.5px] leading-snug"><Sparkles size={16} className="mt-0.5 shrink-0 text-[#3B3A98]" /><p>{IA[phrase]}</p></div>}
                  <div className="mt-4 flex gap-2">
                    <button type="button" onClick={save} className="cursor-pointer rounded-full bg-[#3B3A98] px-5 py-2 text-sm font-bold text-white">{saved.some((x) => x.w === phrase) ? t.saved : t.save}</button>
                    <button type="button" onClick={() => setSel(null)} className="cursor-pointer rounded-full px-4 py-2 text-sm font-semibold text-[#6b6050]">{t.close}</button>
                  </div>
                </div>
              )}
            </>
          ) : (
            <>
              <div className="flex-1 overflow-y-auto px-4 pb-4">
                {tab === "livros" && (
                  <>
                    <h4 className="py-3 text-center text-lg font-bold">{t.library}</h4>
                    <div className="rounded-2xl border border-[#34315A]/60 bg-[#1D1B33] p-4">
                      <div className="flex items-center gap-3"><Flame size={30} className="text-[#F59E0B]" fill="#F59E0B" /><div className="flex-1"><p className="text-[15px] font-bold">{t.streak}</p><p className="text-xs text-[#9A97B5]">{t.goalDone}</p></div><span className="text-xs font-bold">🛡 2</span></div>
                      <div className="mt-3 h-1.5 rounded-full bg-white/10"><div className="h-full w-full rounded-full bg-[#F59E0B]" /></div>
                    </div>
                    <div className="mt-3 flex gap-2">
                      {(["all", "ongoing", "done"] as const).map((f) => <button key={f} type="button" onClick={() => setFilter(f)} className={`cursor-pointer whitespace-nowrap rounded-full border px-3 py-1.5 text-[11.5px] font-semibold ${filter === f ? "border-[#A9A6FF] bg-[#2E2C66] text-[#A9A6FF]" : "border-[#34315A] bg-[#1D1B33]"}`}>{t.filters[f]}</button>)}
                    </div>
                    <div className="mt-3 grid grid-cols-2 gap-2.5">
                      <div className="rounded-2xl border border-[#34315A]/60 bg-[#1D1B33] p-3.5"><div className="mb-2 flex h-9 w-9 items-center justify-center rounded-full bg-[#2E2C66] text-[#A9A6FF]"><Plus size={18} /></div><p className="text-[13px] font-bold">{t.addBook}</p><p className="mt-0.5 text-[10px] leading-tight text-[#9A97B5]">{t.addBookDesc}</p></div>
                      <div className="rounded-2xl border border-[#34315A]/60 bg-[#1D1B33] p-3.5"><div className="mb-2 flex h-9 w-9 items-center justify-center rounded-full bg-[#2E2C66] text-[#A9A6FF]"><Compass size={18} /></div><p className="text-[13px] font-bold">{t.free}</p><p className="mt-0.5 text-[10px] leading-tight text-[#9A97B5]">{t.freeDesc}</p></div>
                    </div>
                    <div className="mt-3 space-y-2.5">
                      {books.map((b) => (
                        <button key={b.id} type="button" onClick={() => b.id === 1 && setReading(true)} disabled={b.id !== 1} title={b.id === 1 ? undefined : t.onlyFirst}
                          className={`flex w-full gap-3 rounded-2xl border border-[#34315A]/60 bg-[#1D1B33] p-3 text-left ${b.id === 1 ? "cursor-pointer hover:border-[#A9A6FF]/60" : "cursor-default"}`}>
                          <div className={`h-[92px] w-[62px] shrink-0 rounded-md bg-gradient-to-b ${b.cover} p-1.5 text-[7px] font-bold leading-tight text-white/90 shadow`}>{b.title.split(";")[0].toUpperCase()}</div>
                          <div className="min-w-0 flex-1">
                            <div className="flex items-start justify-between gap-2"><p className="line-clamp-2 text-[13.5px] font-semibold leading-snug">{b.title}</p><MoreHorizontal size={16} className="shrink-0 text-[#9A97B5]" /></div>
                            <div className="mt-1.5 flex flex-wrap gap-1.5"><span className="rounded-full bg-[#2A2750] px-2 py-0.5 text-[9px] font-bold tracking-wide">{b.done ? t.doneTag : t.ongoingTag}</span><span className="rounded-full bg-[#2A2750] px-2 py-0.5 text-[9px] font-bold">{t.level} {b.level}</span></div>
                            <div className="mt-2 flex justify-between text-[11px]"><span>{t.savedProgress}</span><span>{b.progress}%</span></div>
                            <div className="mt-1 h-1 rounded-full bg-white/10"><div className="h-full rounded-full bg-[#A9A6FF]" style={{ width: `${b.progress}%` }} /></div>
                          </div>
                        </button>
                      ))}
                    </div>
                  </>
                )}

                {tab === "vocab" && (
                  <>
                    <div className="relative py-3 text-center"><h4 className="text-lg font-bold">{t.vocab}</h4><Download size={20} className="absolute right-1 top-4" /></div>
                    {card ? (
                      <>
                        <button type="button" onClick={() => setFlipped((f) => !f)} aria-label={t.flip} className="relative flex h-[130px] w-full cursor-pointer items-center justify-center rounded-3xl border border-[#34315A] bg-[#1D1B33] px-4">
                          <Volume2 size={18} className="absolute left-4 top-4" />
                          <span className={`text-2xl font-bold ${flipped ? "text-[#A9A6FF]" : ""}`}>{flipped ? card.pt : card.w}</span>
                        </button>
                        <div className="mt-2 flex justify-center gap-1.5">
                          {saved.map((s, i) => <button key={s.w} type="button" aria-label={t.cardN(i + 1)} onClick={() => { setCardIdx(i); setFlipped(false); }} className={`h-1.5 w-1.5 cursor-pointer rounded-full ${i === ci ? "bg-white" : "bg-white/25"}`} />)}
                        </div>
                      </>
                    ) : <p className="rounded-3xl border border-[#34315A] bg-[#1D1B33] py-10 text-center text-sm text-[#9A97B5]">{t.noWords}</p>}
                    <div className="mt-3 rounded-3xl border border-[#34315A]/60 bg-[#1D1B33] p-4">
                      <div className="flex items-center justify-between"><span className="text-[15px] font-bold">{t.words(saved.length)}</span><span className="rounded-full bg-[#2E2C66] px-2.5 py-1 text-[11px] font-bold text-[#A9A6FF]">{t.forToday(saved.length)}</span></div>
                      <div className="mt-3 h-2 rounded-full bg-white/10"><div className="h-full w-full rounded-full bg-[#F59E0B]" /></div>
                      <div className="mt-3 flex justify-between text-[10.5px] text-[#9A97B5]">
                        <span className="flex items-center gap-1.5"><i className="h-2 w-2 rounded-full bg-[#9A97B5]" />{t.newW} 0</span>
                        <span className="flex items-center gap-1.5"><i className="h-2 w-2 rounded-full bg-[#F59E0B]" />{t.learning} {saved.length}</span>
                        <span className="flex items-center gap-1.5"><i className="h-2 w-2 rounded-full bg-[#34D399]" />{t.mastered} 0</span>
                      </div>
                    </div>
                    <p className="mb-2 mt-4 px-1 text-[13px] font-semibold">{t.study}</p>
                    <div className="space-y-2.5">
                      {([[Layers, t.cards, t.cardsDesc(saved.length), "bg-[#2E2C66] text-[#A9A6FF]"], [GraduationCap, t.learn, t.learnDesc, "bg-[#16403A] text-[#34D399]"], [FileQuestion, t.quiz, t.quizDesc, "bg-[#4A3320] text-[#F59E0B]"], [Puzzle, t.match, t.matchDesc, "bg-[#2E2C66] text-[#A9A6FF]"]] as const).map(([Ic, name, d, c]) => (
                        <div key={name} title={t.studyNote} className="flex items-center gap-3 rounded-2xl border border-[#34315A]/60 bg-[#1D1B33] p-3">
                          <span className={`flex h-10 w-10 shrink-0 items-center justify-center rounded-xl ${c}`}><Ic size={19} /></span>
                          <div className="min-w-0 flex-1"><p className="text-[14px] font-bold">{name}</p><p className="text-[10.5px] leading-tight text-[#9A97B5]">{d}</p></div>
                          <ChevronRight size={16} className="shrink-0 text-[#9A97B5]" />
                        </div>
                      ))}
                    </div>
                  </>
                )}

                {tab === "progresso" && (
                  <>
                    <h4 className="py-3 text-center text-lg font-bold">{t.progress}</h4>
                    <div className="rounded-3xl bg-[#B7B4FF] p-4 text-[#1B1A4A]">
                      <div className="flex items-center justify-between"><span className="flex items-center gap-2 text-xl font-extrabold"><Trophy size={20} className="text-[#F59E0B]" />{t.levelN(1 + Math.floor(xp / 100))}</span><span className="font-bold">{xp} XP</span></div>
                      <div className="mt-3 h-2 rounded-full bg-black/15"><div className="h-full rounded-full bg-[#12111F] transition-all" style={{ width: `${xp % 100}%` }} /></div>
                      <p className="mt-1.5 text-[11px]">{t.toNext(100 - (xp % 100), 2 + Math.floor(xp / 100))}</p>
                    </div>
                    <div className="mt-3 flex justify-between rounded-full">{t.ranges.map((r, i) => <button key={r} type="button" onClick={() => setRange(i)} className={`flex-1 cursor-pointer rounded-full py-2 text-[13px] font-bold ${range === i ? "bg-[#B7B4FF] text-[#1B1A4A]" : ""}`}>{r}</button>)}</div>
                    <div className="mt-3 grid grid-cols-2 gap-2.5">
                      {([[CalendarDays, t.readingDays, "1"], [Flame, t.streakLabel, t.oneDay], [Languages, t.translations, String(37 + taps)], [BookOpen, t.booksRead, "0"]] as const).map(([Ic, l, v]) => (
                        <div key={l} className="rounded-2xl border border-[#34315A]/60 bg-[#1D1B33] p-3.5"><div className="flex items-center gap-2"><span className="flex h-8 w-8 items-center justify-center rounded-full bg-[#2E2C66] text-[#A9A6FF]"><Ic size={15} /></span><span className="text-[12px] font-semibold">{l}</span></div><p className="mt-3 text-2xl font-bold">{v}</p></div>
                      ))}
                    </div>
                    <p className="mt-3 text-center text-[11px] text-[#9A97B5]">{t.tapNote}</p>
                  </>
                )}
              </div>

              <div className="flex shrink-0 items-center justify-around border-t border-white/5 bg-[#1D1B33] px-2 py-2">
                {nav.map(([t, l, Ic]) => (
                  <button key={t} type="button" onClick={() => setTab(t)} aria-pressed={tab === t} className={`flex cursor-pointer flex-col items-center gap-0.5 text-[10px] font-bold ${tab === t ? "text-[#A9A6FF]" : "text-[#9A97B5]"}`}>
                    <span className={`flex h-7 w-14 items-center justify-center rounded-full ${tab === t ? "bg-[#2E2C66]" : ""}`}><Ic size={17} /></span>{l}
                  </button>
                ))}
                <span className="flex flex-col items-center gap-0.5 text-[10px] font-bold text-[#9A97B5]/50"><span className="flex h-7 w-14 items-center justify-center"><Settings size={17} /></span>{t.settings}</span>
              </div>
            </>
          )}
        </div>
      </div>
    </div>
  );
}
