"use client";

import { useState } from "react";
import {
  LayoutDashboard, Receipt, CalendarClock, PiggyBank, CreditCard, Landmark, Tags, PieChart as PieIcon, User,
  ChevronLeft, ChevronRight, Calendar, ArrowUpCircle, ArrowDownCircle, DollarSign, Bell, AlertCircle, CheckCircle2, Clock, Search, Wallet,
} from "lucide-react";
import { ym, resumoMes, type Tipo, type Lanc, type Conta } from "./finance-calc";

/* Réplica do FinanceVM (D:\projetos\Frontend_Finances): mesmas telas, classes e cálculos, com dados fictícios. */

type View = "painel" | "lancamentos";

const HOJE = "2026-12-22";
const MESES = ["Janeiro", "Fevereiro", "Março", "Abril", "Maio", "Junho", "Julho", "Agosto", "Setembro", "Outubro", "Novembro", "Dezembro"];
const CORES = ["#3b82f6", "#ef4444", "#f59e0b", "#10b981", "#8b5cf6", "#ec4899", "#64748b"];
const CATS = ["Moradia", "Mercado", "Transporte", "Lazer", "Saúde", "Salário"];

const NAV: { label: string; icon: typeof Receipt; view?: View }[] = [
  { label: "Painel Geral", icon: LayoutDashboard, view: "painel" },
  { label: "Movimentações", icon: Receipt, view: "lancamentos" },
  { label: "Compromissos", icon: CalendarClock },
  { label: "Investimentos", icon: PiggyBank },
  { label: "Meus Cartões", icon: CreditCard },
  { label: "Instituições", icon: Landmark },
  { label: "Categorias", icon: Tags },
  { label: "Análise Mensal", icon: PieIcon },
  { label: "Minha Conta", icon: User },
];

const L0: Lanc[] = [
  { id: 1, tipo: "entrada", valor: 6800, data: "2026-11-05", desc: "Salário", cat: "Salário" },
  { id: 2, tipo: "saida", valor: 1850, data: "2026-11-08", desc: "Aluguel", cat: "Moradia" },
  { id: 3, tipo: "saida", valor: 640, data: "2026-11-14", desc: "Supermercado", cat: "Mercado" },
  { id: 4, tipo: "credito", valor: 420, data: "2026-11-20", desc: "Streaming e apps", cat: "Lazer" },
  { id: 5, tipo: "entrada", valor: 6800, data: "2026-12-05", desc: "Salário", cat: "Salário" },
  { id: 6, tipo: "entrada", valor: 900, data: "2026-12-12", desc: "Projeto freelance", cat: "Salário" },
  { id: 7, tipo: "saida", valor: 1850, data: "2026-12-08", desc: "Aluguel", cat: "Moradia" },
  { id: 8, tipo: "saida", valor: 720, data: "2026-12-10", desc: "Supermercado", cat: "Mercado" },
  { id: 9, tipo: "saida", valor: 260, data: "2026-12-14", desc: "Combustível", cat: "Transporte" },
  { id: 10, tipo: "credito", valor: 980, data: "2026-12-18", desc: "Fatura do cartão", cat: "Lazer" },
  { id: 11, tipo: "saida", valor: 190, data: "2026-12-19", desc: "Farmácia", cat: "Saúde" },
];
const C0: Conta[] = [
  { id: 1, desc: "Internet", valor: 119.9, venc: "2026-12-20", pago: false },
  { id: 2, desc: "Energia elétrica", valor: 214.5, venc: "2026-12-22", pago: false },
  { id: 3, desc: "Seguro do carro", valor: 310, venc: "2026-12-27", pago: false },
  { id: 4, desc: "Condomínio", valor: 480, venc: "2026-12-30", pago: false },
];

const brl = (n: number) => new Intl.NumberFormat("pt-BR", { style: "currency", currency: "BRL" }).format(n);
const key = (y: number, m: number) => `${y}-${String(m).padStart(2, "0")}`;

