"use client";

import { useState } from "react";
import Image from "next/image";

/* Réplica do Psique (D:\projetos\psique\frontend): mesmas telas, classes e textos, com dados fictícios. */

type View = "painel" | "pacientes" | "faturamento";
type Status = "agendada" | "realizada" | "cancelada";
type Appt = { id: number; time: string; nome: string; valor: number; online: boolean; status: Status };
type Pay = { id: number; nome: string; valor: number; venc: string; metodo: string; recibo: string; status: "pendente" | "pago" | "cancelado"; pagoEm?: string };

const NAV: { label: string; n: string; view?: View }[] = [
  { label: "Painel Geral", n: "01", view: "painel" },
  { label: "Pacientes", n: "02", view: "pacientes" },
  { label: "Agenda", n: "03" },
  { label: "Prontuários", n: "04" },
  { label: "Pacotes", n: "05" },
  { label: "Faturamento", n: "06", view: "faturamento" },
];

const PATIENTS = [
  { id: 1, nome: "Mariana Costa", tel: "(11) 90000-0001", email: "mariana@exemplo.com", valor: 180, pend: false, ativo: true, ultima: "15 de dez. de 2026", upd: 5 },
  { id: 2, nome: "Rafael Almeida", tel: "(11) 90000-0002", email: "rafael@exemplo.com", valor: 150, pend: true, ativo: true, ultima: "10 de dez. de 2026", upd: 4 },
  { id: 3, nome: "Beatriz Nunes", tel: "(11) 90000-0003", email: "beatriz@exemplo.com", valor: 200, pend: false, ativo: true, ultima: "18 de dez. de 2026", upd: 6 },
  { id: 4, nome: "Lucas Ferreira", tel: "(11) 90000-0004", email: "lucas@exemplo.com", valor: 180, pend: true, ativo: true, ultima: "3 de dez. de 2026", upd: 3 },
  { id: 5, nome: "Camila Duarte", tel: "(11) 90000-0005", email: "camila@exemplo.com", valor: 160, pend: false, ativo: true, ultima: "Nenhuma registrada", upd: 2 },
  { id: 6, nome: "Thiago Martins", tel: "(11) 90000-0006", email: "thiago@exemplo.com", valor: 180, pend: false, ativo: false, ultima: "21 de out. de 2026", upd: 1 },
];

const APPTS: Record<number, Appt[]> = {
  21: [{ id: 9, time: "16:00", nome: "Lucas Ferreira", valor: 180, online: false, status: "cancelada" }],
  22: [
    { id: 1, time: "09:00", nome: "Mariana Costa", valor: 180, online: false, status: "realizada" },
    { id: 2, time: "10:30", nome: "Rafael Almeida", valor: 150, online: true, status: "agendada" },
    { id: 3, time: "14:00", nome: "Beatriz Nunes", valor: 200, online: false, status: "agendada" },
  ],
  23: [{ id: 4, time: "16:00", nome: "Camila Duarte", valor: 160, online: true, status: "agendada" }],
  28: [{ id: 5, time: "15:30", nome: "Lucas Ferreira", valor: 180, online: false, status: "agendada" }],
};

const PAYS: Pay[] = [
  { id: 1, nome: "Mariana Costa", valor: 180, venc: "22/12/2026", metodo: "Pix", recibo: "REC-2026-0041", status: "pago", pagoEm: "22/12/2026" },
  { id: 2, nome: "Beatriz Nunes", valor: 200, venc: "18/12/2026", metodo: "Cartão", recibo: "REC-2026-0040", status: "pago", pagoEm: "18/12/2026" },
  { id: 3, nome: "Rafael Almeida", valor: 150, venc: "10/12/2026", metodo: "Pix", recibo: "REC-2026-0038", status: "pendente" },
  { id: 4, nome: "Lucas Ferreira", valor: 180, venc: "03/12/2026", metodo: "Pix", recibo: "REC-2026-0035", status: "pendente" },
  { id: 5, nome: "Camila Duarte", valor: 160, venc: "05/12/2026", metodo: "Dinheiro", recibo: "REC-2026-0036", status: "cancelado" },
];