function MonthNav({ mes, go, compact }: { mes: { y: number; m: number }; go: (d: number) => void; compact?: boolean }) {
  return (
    <div className="flex w-full items-center justify-between rounded-xl border border-slate-200 bg-white p-1 shadow-sm md:w-auto">
      <button type="button" aria-label="Mês anterior" onClick={() => go(-1)} className="cursor-pointer rounded-lg p-2 text-slate-600 transition hover:bg-slate-100"><ChevronLeft size={compact ? 18 : 20} /></button>
      <div className="flex min-w-[150px] items-center justify-center gap-2 px-4 font-semibold text-slate-700"><Calendar size={16} className="text-blue-500" /><span>{MESES[mes.m - 1]} {mes.y}</span></div>
      <button type="button" aria-label="Próximo mês" onClick={() => go(1)} className="cursor-pointer rounded-lg p-2 text-slate-600 transition hover:bg-slate-100"><ChevronRight size={compact ? 18 : 20} /></button>
    </div>
  );
}

export default function FinanceDemo() {
  const [view, setView] = useState<View>("painel");
  const [mes, setMes] = useState({ y: 2026, m: 12 });
  const [lanc, setLanc] = useState(L0);
  const [contas, setContas] = useState(C0);
  const [busca, setBusca] = useState("");
  const [form, setForm] = useState({ desc: "", valor: "", tipo: "saida" as Tipo, cat: "Mercado" });

  const k = key(mes.y, mes.m);
  const go = (d: number) => setMes((s) => { const n = s.m + d; return n < 1 ? { y: s.y - 1, m: 12 } : n > 12 ? { y: s.y + 1, m: 1 } : { y: s.y, m: n }; });
  const { doMes, entradas, saidas, credito, saldo, pendMes, projetado, pct } = resumoMes(lanc, contas, k);
  const pendentes = contas.filter((c) => !c.pago);
  const atrasadas = pendentes.filter((c) => c.venc < HOJE), hoje = pendentes.filter((c) => c.venc === HOJE), proximas = pendentes.filter((c) => c.venc > HOJE).slice(0, 3);

  const porCat = Object.entries(doMes.filter((l) => l.tipo !== "entrada").reduce<Record<string, number>>((a, l) => ({ ...a, [l.cat]: (a[l.cat] ?? 0) + l.valor }), {})).sort((a, b) => b[1] - a[1]);
  const totalGasto = porCat.reduce((a, [, v]) => a + v, 0);
  const R = 62, CIRC = 2 * Math.PI * R;

  const pagar = (id: number) => setContas((c) => c.map((x) => (x.id === id ? { ...x, pago: true } : x)));
  const add = () => {
    const v = parseFloat(form.valor.replace(",", "."));
    if (!form.desc.trim() || !(v > 0)) return;
    setLanc((l) => [...l, { id: Date.now(), tipo: form.tipo, valor: v, data: `${k}-${k === ym(HOJE) ? "22" : "15"}`, desc: form.desc.trim(), cat: form.tipo === "entrada" ? "Salário" : form.cat }]);
    setForm({ ...form, desc: "", valor: "" });
  };
  const tabela = [...doMes].filter((l) => l.desc.toLowerCase().includes(busca.toLowerCase())).sort((a, b) => b.data.localeCompare(a.data));


  return (
    <div className="overflow-hidden rounded-2xl bg-slate-50 text-slate-900 shadow-2xl">
      <div className="flex h-[600px] flex-col md:flex-row">
        <aside className="flex shrink-0 flex-col bg-slate-950 text-white md:w-[210px] md:border-r md:border-white/5">
          <div className="px-5 pb-2 pt-4 text-xl font-black italic tracking-tighter md:p-6">FINANCE<span className="text-emerald-500">VM</span></div>
          <nav className="flex gap-1 overflow-x-auto px-3 pb-3 md:flex-1 md:flex-col md:gap-1.5 md:overflow-y-auto md:px-3 md:pb-0">
            {NAV.map((l) => {
              const active = l.view === view;
              return (
                <button key={l.label} type="button" disabled={!l.view} onClick={() => l.view && setView(l.view)} title={l.view ? undefined : "Tela disponível no projeto completo"}
                  className={`group flex shrink-0 items-center justify-between rounded-xl px-3 py-2.5 text-left text-[13px] font-semibold transition-all ${active ? "border border-emerald-500/20 bg-emerald-600/10 text-emerald-400" : l.view ? "cursor-pointer text-slate-400 hover:bg-white/5 hover:text-slate-100" : "cursor-default text-slate-600"}`}>
                  <span className="flex items-center gap-2.5"><l.icon size={16} className={active ? "text-emerald-400" : "text-slate-500"} />{l.label}</span>
                  {active && <span className="hidden h-1.5 w-1.5 rounded-full bg-emerald-500 shadow-[0_0_8px_rgba(16,185,129,0.6)] md:block" />}
                </button>
              );
            })}
          </nav>
          <div className="mt-auto hidden space-y-3 p-3 md:block">
            <div className="flex items-center justify-between rounded-2xl border border-emerald-500/10 bg-emerald-500/5 px-3 py-2.5">
              <span className="flex items-center gap-2 text-emerald-500"><Wallet size={13} /><span className="text-[10px] font-black uppercase tracking-widest">Sessão Segura</span></span>
              <span className="h-2 w-2 animate-pulse rounded-full bg-emerald-500" />
            </div>
            <div className="flex items-center gap-2.5 rounded-2xl border border-white/5 bg-slate-900/50 p-2.5">
              <div className="flex h-9 w-9 items-center justify-center rounded-full border border-white/10 bg-slate-800"><User size={20} className="text-slate-600" /></div>
              <div className="min-w-0"><p className="truncate text-sm font-bold">Titular</p><p className="text-[10px] font-bold uppercase tracking-tight text-slate-500">Configurações ›</p></div>
            </div>
          </div>
        </aside>

        <main className="min-w-0 flex-1 overflow-y-auto p-4 md:p-6">
          {view === "painel" && (
            <div className="mx-auto max-w-5xl space-y-5">
              <div className="flex flex-col justify-between gap-3 md:flex-row md:items-end">
                <div><h2 className="mb-1 text-2xl font-bold text-slate-800">Visão Geral</h2><p className="text-sm text-slate-500">Acompanhe o resumo das suas finanças e investimentos.</p></div>
                <MonthNav mes={mes} go={go} />
              </div>

              <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                <div className={`rounded-2xl border bg-white p-5 shadow-sm ${projetado >= 0 ? "border-blue-200" : "border-red-200"}`}>
                  <div className="mb-2 flex items-start justify-between">
                    <p className="text-sm font-semibold uppercase tracking-wider text-slate-500">Saldo Líquido Atual</p>
                    <div className={`rounded-xl p-2 ${saldo >= 0 ? "bg-blue-100 text-blue-600" : "bg-red-100 text-red-600"}`}><DollarSign size={22} /></div>
                  </div>
                  <h3 className={`mb-4 text-3xl font-bold ${saldo >= 0 ? "text-slate-800" : "text-red-600"}`}>{brl(saldo)}</h3>
                  <div className="rounded-xl border border-slate-100 bg-slate-50 p-3">
                    <div className="mb-1.5 flex justify-between text-xs font-medium text-slate-500"><span>Projeção fim do mês:</span><span className={`font-bold ${projetado >= 0 ? "text-blue-600" : "text-red-600"}`}>{brl(projetado)}</span></div>
                    <div className="flex h-1.5 w-full overflow-hidden rounded-full bg-slate-200"><div className="h-full rounded-l-full bg-blue-500 transition-all" style={{ width: `${100 - pct}%` }} /><div className="h-full bg-red-400 transition-all" style={{ width: `${pct}%` }} /></div>
                    <p className="mt-1.5 text-right text-[10px] text-slate-400">Descontando {brl(pendMes)} em contas</p>
                  </div>
                </div>
                <div className="relative overflow-hidden rounded-2xl border border-purple-800 bg-gradient-to-br from-purple-700 to-purple-900 p-5 text-white shadow-md">
                  <div className="absolute -right-6 -top-6 opacity-10"><PiggyBank size={120} /></div>
                  <div className="relative z-10">
                    <p className="mb-2 text-sm font-semibold uppercase tracking-wider text-purple-200">Reserva em Caixinhas</p>
                    <h3 className="mb-4 text-3xl font-bold">{brl(4200)}</h3>
                    <div className="rounded-xl border border-purple-500/20 bg-purple-950/30 p-3 backdrop-blur-sm">
                      <div className="mb-1 flex justify-between text-xs font-medium text-purple-100"><span>Metas Ativas:</span><span className="font-bold">2 Caixinhas</span></div>
                      <div className="flex justify-between text-xs font-medium text-purple-100"><span>Patrimônio Total:</span><span className="font-bold">{brl(saldo + 4200)}</span></div>
                    </div>
                  </div>
                </div>
              </div>

              <div className="grid grid-cols-1 gap-4 sm:grid-cols-3">
                {([["Entradas", entradas, ArrowUpCircle, "emerald"], ["Saídas Físicas", saidas, ArrowDownCircle, "red"], ["Cartão de Crédito", credito, CreditCard, "orange"]] as const).map(([l, v, Ic, c]) => (
                  <div key={l} className={`group flex items-center justify-between rounded-xl border border-slate-200 bg-white p-4 shadow-sm transition ${c === "emerald" ? "hover:border-emerald-200" : c === "red" ? "hover:border-red-200" : "hover:border-orange-200"}`}>
                    <div><p className="mb-1 text-xs font-medium uppercase tracking-wider text-slate-500">{l}</p><h3 className="text-lg font-bold text-slate-800">{brl(v)}</h3></div>
                    <div className={`flex h-10 w-10 items-center justify-center rounded-full ${c === "emerald" ? "bg-emerald-50 text-emerald-500" : c === "red" ? "bg-red-50 text-red-500" : "bg-orange-50 text-orange-500"}`}><Ic size={20} /></div>
                  </div>
                ))}
              </div>

              <div className="grid grid-cols-1 gap-5">
                <div className="flex flex-col rounded-2xl border border-slate-200 bg-white p-5 shadow-sm">
                  <div className="mb-4 flex items-center justify-between border-b border-slate-100 pb-3"><h2 className="flex items-center gap-2 font-semibold text-slate-800"><Bell className="text-amber-500" size={18} /> Alertas de Pagamento</h2></div>
                  <div className="flex-1 space-y-2.5">
                    {pendentes.length === 0 && <div className="py-6 text-center text-slate-400"><CheckCircle2 className="mx-auto mb-2 text-emerald-400/50" size={36} /><p className="text-sm">Nenhuma conta pendente!</p></div>}
                    {atrasadas.map((c) => (
                      <div key={c.id} className="flex items-center justify-between rounded-xl border border-red-100 bg-red-50 p-2.5">
                        <div className="flex items-center gap-2.5"><div className="rounded-lg bg-red-100 p-1.5 text-red-500"><AlertCircle size={16} /></div><div><p className="text-xs font-bold text-red-900">{c.desc}</p><p className="text-[11px] font-medium text-red-600">Atrasada • {brl(c.valor)}</p></div></div>
                        <button type="button" aria-label={`Marcar ${c.desc} como paga`} onClick={() => pagar(c.id)} className="cursor-pointer rounded-lg p-1.5 text-red-400 transition hover:bg-emerald-50 hover:text-emerald-600"><CheckCircle2 size={20} /></button>
                      </div>
                    ))}
                    {hoje.map((c) => (
                      <div key={c.id} className="flex items-center justify-between rounded-xl border border-amber-100 bg-amber-50 p-2.5">
                        <div className="flex items-center gap-2.5"><div className="rounded-lg bg-amber-100 p-1.5 text-amber-600"><Clock size={16} /></div><div><p className="text-xs font-bold text-amber-900">{c.desc}</p><p className="text-[11px] font-medium text-amber-700">Vence Hoje • {brl(c.valor)}</p></div></div>
                        <button type="button" aria-label={`Marcar ${c.desc} como paga`} onClick={() => pagar(c.id)} className="cursor-pointer rounded-lg p-1.5 text-amber-500 transition hover:bg-emerald-50 hover:text-emerald-600"><CheckCircle2 size={20} /></button>
                      </div>
                    ))}
                    {proximas.map((c) => (
                      <div key={c.id} className="flex items-center justify-between rounded-xl border border-slate-200 bg-white p-2.5 transition hover:border-blue-200">
                        <div className="pl-1"><p className="text-xs font-semibold text-slate-700">{c.desc}</p><p className="text-[11px] font-medium text-slate-500">Dia {c.venc.slice(8)}/{c.venc.slice(5, 7)} • {brl(c.valor)}</p></div>
                        <button type="button" aria-label={`Marcar ${c.desc} como paga`} onClick={() => pagar(c.id)} className="cursor-pointer rounded-lg p-1.5 text-slate-300 transition hover:bg-emerald-50 hover:text-emerald-600"><CheckCircle2 size={20} /></button>
                      </div>
                    ))}
                  </div>
                </div>

                <div className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm">
                  <h2 className="mb-4 border-b border-slate-100 pb-3 font-semibold text-slate-800">Distribuição de Gastos</h2>
                  {porCat.length === 0 ? <p className="py-10 text-center text-sm text-slate-500">Nenhum gasto registrado neste mês.</p> : (
                    <svg viewBox="0 0 200 200" className="mx-auto h-52 w-52" role="img" aria-label="Distribuição de gastos por categoria">
                      {porCat.map(([n, v], i) => {
                        const len = (v / totalGasto) * CIRC, off = (porCat.slice(0, i).reduce((a, [, x]) => a + x, 0) / totalGasto) * CIRC;
                        return <circle key={n} cx="100" cy="100" r={R} fill="none" stroke={CORES[i % CORES.length]} strokeWidth="26" strokeDasharray={`${Math.max(0, len - 3)} ${CIRC}`} strokeDashoffset={-off} transform="rotate(-90 100 100)"><title>{`${n}: ${brl(v)}`}</title></circle>;
                      })}
                    </svg>
                  )}
                </div>

                <div className="flex flex-col rounded-2xl border border-slate-200 bg-white p-5 shadow-sm">
                  <h2 className="mb-4 border-b border-slate-100 pb-3 font-semibold text-slate-800">Top 5 Despesas</h2>
                  <div className="flex-1 space-y-2">
                    {porCat.length === 0 && <p className="py-8 text-center text-sm text-slate-500">Sem dados disponíveis.</p>}
                    {porCat.slice(0, 5).map(([n, v], i) => (
                      <div key={n} className="flex items-center justify-between rounded-xl p-2.5 transition hover:bg-slate-50">
                        <div className="flex items-center gap-3"><div className="flex h-8 w-8 items-center justify-center rounded-full text-xs font-bold text-white" style={{ backgroundColor: CORES[i % CORES.length] }}>{i + 1}º</div><span className="text-sm font-medium text-slate-700">{n}</span></div>
                        <span className="text-sm font-bold text-slate-800">{brl(v)}</span>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            </div>
          )}

          {view === "lancamentos" && (
            <div className="mx-auto min-w-0 max-w-5xl pb-6">
              <div className="mb-6 flex items-center gap-3"><div className="rounded-lg bg-blue-50 p-2 text-blue-600"><Receipt size={26} /></div><h2 className="text-2xl font-bold text-slate-800">Lançamentos</h2></div>
              <div className="mb-6 rounded-xl border border-slate-200 bg-white p-5 shadow-sm">
                <h2 className="mb-3 text-lg font-semibold text-slate-800">Novo Lançamento</h2>
                <div className="grid grid-cols-[minmax(0,1fr)] gap-3 sm:grid-cols-2">
                  <input value={form.desc} onChange={(e) => setForm({ ...form, desc: e.target.value })} placeholder="Ex: Mercado, Salário..." className="rounded-lg border border-slate-300 px-3 py-2 text-sm outline-none focus:border-blue-500" />
                  <input value={form.valor} onChange={(e) => setForm({ ...form, valor: e.target.value })} inputMode="decimal" placeholder="Valor (R$)" className="rounded-lg border border-slate-300 px-3 py-2 text-sm outline-none focus:border-blue-500" />
                  <select value={form.tipo} onChange={(e) => setForm({ ...form, tipo: e.target.value as Tipo })} className="cursor-pointer rounded-lg border border-slate-300 bg-white px-3 py-2 text-sm"><option value="entrada">Entrada</option><option value="saida">Saída</option><option value="credito">Cartão de crédito</option></select>
                  <select value={form.cat} onChange={(e) => setForm({ ...form, cat: e.target.value })} disabled={form.tipo === "entrada"} className="cursor-pointer rounded-lg border border-slate-300 bg-white px-3 py-2 text-sm disabled:opacity-50">{CATS.filter((c) => c !== "Salário").map((c) => <option key={c}>{c}</option>)}</select>
                  <button type="button" onClick={add} className="cursor-pointer rounded-lg bg-blue-600 px-5 py-2 text-sm font-semibold text-white shadow-sm transition hover:bg-blue-700">Salvar</button>
                </div>
              </div>
              <div className="overflow-hidden rounded-xl border border-slate-200 bg-white shadow-sm">
                <div className="flex flex-col items-center justify-between gap-3 border-b border-slate-200 bg-slate-50 p-4 md:flex-row">
                  <div className="flex w-full items-center rounded-lg border border-slate-200 bg-white px-3 py-2 md:w-72"><Search size={18} className="mr-2 text-slate-400" /><input value={busca} onChange={(e) => setBusca(e.target.value)} placeholder="Buscar lançamento..." className="w-full bg-transparent text-sm outline-none" /></div>
                  <MonthNav mes={mes} go={go} compact />
                </div>
                <div className="overflow-x-auto">
                  <table className="w-full min-w-[480px] text-left text-xs md:text-sm">
                    <thead className="border-b border-slate-200 bg-white text-slate-500"><tr><th className="px-4 py-3 font-semibold">Data</th><th className="px-4 py-3 font-semibold">Descrição</th><th className="px-4 py-3 font-semibold">Categoria / Origem</th><th className="px-4 py-3 text-right font-semibold">Valor</th></tr></thead>
                    <tbody>
                      {tabela.length === 0 && <tr><td colSpan={4} className="p-8 text-center text-slate-500">{busca ? "Nenhum resultado encontrado para a sua busca." : "Nenhum lançamento registrado neste mês."}</td></tr>}
                      {tabela.map((l) => (
                        <tr key={l.id} className="border-b border-slate-100 transition hover:bg-slate-50">
                          <td className="whitespace-nowrap px-4 py-3 text-slate-500">{l.data.slice(8)}/{l.data.slice(5, 7)}/{l.data.slice(0, 4)}</td>
                          <td className="px-4 py-3 font-medium text-slate-800"><span className="flex items-center gap-2">{l.tipo === "entrada" ? <ArrowUpCircle size={16} className="shrink-0 text-emerald-500" /> : l.tipo === "credito" ? <CreditCard size={16} className="shrink-0 text-orange-500" /> : <ArrowDownCircle size={16} className="shrink-0 text-red-500" />}{l.desc}</span></td>
                          <td className="px-4 py-3"><span className="whitespace-nowrap rounded-md bg-slate-100 px-2 py-1 text-[10px] font-medium text-slate-600 md:text-xs">{l.cat}</span></td>
                          <td className={`whitespace-nowrap px-4 py-3 text-right font-bold ${l.tipo === "entrada" ? "text-emerald-600" : "text-slate-800"}`}>{l.tipo === "entrada" ? "+" : "-"}{brl(l.valor)}</td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              </div>
            </div>
          )}
        </main>
      </div>
    </div>
  );
}