const brl = (n: number) => n.toLocaleString("pt-BR", { style: "currency", currency: "BRL" });
const card = "rounded-[28px] border border-slate-100 bg-white text-slate-950 shadow-[0_18px_50px_rgba(17,24,39,0.08)]";

export default function PsiqueDemo() {
  const [view, setView] = useState<View>("painel");
  const [day, setDay] = useState(22);
  const [appts, setAppts] = useState(APPTS);
  const [pays, setPays] = useState(PAYS);
  const [recibo, setRecibo] = useState<Pay | null>(null);
  const [adding, setAdding] = useState(false);
  const [form, setForm] = useState({ nome: PATIENTS[0].nome, time: "11:00", online: false });
  const [q, setQ] = useState("");
  const [status, setStatus] = useState("todos");
  const [sort, setSort] = useState("recentes");
  const [filtro, setFiltro] = useState("todos");

  const setStatusAppt = (id: number, s: Status) =>
    setAppts((a) => ({ ...a, [day]: a[day].map((x) => (x.id === id ? { ...x, status: s } : x)) }));
  const schedule = () => {
    const p = PATIENTS.find((x) => x.nome === form.nome)!;
    const id = Date.now();
    setAppts((a) => ({ ...a, [day]: [...(a[day] ?? []), { id, time: form.time, nome: p.nome, valor: p.valor, online: form.online, status: "agendada" }] }));
    setAdding(false);
  };
  const pagar = (id: number) => setPays((p) => p.map((x) => (x.id === id ? { ...x, status: "pago", pagoEm: "22/12/2026" } : x)));

  const dayList = [...(appts[day] ?? [])].sort((a, b) => a.time.localeCompare(b.time));
  const pendentes = pays.filter((p) => p.status === "pendente").length;
  const canceladas = Object.values(appts).flat().filter((a) => a.status === "cancelada").length;
  const alerts = [
    pendentes > 0 && { t: "critical", label: "Crítico", msg: `${pendentes} pagamento${pendentes > 1 ? "s" : ""} vencido${pendentes > 1 ? "s" : ""} aguardando recebimento.`, n: pendentes },
    { t: "warning", label: "Atenção", msg: "3 prontuários atrasados para revisão.", n: 3 },
    canceladas > 0 && { t: "info", label: "Info", msg: `${canceladas} consulta${canceladas > 1 ? "s" : ""} cancelada${canceladas > 1 ? "s" : ""} neste mês.`, n: canceladas },
  ].filter(Boolean) as { t: "critical" | "warning" | "info"; label: string; msg: string; n: number }[];
  const tone = { critical: "bg-rose-100 text-rose-700 border-rose-200", warning: "bg-amber-50 text-amber-700 border-amber-200", info: "bg-sky-50 text-sky-700 border-sky-200" };

  const patients = PATIENTS.filter((p) => {
    const s = q.trim().toLowerCase();
    const okQ = !s || p.nome.toLowerCase().includes(s) || p.tel.includes(s) || p.email.includes(s);
    return okQ && (status === "todos" || (status === "ativos" ? p.ativo : !p.ativo));
  }).sort((a, b) => (sort === "nome" ? a.nome.localeCompare(b.nome, "pt-BR") : b.upd - a.upd));

  const shownPays = pays.filter((p) => filtro === "todos" || p.status === filtro);
  const sum = (s: Pay["status"]) => pays.filter((p) => p.status === s).reduce((a, p) => a + p.valor, 0);

  return (
    <div className="relative overflow-hidden rounded-2xl bg-[#f4f7fb] text-slate-900 shadow-2xl">
      <div className="flex h-[600px] flex-col gap-3 p-3 md:flex-row">
        {/* Sidebar */}
        <aside className="flex shrink-0 flex-col rounded-[24px] bg-[#0a1020] p-4 text-white md:w-[200px] md:p-5">
          <div className="flex items-center gap-2.5 md:mb-6">
            <div className="relative grid h-9 w-9 shrink-0 place-items-center rounded-xl bg-gradient-to-br from-[#6d5efc] to-violet-500 shadow-lg shadow-[#6d5efc]/30">
              <svg width="18" height="18" viewBox="0 0 24 24" fill="none" aria-hidden>
                <path d="M12 3C7.03 3 3 7.03 3 12c0 2.39.88 4.57 2.32 6.25" stroke="white" strokeWidth="1.8" strokeLinecap="round" />
                <path d="M12 3c4.97 0 9 4.03 9 9 0 2.39-.88 4.57-2.32 6.25" stroke="white" strokeWidth="1.8" strokeLinecap="round" strokeOpacity=".5" />
                <path d="M8 12c0-2.21 1.79-4 4-4s4 1.79 4 4" stroke="white" strokeWidth="1.8" strokeLinecap="round" strokeOpacity=".75" />
                <circle cx="12" cy="12" r="1.5" fill="white" />
              </svg>
            </div>
            <div className="min-w-0">
              <p className="text-[12px] font-bold leading-tight tracking-[0.18em]"> PSIQUE</p>
              <p className="mt-0.5 text-[9px] uppercase leading-tight tracking-[0.22em] text-white/35">Gestão clínica</p>
            </div>
          </div>
          <nav className="mt-3 flex gap-1.5 overflow-x-auto md:mt-0 md:flex-col md:space-y-1 md:gap-0 md:overflow-visible">
            {NAV.map((l) => {
              const active = l.view === view;
              return (
                <button key={l.n} type="button" disabled={!l.view} onClick={() => l.view && setView(l.view)} title={l.view ? undefined : "Tela disponível no projeto completo"}
                  className={`flex shrink-0 items-center justify-between gap-3 rounded-2xl px-3.5 py-2.5 text-left text-[13px] transition md:w-full ${active ? "bg-white/[.12] text-white" : l.view ? "cursor-pointer text-white/70 hover:bg-white/[.08] hover:text-white" : "cursor-default text-white/35"}`}>
                  <span>{l.label}</span><span className="hidden text-[11px] text-white/35 md:inline">{l.n}</span>
                </button>
              );
            })}
          </nav>
          <div className="mt-auto hidden rounded-[20px] border border-white/10 bg-white/5 p-3 md:block">
            <div className="flex items-center gap-2.5">
              <div className="relative shrink-0">
                <div className="h-11 w-11 overflow-hidden rounded-2xl bg-[#6d5efc]/20 ring-2 ring-white/10">
                  <Image src="/projects/psique/image-mulher-cadastro.png" alt="" width={44} height={44} className="h-full w-full object-cover object-top" />
                </div>
                <span className="absolute -bottom-0.5 -right-0.5 h-2.5 w-2.5 rounded-full border-2 border-[#0a1020] bg-emerald-400" />
              </div>
              <div className="min-w-0"><p className="truncate text-[13px] font-semibold">Clínica</p><p className="truncate text-[11px] text-white/45">Psicólogo</p></div>
            </div>
            <div className="mt-3 rounded-xl border border-white/10 bg-white/[.06] py-1.5 text-center text-[11px] font-medium text-white/60">Sair da conta</div>
          </div>
        </aside>

        {/* Conteúdo */}
        <section className="min-w-0 flex-1 overflow-auto rounded-[24px] bg-white p-4 shadow-[0_18px_50px_rgba(17,24,39,0.08)] md:p-5">
          {view === "painel" && (
            <>
              <header className="flex items-center justify-between gap-4 rounded-3xl bg-[#eef2ff] px-6 py-5">
                <div>
                  <p className="text-xs font-semibold uppercase tracking-[0.28em] text-[#5b4df0]">Painel geral</p>
                  <h2 className="mt-2 text-2xl font-semibold tracking-tight text-slate-950">Gestão clinica de psicologia</h2>
                  <p className="mt-2 text-sm text-slate-500">Bem-vindo de volta, Dr. Julia!</p>
                </div>
                <Image src="/projects/psique/image-btn-home-analises.png" alt="" width={100} height={100} className="hidden shrink-0 sm:block" />
              </header>

              <div className="mt-4 space-y-4">
                <div className={`${card} p-5`}>
                  <p className="text-sm uppercase tracking-[0.22em] text-slate-500">Alertas clínicos</p>
                  <div className="mt-2 flex items-center justify-between">
                    <h3 className="text-xl font-semibold text-slate-950">Pendências críticas</h3>
                    {pendentes > 0 && <span className="flex h-7 w-7 items-center justify-center rounded-full bg-rose-500 text-xs font-bold text-white">1</span>}
                  </div>
                  <div className="mt-4 grid gap-2.5">
                    {alerts.map((a) => (
                      <div key={a.t} className={`flex items-start gap-3 rounded-2xl border px-4 py-3.5 text-sm ${tone[a.t]}`}>
                        <div className="min-w-0 flex-1">
                          <div className="mb-0.5 text-[11px] font-semibold uppercase tracking-wider opacity-70">{a.label}</div>
                          <div className="text-sm leading-snug">{a.msg}</div>
                        </div>
                        <span className={`flex h-6 w-6 shrink-0 items-center justify-center rounded-full border text-xs font-bold ${tone[a.t]}`}>{a.n}</span>
                      </div>
                    ))}
                  </div>
                </div>

                <div className="overflow-hidden rounded-3xl border border-slate-200/80 bg-white shadow-sm">
                  <div className="flex flex-col items-start justify-between gap-3 border-b border-slate-100 p-5 sm:flex-row sm:items-center">
                    <div>
                      <p className="text-xs font-bold uppercase tracking-[0.22em] text-slate-400">Planejamento diário</p>
                      <h3 className="mt-1 text-2xl font-bold text-slate-900">Agenda de Sessões</h3>
                    </div>
                    <div className="flex items-center gap-3">
                      <button type="button" onClick={() => setDay(22)} className="cursor-pointer rounded-xl border border-slate-200 bg-slate-50 px-3 py-2 text-xs font-medium text-slate-600 hover:bg-slate-200/50">Hoje</button>
                      <button type="button" onClick={() => setAdding((v) => !v)} className="cursor-pointer rounded-xl bg-slate-900 px-4 py-2 text-sm font-semibold text-white shadow-md hover:bg-slate-800">+ Nova Sessão</button>
                    </div>
                  </div>

                  {adding && (
                    <div className="flex flex-wrap items-end gap-3 border-b border-slate-100 bg-slate-50 px-5 py-3 text-sm">
                      <label className="text-xs font-semibold text-slate-500">Paciente
                        <select value={form.nome} onChange={(e) => setForm({ ...form, nome: e.target.value })} className="mt-1 block rounded-xl border border-slate-200 bg-white px-3 py-2 text-sm">
                          {PATIENTS.filter((p) => p.ativo).map((p) => <option key={p.id}>{p.nome}</option>)}
                        </select></label>
                      <label className="text-xs font-semibold text-slate-500">Horário
                        <input type="time" value={form.time} onChange={(e) => setForm({ ...form, time: e.target.value })} className="mt-1 block rounded-xl border border-slate-200 bg-white px-3 py-2 text-sm" /></label>
                      <label className="flex items-center gap-2 pb-2 text-xs font-semibold text-slate-500"><input type="checkbox" checked={form.online} onChange={(e) => setForm({ ...form, online: e.target.checked })} /> Online</label>
                      <button type="button" onClick={schedule} className="cursor-pointer rounded-xl bg-emerald-600 px-4 py-2 text-sm font-semibold text-white hover:bg-emerald-700">Agendar para o dia {day}</button>
                    </div>
                  )}

                  <div className="grid gap-4 p-4 lg:grid-cols-[250px_1fr]">
                    <div className="rounded-2xl border border-slate-100 bg-slate-50 p-4">
                      <div className="mb-4 flex items-center justify-between">
                        <span className="text-sm font-semibold capitalize text-slate-700">dezembro de 2026</span>
                        <span className="rounded-full border border-slate-200 bg-white px-2.5 py-0.5 text-xs font-bold text-slate-600 shadow-sm">Dia {day}</span>
                      </div>
                      <div className="grid grid-cols-7 gap-1">
                        {Array.from({ length: 2 }, (_, i) => <span key={`b${i}`} />)}
                        {Array.from({ length: 31 }, (_, i) => i + 1).map((d) => (
                          <button key={d} type="button" onClick={() => setDay(d)} aria-label={`Dia ${d}`} aria-pressed={d === day}
                            className={`flex aspect-square cursor-pointer items-center justify-center rounded-xl text-sm font-medium transition ${d === day ? "bg-slate-900 text-white shadow-sm" : "border border-slate-100 bg-white text-slate-700 hover:border-slate-300"}`}>{d}</button>
                        ))}
                      </div>
                    </div>

                    <div className="rounded-2xl border border-slate-100 bg-slate-50 p-4">
                      <p className="mb-3 text-xs font-bold uppercase tracking-wider text-slate-400">Cronograma do Dia</p>
                      {dayList.length === 0 ? (
                        <div className="flex flex-col items-center py-10 text-center">
                          <p className="text-sm font-medium text-slate-500">Agenda livre.</p>
                          <p className="mt-1 text-xs text-slate-400">Nenhum paciente marcado para esta data.</p>
                        </div>
                      ) : (
                        <div className="space-y-2">
                          {dayList.map((a) => {
                            const real = a.status === "realizada", canc = a.status === "cancelada";
                            return (
                              <div key={a.id} className={`rounded-xl border p-3 shadow-sm transition hover:shadow-md ${canc ? "border-rose-100 bg-rose-50 opacity-75" : real ? "border-emerald-100 bg-white" : "border-slate-200 bg-white"}`}>
                                <div className="flex flex-wrap items-center gap-2">
                                  <span className={`min-w-[44px] text-sm font-bold tabular-nums ${canc ? "text-rose-400 line-through" : "text-slate-900"}`}>{a.time}</span>
                                  <span className="text-slate-200">|</span>
                                  <span className="font-semibold text-slate-800">{a.nome}</span>
                                  <span className={`ml-auto rounded-full px-2.5 py-0.5 text-[10px] font-bold ${real ? "bg-emerald-50 text-emerald-700" : canc ? "bg-rose-50 text-rose-600" : "bg-amber-50 text-amber-700"}`}>{real ? "Realizada" : canc ? "Cancelada" : "Agendada"}</span>
                                </div>
                                <div className="mt-2 flex flex-wrap items-center gap-1.5">
                                  <span className="text-xs text-slate-400">{brl(a.valor)}</span>
                                  <span className="rounded-full border border-slate-100 bg-slate-100 px-2 py-0.5 text-[10px] font-medium text-slate-500">{a.online ? "💻 Online" : "🏢 Presencial"}</span>
                                  <div className="ml-auto flex gap-1.5">
                                    {a.status === "agendada" && (
                                      <>
                                        <button type="button" onClick={() => setStatusAppt(a.id, "realizada")} className="cursor-pointer rounded-lg bg-emerald-600 px-2.5 py-1 text-[11px] font-semibold text-white hover:bg-emerald-700">✓ Realizar</button>
                                        <button type="button" onClick={() => setStatusAppt(a.id, "cancelada")} className="cursor-pointer rounded-lg border border-rose-100 bg-rose-50 px-2.5 py-1 text-[11px] font-semibold text-rose-600 hover:bg-rose-100">✕ Cancelar</button>
                                      </>
                                    )}
                                    {real && <span className="rounded-lg border border-slate-200 bg-slate-50 px-2.5 py-1 text-[11px] font-semibold text-slate-600">Ver prontuário</span>}
                                  </div>
                                </div>
                              </div>
                            );
                          })}
                        </div>
                      )}
                    </div>
                  </div>
                </div>
              </div>
            </>
          )}

          {view === "pacientes" && (
            <div className="grid grid-cols-[minmax(0,1fr)] gap-4">
              <header className="flex items-center justify-between rounded-3xl bg-[#eef2ff] px-6 py-5">
                <div>
                  <p className="text-xs font-semibold uppercase tracking-[0.28em] text-[#5b4df0]">Módulo</p>
                  <h2 className="mt-1 text-2xl font-semibold text-slate-950">Pacientes</h2>
                </div>
                <Image src="/projects/psique/image-btn-home-pacientes.png" alt="" width={90} height={90} className="hidden sm:block" />
              </header>
              <div className="rounded-3xl border border-slate-100 bg-white p-5 shadow-sm">
                <div className="grid gap-3 sm:grid-cols-2">
                  <input value={q} onChange={(e) => setQ(e.target.value)} placeholder="Buscar por nome, telefone ou email..." className="rounded-2xl border border-slate-200 bg-slate-50/50 px-4 py-2.5 text-sm outline-none transition focus:border-slate-400 focus:bg-white" />
                  <select value={status} onChange={(e) => setStatus(e.target.value)} className="cursor-pointer rounded-2xl border border-slate-200 bg-white px-3 py-2.5 text-sm outline-none">
                    <option value="todos">Todos os status</option><option value="ativos">Somente ativos</option><option value="inativos">Somente inativos</option>
                  </select>
                  <select value={sort} onChange={(e) => setSort(e.target.value)} className="cursor-pointer rounded-2xl border border-slate-200 bg-white px-3 py-2.5 text-sm outline-none">
                    <option value="recentes">Mais recentes</option><option value="nome">Nome (A-Z)</option>
                  </select>
                  <div className="self-center px-2 text-xs font-bold uppercase tracking-wider text-slate-400 sm:text-right">{patients.length} Paciente(s)</div>
                </div>
              </div>
              {patients.length === 0 && <div className="rounded-3xl border border-dashed border-slate-200 bg-slate-50/20 py-8 text-center text-sm font-medium text-slate-500">Nenhum paciente encontrado para os filtros atuais.</div>}
              {patients.map((p) => (
                <div key={p.id} className="overflow-hidden rounded-3xl border border-slate-100 bg-white p-6 transition hover:-translate-y-0.5 hover:shadow-md">
                  <div className="text-xl font-bold text-slate-900">{p.nome}</div>
                  <div className="text-xs font-semibold uppercase tracking-wider text-slate-400">Prontuário Código #{p.id}</div>
                  <div className="flex flex-wrap gap-x-6 gap-y-1.5 pt-2 text-sm text-slate-600">
                    <span><strong className="font-medium text-slate-400">Telefone:</strong> {p.tel}</span>
                    <span><strong className="font-medium text-slate-400">Email:</strong> {p.email}</span>
                    <span><strong className="font-medium text-slate-400">Sessão:</strong> {brl(p.valor)}</span>
                    <span><strong className="font-medium text-slate-400">Financeiro:</strong> <span className={p.pend ? "font-semibold text-rose-600" : "font-medium text-emerald-600"}>{p.pend ? "Pendente" : "Em dia"}</span></span>
                    <span className="font-medium text-slate-700"><span className="text-slate-400">Última sessão realizada em:</span> {p.ultima}</span>
                  </div>
                </div>
              ))}
            </div>
          )}

          {view === "faturamento" && (
            <div className="space-y-5 min-w-0">
              <div className="flex items-center justify-between rounded-3xl border border-emerald-50 bg-[#F0FDF4] px-6 py-5">
                <div>
                  <p className="text-xs font-semibold uppercase tracking-[0.25em] text-emerald-400">Módulo</p>
                  <h2 className="mt-1 text-2xl font-semibold text-slate-900">Faturamento &amp; Recibos</h2>
                  <p className="mt-0.5 text-sm capitalize text-slate-500">dezembro de 2026</p>
                </div>
                <Image src="/projects/psique/image-btn-home-pagamentos.png" alt="" width={90} height={90} className="hidden sm:block" />
              </div>
              <div className="grid grid-cols-1 gap-3 sm:grid-cols-3">
                <div className="rounded-2xl border border-emerald-100 bg-emerald-50 p-4"><div className="mb-1 text-xs font-semibold uppercase tracking-wider text-emerald-600">Recebido</div><div className="text-xl font-bold text-emerald-700">{brl(sum("pago"))}</div><div className="mt-1 text-xs text-emerald-600">{pays.filter((p) => p.status === "pago").length} sessão(ões) paga(s)</div></div>
                <div className="rounded-2xl border border-amber-100 bg-amber-50 p-4"><div className="mb-1 text-xs font-semibold uppercase tracking-wider text-amber-600">Pendente</div><div className="text-xl font-bold text-amber-700">{brl(sum("pendente"))}</div><div className="mt-1 text-xs text-amber-600">{pendentes} sessão(ões) pendente(s)</div></div>
                <div className="rounded-2xl border border-slate-100 bg-slate-50 p-4"><div className="mb-1 text-xs font-semibold uppercase tracking-wider text-slate-500">Total de Sessões</div><div className="text-xl font-bold text-slate-700">{pays.length}</div><div className="mt-1 text-xs text-slate-500">{pays.filter((p) => p.status === "pago").length} pagas · {pendentes} pendentes</div></div>
              </div>
              <div className="flex flex-wrap gap-2">
                {["todos", "pendente", "pago", "cancelado"].map((s) => (
                  <button key={s} type="button" onClick={() => setFiltro(s)} className={`cursor-pointer rounded-xl px-4 py-2 text-sm font-medium transition ${filtro === s ? "bg-slate-900 text-white" : "bg-slate-100 text-slate-600 hover:bg-slate-200"}`}>{s === "todos" ? "Todos" : s[0].toUpperCase() + s.slice(1)}</button>
                ))}
              </div>
              <div className="grid gap-3">
                {shownPays.map((p) => (
                  <div key={p.id} className="flex flex-col justify-between gap-3 rounded-2xl border border-slate-100 bg-white p-4 shadow-sm transition hover:shadow-md sm:flex-row sm:items-center">
                    <div>
                      <div className="font-semibold text-slate-800">{p.nome}</div>
                      <div className="mt-0.5 text-xs text-slate-500">Sessão de psicoterapia · Venc. {p.venc} · {p.metodo}</div>
                      <div className="mt-0.5 text-[11px] text-slate-400">Recibo: {p.recibo}</div>
                    </div>
                    <div className="flex items-center gap-3">
                      <div className="text-right">
                        <div className="text-lg font-bold text-slate-800">{brl(p.valor)}</div>
                        <span className={`inline-block rounded-full px-2.5 py-0.5 text-xs font-semibold ${p.status === "pago" ? "bg-emerald-100 text-emerald-800" : p.status === "pendente" ? "bg-amber-100 text-amber-800" : "bg-rose-100 text-rose-700"}`}>{p.status[0].toUpperCase() + p.status.slice(1)}</span>
                      </div>
                      <div className="flex flex-col gap-1.5">
                        {p.status === "pendente" && <button type="button" onClick={() => pagar(p.id)} className="cursor-pointer whitespace-nowrap rounded-lg border border-emerald-200 bg-emerald-50 px-3 py-1.5 text-xs font-semibold text-emerald-700 hover:bg-emerald-100">Marcar Pago</button>}
                        <button type="button" onClick={() => setRecibo(p)} className="cursor-pointer rounded-lg border border-slate-200 bg-slate-50 px-3 py-1.5 text-xs font-semibold text-slate-600 hover:bg-slate-100">Ver Recibo</button>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}
        </section>
      </div>

      {recibo && (
        <div className="absolute inset-0 z-10 flex items-center justify-center bg-slate-900/40 p-4 backdrop-blur-sm">
          <div className="w-full max-w-sm rounded-3xl bg-white p-7 shadow-2xl">
            <div className="mb-5 border-b border-slate-100 pb-5 text-center">
              <div className="text-xl font-bold tracking-widest"> PSIQUE</div>
              <div className="mt-1 text-xs uppercase tracking-widest text-slate-400">Recibo de Pagamento</div>
              <div className="mt-1 text-sm text-slate-500">{recibo.recibo}</div>
            </div>
            <div className="space-y-2.5 text-sm">
              {[["Paciente", recibo.nome], ["Descrição", "Sessão de Psicoterapia"], ["Vencimento", recibo.venc], ...(recibo.pagoEm ? [["Data Pagamento", recibo.pagoEm]] : []), ["Método", recibo.metodo]].map(([l, v]) => (
                <div key={l} className="flex justify-between"><span className="text-slate-500">{l}</span><span className="font-medium text-slate-800">{v}</span></div>
              ))}
            </div>
            <div className="mt-5 rounded-2xl bg-emerald-50 p-4 text-center">
              <div className="text-2xl font-bold text-emerald-700">{brl(recibo.valor)}</div>
              <div className="mt-1 text-xs uppercase tracking-wider text-emerald-600">{recibo.status[0].toUpperCase() + recibo.status.slice(1)}</div>
            </div>
            <button type="button" onClick={() => setRecibo(null)} className="mt-5 w-full cursor-pointer rounded-xl border border-slate-200 py-2.5 text-sm font-medium text-slate-600 hover:bg-slate-50">Fechar</button>
          </div>
        </div>
      )}
    </div>
  );
}
