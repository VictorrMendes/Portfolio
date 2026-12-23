"use client";

import { useState } from "react";
import {
  LayoutDashboard, Receipt, CalendarClock, PiggyBank, CreditCard, Landmark, Tags, PieChart as PieIcon, User,
  Menu, X, ChevronLeft, ChevronRight, Calendar, ArrowUpCircle, ArrowDownCircle, DollarSign, Bell, AlertCircle, CheckCircle2, Clock, Search, Wallet,
} from "lucide-react";
import { ym, resumoMes, type Tipo, type Lanc, type Conta } from "./finance-calc";
import { LANG_TAG, type Lang } from "@/lib/i18n";

/* Réplica do FinanceVM (D:\projetos\Frontend_Finances): mesmas telas, classes e cálculos, com dados fictícios. */

const HOJE = "2026-12-22";
const CORES = ["#3b82f6", "#ef4444", "#f59e0b", "#10b981", "#8b5cf6", "#ec4899", "#64748b"];
const CATS = ["Moradia", "Mercado", "Transporte", "Lazer", "Saúde", "Salário"]; // chaves internas (a lógica usa "Salário"); o rótulo vem de t.cats

const pt = {
  months: ["Janeiro", "Fevereiro", "Março", "Abril", "Maio", "Junho", "Julho", "Agosto", "Setembro", "Outubro", "Novembro", "Dezembro"],
  cats: { Moradia: "Moradia", Mercado: "Mercado", Transporte: "Transporte", Lazer: "Lazer", Saúde: "Saúde", Salário: "Salário" } as Record<string, string>,
  nav: ["Painel Geral", "Movimentações", "Compromissos", "Investimentos", "Meus Cartões", "Instituições", "Categorias", "Análise Mensal", "Minha Conta"],
  soon: "Tela disponível no projeto completo",
  descs: { salary: "Salário", rent: "Aluguel", groceries: "Supermercado", streaming: "Streaming e apps", freelance: "Projeto freelance", fuel: "Combustível", card: "Fatura do cartão", pharmacy: "Farmácia" },
  bills: { internet: "Internet", power: "Energia elétrica", insurance: "Seguro do carro", condo: "Condomínio" },
  prev: "Mês anterior", next: "Próximo mês",
  secure: "Sessão Segura", holder: "Titular", settings: "Configurações ›",
  overview: "Visão Geral", overviewSub: "Acompanhe o resumo das suas finanças e investimentos.",
  netBalance: "Saldo Líquido Atual", projection: "Projeção fim do mês:", discounting: (v: string) => `Descontando ${v} em contas`,
  pots: "Reserva em Caixinhas", activeGoals: "Metas Ativas:", potsCount: "2 Caixinhas", netWorth: "Patrimônio Total:",
  income: "Entradas", cashOut: "Saídas Físicas", creditCard: "Cartão de Crédito",
  alerts: "Alertas de Pagamento", noPending: "Nenhuma conta pendente!", markPaid: (d: string) => `Marcar ${d} como paga`,
  overdue: "Atrasada", dueToday: "Vence Hoje", dueOn: (iso: string, f: (i: string) => string) => `Dia ${f(iso)}`,
  distribution: "Distribuição de Gastos", distributionAria: "Distribuição de gastos por categoria", noSpend: "Nenhum gasto registrado neste mês.",
  top5: "Top 5 Despesas", noData: "Sem dados disponíveis.", ordinal: (i: number) => `${i}º`,
  entriesTitle: "Lançamentos", newEntry: "Novo Lançamento", descPh: "Ex: Mercado, Salário...", amountPh: "Valor (R$)",
  typeOpts: { entrada: "Entrada", saida: "Saída", credito: "Cartão de crédito" } as Record<string, string>, save: "Salvar",
  searchPh: "Buscar lançamento...", th: ["Data", "Descrição", "Categoria / Origem", "Valor"],
  noResults: "Nenhum resultado encontrado para a sua busca.", noEntries: "Nenhum lançamento registrado neste mês.",
};
const en: typeof pt = {
  months: ["January", "February", "March", "April", "May", "June", "July", "August", "September", "October", "November", "December"],
  cats: { Moradia: "Housing", Mercado: "Groceries", Transporte: "Transport", Lazer: "Leisure", Saúde: "Health", Salário: "Salary" },
  nav: ["Dashboard", "Transactions", "Bills", "Investments", "My Cards", "Institutions", "Categories", "Monthly Analysis", "My Account"],
  soon: "Screen available in the full project",
  descs: { salary: "Salary", rent: "Rent", groceries: "Supermarket", streaming: "Streaming and apps", freelance: "Freelance project", fuel: "Fuel", card: "Credit card bill", pharmacy: "Pharmacy" },
  bills: { internet: "Internet", power: "Electricity", insurance: "Car insurance", condo: "Building fees" },
  prev: "Previous month", next: "Next month",
  secure: "Secure Session", holder: "Account holder", settings: "Settings ›",
  overview: "Overview", overviewSub: "Follow the summary of your finances and investments.",
  netBalance: "Current Net Balance", projection: "End-of-month projection:", discounting: (v) => `Deducting ${v} in bills`,
  pots: "Savings Pots", activeGoals: "Active Goals:", potsCount: "2 Pots", netWorth: "Total Net Worth:",
  income: "Income", cashOut: "Cash Expenses", creditCard: "Credit Card",
  alerts: "Payment Alerts", noPending: "No pending bills!", markPaid: (d) => `Mark ${d} as paid`,
  overdue: "Overdue", dueToday: "Due Today", dueOn: (iso, f) => `Due ${f(iso)}`,
  distribution: "Spending Breakdown", distributionAria: "Spending breakdown by category", noSpend: "No spending recorded this month.",
  top5: "Top 5 Expenses", noData: "No data available.", ordinal: (i) => `#${i}`,
  entriesTitle: "Transactions", newEntry: "New Transaction", descPh: "E.g. Groceries, Salary...", amountPh: "Amount (R$)",
  typeOpts: { entrada: "Income", saida: "Expense", credito: "Credit card" }, save: "Save",
  searchPh: "Search transactions...", th: ["Date", "Description", "Category / Source", "Amount"],
  noResults: "No results found for your search.", noEntries: "No transactions recorded this month.",
};
const T = { pt, en };

type View = "painel" | "lancamentos";
const NAV_META: { icon: typeof Receipt; view?: View }[] = [
  { icon: LayoutDashboard, view: "painel" }, { icon: Receipt, view: "lancamentos" }, { icon: CalendarClock }, { icon: PiggyBank }, { icon: CreditCard },
  { icon: Landmark }, { icon: Tags }, { icon: PieIcon }, { icon: User },
];

const seedLanc = (d: typeof pt.descs): Lanc[] => [
  { id: 1, tipo: "entrada", valor: 6800, data: "2026-11-05", desc: d.salary, cat: "Salário" },
  { id: 2, tipo: "saida", valor: 1850, data: "2026-11-08", desc: d.rent, cat: "Moradia" },
  { id: 3, tipo: "saida", valor: 640, data: "2026-11-14", desc: d.groceries, cat: "Mercado" },
  { id: 4, tipo: "credito", valor: 420, data: "2026-11-20", desc: d.streaming, cat: "Lazer" },
  { id: 5, tipo: "entrada", valor: 6800, data: "2026-12-05", desc: d.salary, cat: "Salário" },
  { id: 6, tipo: "entrada", valor: 900, data: "2026-12-12", desc: d.freelance, cat: "Salário" },
  { id: 7, tipo: "saida", valor: 1850, data: "2026-12-08", desc: d.rent, cat: "Moradia" },
  { id: 8, tipo: "saida", valor: 720, data: "2026-12-10", desc: d.groceries, cat: "Mercado" },
  { id: 9, tipo: "saida", valor: 260, data: "2026-12-14", desc: d.fuel, cat: "Transporte" },
  { id: 10, tipo: "credito", valor: 980, data: "2026-12-18", desc: d.card, cat: "Lazer" },
  { id: 11, tipo: "saida", valor: 190, data: "2026-12-19", desc: d.pharmacy, cat: "Saúde" },
];
const seedContas = (b: typeof pt.bills): Conta[] => [
  { id: 1, desc: b.internet, valor: 119.9, venc: "2026-12-20", pago: false },
  { id: 2, desc: b.power, valor: 214.5, venc: "2026-12-22", pago: false },
  { id: 3, desc: b.insurance, valor: 310, venc: "2026-12-27", pago: false },
  { id: 4, desc: b.condo, valor: 480, venc: "2026-12-30", pago: false },
];

const key = (y: number, m: number) => `${y}-${String(m).padStart(2, "0")}`;

function MonthNav({ mes, go, compact, t }: { mes: { y: number; m: number }; go: (d: number) => void; compact?: boolean; t: typeof pt }) {
  return (
    <div className="flex w-full items-center justify-between rounded-xl border border-slate-200 bg-white p-1 shadow-sm md:w-auto">
      <button type="button" aria-label={t.prev} onClick={() => go(-1)} className="cursor-pointer rounded-lg p-2 text-slate-600 transition hover:bg-slate-100"><ChevronLeft size={compact ? 18 : 20} /></button>
      <div className="flex min-w-[150px] items-center justify-center gap-2 px-4 font-semibold text-slate-700"><Calendar size={16} className="text-blue-500" /><span>{t.months[mes.m - 1]} {mes.y}</span></div>
      <button type="button" aria-label={t.next} onClick={() => go(1)} className="cursor-pointer rounded-lg p-2 text-slate-600 transition hover:bg-slate-100"><ChevronRight size={compact ? 18 : 20} /></button>
    </div>
  );
}

export default function FinanceDemo({ lang = "pt" }: { lang?: Lang }) {
  const t = T[lang];
  const tag = LANG_TAG[lang] === "en" ? "en-US" : LANG_TAG[lang];
  const brl = (n: number) => new Intl.NumberFormat(tag, { style: "currency", currency: "BRL" }).format(n);
  const fmtDate = (iso: string) => new Date(`${iso}T00:00:00Z`).toLocaleDateString(tag, { timeZone: "UTC" });
  const fmtDay = (iso: string) => new Date(`${iso}T00:00:00Z`).toLocaleDateString(tag, { day: "2-digit", month: "2-digit", timeZone: "UTC" });
  const [view, setView] = useState<View>("painel");
  const [menuOpen, setMenuOpen] = useState(false);
  const [mes, setMes] = useState({ y: 2026, m: 12 });
  const [lanc, setLanc] = useState(() => seedLanc(t.descs));
  const [contas, setContas] = useState(() => seedContas(t.bills));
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
        <aside className="relative z-20 flex shrink-0 flex-col bg-slate-950 text-white md:w-[210px] md:border-r md:border-white/5">
          <div className="flex items-center justify-between px-5 py-3 md:block md:p-6">
            <span className="text-xl font-black italic tracking-tighter">FINANCE<span className="text-emerald-500">VM</span></span>
            <button type="button" aria-label="Menu" aria-expanded={menuOpen} aria-controls="finance-nav" onClick={() => setMenuOpen((o) => !o)}
              className="grid h-10 w-10 cursor-pointer place-items-center rounded-xl bg-white/[.08] text-white transition hover:bg-white/[.14] md:hidden">
              {menuOpen ? <X size={18} /> : <Menu size={18} />}
            </button>
          </div>
          <nav id="finance-nav" className={`${menuOpen ? "flex" : "hidden"} absolute inset-x-2 top-full z-30 flex-col gap-1 rounded-2xl bg-slate-950 p-2 shadow-2xl ring-1 ring-white/10 md:static md:inset-auto md:flex md:flex-1 md:gap-1.5 md:overflow-y-auto md:rounded-none md:bg-transparent md:p-0 md:px-3 md:shadow-none md:ring-0`}>
            {NAV_META.map((l, i) => {
              const active = l.view === view;
              return (
                <button key={i} type="button" disabled={!l.view} onClick={() => { if (l.view) { setView(l.view); setMenuOpen(false); } }} title={l.view ? undefined : t.soon}
                  className={`group flex shrink-0 items-center justify-between rounded-xl px-3 py-2.5 text-left text-[13px] font-semibold transition-all ${active ? "border border-emerald-500/20 bg-emerald-600/10 text-emerald-400" : l.view ? "cursor-pointer text-slate-400 hover:bg-white/5 hover:text-slate-100" : "cursor-default text-slate-600"}`}>
                  <span className="flex items-center gap-2.5"><l.icon size={16} className={active ? "text-emerald-400" : "text-slate-500"} />{t.nav[i]}</span>
                  {active && <span className="hidden h-1.5 w-1.5 rounded-full bg-emerald-500 shadow-[0_0_8px_rgba(16,185,129,0.6)] md:block" />}
                </button>
              );
            })}
          </nav>
          <div className="mt-auto hidden space-y-3 p-3 md:block">
            <div className="flex items-center justify-between rounded-2xl border border-emerald-500/10 bg-emerald-500/5 px-3 py-2.5">
              <span className="flex items-center gap-2 text-emerald-500"><Wallet size={13} /><span className="text-[10px] font-black uppercase tracking-widest">{t.secure}</span></span>
              <span className="h-2 w-2 animate-pulse rounded-full bg-emerald-500" />
            </div>
            <div className="flex items-center gap-2.5 rounded-2xl border border-white/5 bg-slate-900/50 p-2.5">
              <div className="flex h-9 w-9 items-center justify-center rounded-full border border-white/10 bg-slate-800"><User size={20} className="text-slate-600" /></div>
              <div className="min-w-0"><p className="truncate text-sm font-bold">{t.holder}</p><p className="text-[10px] font-bold uppercase tracking-tight text-slate-500">{t.settings}</p></div>
            </div>
          </div>
        </aside>

        <main className="min-w-0 flex-1 overflow-y-auto p-4 md:p-6">
          {view === "painel" && (
            <div className="mx-auto max-w-5xl space-y-5">
              <div className="flex flex-col justify-between gap-3 md:flex-row md:items-end">
                <div><h2 className="mb-1 text-2xl font-bold text-slate-800">{t.overview}</h2><p className="text-sm text-slate-500">{t.overviewSub}</p></div>
                <MonthNav mes={mes} go={go} t={t} />
              </div>

              <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                <div className={`rounded-2xl border bg-white p-5 shadow-sm ${projetado >= 0 ? "border-blue-200" : "border-red-200"}`}>
                  <div className="mb-2 flex items-start justify-between">
                    <p className="text-sm font-semibold uppercase tracking-wider text-slate-500">{t.netBalance}</p>
                    <div className={`rounded-xl p-2 ${saldo >= 0 ? "bg-blue-100 text-blue-600" : "bg-red-100 text-red-600"}`}><DollarSign size={22} /></div>
                  </div>
                  <h3 className={`mb-4 text-3xl font-bold ${saldo >= 0 ? "text-slate-800" : "text-red-600"}`}>{brl(saldo)}</h3>
                  <div className="rounded-xl border border-slate-100 bg-slate-50 p-3">
                    <div className="mb-1.5 flex justify-between text-xs font-medium text-slate-500"><span>{t.projection}</span><span className={`font-bold ${projetado >= 0 ? "text-blue-600" : "text-red-600"}`}>{brl(projetado)}</span></div>
                    <div className="flex h-1.5 w-full overflow-hidden rounded-full bg-slate-200"><div className="h-full rounded-l-full bg-blue-500 transition-all" style={{ width: `${100 - pct}%` }} /><div className="h-full bg-red-400 transition-all" style={{ width: `${pct}%` }} /></div>
                    <p className="mt-1.5 text-right text-[10px] text-slate-400">{t.discounting(brl(pendMes))}</p>
                  </div>
                </div>
                <div className="relative overflow-hidden rounded-2xl border border-purple-800 bg-gradient-to-br from-purple-700 to-purple-900 p-5 text-white shadow-md">
                  <div className="absolute -right-6 -top-6 opacity-10"><PiggyBank size={120} /></div>
                  <div className="relative z-10">
                    <p className="mb-2 text-sm font-semibold uppercase tracking-wider text-purple-200">{t.pots}</p>
                    <h3 className="mb-4 text-3xl font-bold">{brl(4200)}</h3>
                    <div className="rounded-xl border border-purple-500/20 bg-purple-950/30 p-3 backdrop-blur-sm">
                      <div className="mb-1 flex justify-between text-xs font-medium text-purple-100"><span>{t.activeGoals}</span><span className="font-bold">{t.potsCount}</span></div>
                      <div className="flex justify-between text-xs font-medium text-purple-100"><span>{t.netWorth}</span><span className="font-bold">{brl(saldo + 4200)}</span></div>
                    </div>
                  </div>
                </div>
              </div>

              <div className="grid grid-cols-1 gap-4 sm:grid-cols-3">
                {([[t.income, entradas, ArrowUpCircle, "emerald"], [t.cashOut, saidas, ArrowDownCircle, "red"], [t.creditCard, credito, CreditCard, "orange"]] as const).map(([l, v, Ic, c]) => (
                  <div key={l} className={`group flex items-center justify-between rounded-xl border border-slate-200 bg-white p-4 shadow-sm transition ${c === "emerald" ? "hover:border-emerald-200" : c === "red" ? "hover:border-red-200" : "hover:border-orange-200"}`}>
                    <div><p className="mb-1 text-xs font-medium uppercase tracking-wider text-slate-500">{l}</p><h3 className="text-lg font-bold text-slate-800">{brl(v)}</h3></div>
                    <div className={`flex h-10 w-10 items-center justify-center rounded-full ${c === "emerald" ? "bg-emerald-50 text-emerald-500" : c === "red" ? "bg-red-50 text-red-500" : "bg-orange-50 text-orange-500"}`}><Ic size={20} /></div>
                  </div>
                ))}
              </div>

              <div className="grid grid-cols-1 gap-5">
                <div className="flex flex-col rounded-2xl border border-slate-200 bg-white p-5 shadow-sm">
                  <div className="mb-4 flex items-center justify-between border-b border-slate-100 pb-3"><h2 className="flex items-center gap-2 font-semibold text-slate-800"><Bell className="text-amber-500" size={18} /> {t.alerts}</h2></div>
                  <div className="flex-1 space-y-2.5">
                    {pendentes.length === 0 && <div className="py-6 text-center text-slate-400"><CheckCircle2 className="mx-auto mb-2 text-emerald-400/50" size={36} /><p className="text-sm">{t.noPending}</p></div>}
                    {atrasadas.map((c) => (
                      <div key={c.id} className="flex items-center justify-between rounded-xl border border-red-100 bg-red-50 p-2.5">
                        <div className="flex items-center gap-2.5"><div className="rounded-lg bg-red-100 p-1.5 text-red-500"><AlertCircle size={16} /></div><div><p className="text-xs font-bold text-red-900">{c.desc}</p><p className="text-[11px] font-medium text-red-600">{t.overdue} • {brl(c.valor)}</p></div></div>
                        <button type="button" aria-label={t.markPaid(c.desc)} onClick={() => pagar(c.id)} className="cursor-pointer rounded-lg p-1.5 text-red-400 transition hover:bg-emerald-50 hover:text-emerald-600"><CheckCircle2 size={20} /></button>
                      </div>
                    ))}
                    {hoje.map((c) => (
                      <div key={c.id} className="flex items-center justify-between rounded-xl border border-amber-100 bg-amber-50 p-2.5">
                        <div className="flex items-center gap-2.5"><div className="rounded-lg bg-amber-100 p-1.5 text-amber-600"><Clock size={16} /></div><div><p className="text-xs font-bold text-amber-900">{c.desc}</p><p className="text-[11px] font-medium text-amber-700">{t.dueToday} • {brl(c.valor)}</p></div></div>
                        <button type="button" aria-label={t.markPaid(c.desc)} onClick={() => pagar(c.id)} className="cursor-pointer rounded-lg p-1.5 text-amber-500 transition hover:bg-emerald-50 hover:text-emerald-600"><CheckCircle2 size={20} /></button>
                      </div>
                    ))}
                    {proximas.map((c) => (
                      <div key={c.id} className="flex items-center justify-between rounded-xl border border-slate-200 bg-white p-2.5 transition hover:border-blue-200">
                        <div className="pl-1"><p className="text-xs font-semibold text-slate-700">{c.desc}</p><p className="text-[11px] font-medium text-slate-500">{t.dueOn(c.venc, fmtDay)} • {brl(c.valor)}</p></div>
                        <button type="button" aria-label={t.markPaid(c.desc)} onClick={() => pagar(c.id)} className="cursor-pointer rounded-lg p-1.5 text-slate-300 transition hover:bg-emerald-50 hover:text-emerald-600"><CheckCircle2 size={20} /></button>
                      </div>
                    ))}
                  </div>
                </div>

                <div className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm">
                  <h2 className="mb-4 border-b border-slate-100 pb-3 font-semibold text-slate-800">{t.distribution}</h2>
                  {porCat.length === 0 ? <p className="py-10 text-center text-sm text-slate-500">{t.noSpend}</p> : (
                    <svg viewBox="0 0 200 200" className="mx-auto h-52 w-52" role="img" aria-label={t.distributionAria}>
                      {porCat.map(([n, v], i) => {
                        const len = (v / totalGasto) * CIRC, off = (porCat.slice(0, i).reduce((a, [, x]) => a + x, 0) / totalGasto) * CIRC;
                        return <circle key={n} cx="100" cy="100" r={R} fill="none" stroke={CORES[i % CORES.length]} strokeWidth="26" strokeDasharray={`${Math.max(0, len - 3)} ${CIRC}`} strokeDashoffset={-off} transform="rotate(-90 100 100)"><title>{`${t.cats[n] ?? n}: ${brl(v)}`}</title></circle>;
                      })}
                    </svg>
                  )}
                </div>

                <div className="flex flex-col rounded-2xl border border-slate-200 bg-white p-5 shadow-sm">
                  <h2 className="mb-4 border-b border-slate-100 pb-3 font-semibold text-slate-800">{t.top5}</h2>
                  <div className="flex-1 space-y-2">
                    {porCat.length === 0 && <p className="py-8 text-center text-sm text-slate-500">{t.noData}</p>}
                    {porCat.slice(0, 5).map(([n, v], i) => (
                      <div key={n} className="flex items-center justify-between rounded-xl p-2.5 transition hover:bg-slate-50">
                        <div className="flex items-center gap-3"><div className="flex h-8 w-8 items-center justify-center rounded-full text-xs font-bold text-white" style={{ backgroundColor: CORES[i % CORES.length] }}>{t.ordinal(i + 1)}</div><span className="text-sm font-medium text-slate-700">{t.cats[n] ?? n}</span></div>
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
              <div className="mb-6 flex items-center gap-3"><div className="rounded-lg bg-blue-50 p-2 text-blue-600"><Receipt size={26} /></div><h2 className="text-2xl font-bold text-slate-800">{t.entriesTitle}</h2></div>
              <div className="mb-6 rounded-xl border border-slate-200 bg-white p-5 shadow-sm">
                <h2 className="mb-3 text-lg font-semibold text-slate-800">{t.newEntry}</h2>
                <div className="grid grid-cols-[minmax(0,1fr)] gap-3 sm:grid-cols-2">
                  <input value={form.desc} onChange={(e) => setForm({ ...form, desc: e.target.value })} placeholder={t.descPh} className="rounded-lg border border-slate-300 px-3 py-2 text-sm outline-none focus:border-blue-500" />
                  <input value={form.valor} onChange={(e) => setForm({ ...form, valor: e.target.value })} inputMode="decimal" placeholder={t.amountPh} className="rounded-lg border border-slate-300 px-3 py-2 text-sm outline-none focus:border-blue-500" />
                  <select value={form.tipo} onChange={(e) => setForm({ ...form, tipo: e.target.value as Tipo })} className="cursor-pointer rounded-lg border border-slate-300 bg-white px-3 py-2 text-sm"><option value="entrada">{t.typeOpts.entrada}</option><option value="saida">{t.typeOpts.saida}</option><option value="credito">{t.typeOpts.credito}</option></select>
                  <select value={form.cat} onChange={(e) => setForm({ ...form, cat: e.target.value })} disabled={form.tipo === "entrada"} className="cursor-pointer rounded-lg border border-slate-300 bg-white px-3 py-2 text-sm disabled:opacity-50">{CATS.filter((c) => c !== "Salário").map((c) => <option key={c} value={c}>{t.cats[c]}</option>)}</select>
                  <button type="button" onClick={add} className="cursor-pointer rounded-lg bg-blue-600 px-5 py-2 text-sm font-semibold text-white shadow-sm transition hover:bg-blue-700">{t.save}</button>
                </div>
              </div>
              <div className="overflow-hidden rounded-xl border border-slate-200 bg-white shadow-sm">
                <div className="flex flex-col items-center justify-between gap-3 border-b border-slate-200 bg-slate-50 p-4 md:flex-row">
                  <div className="flex w-full items-center rounded-lg border border-slate-200 bg-white px-3 py-2 md:w-72"><Search size={18} className="mr-2 text-slate-400" /><input value={busca} onChange={(e) => setBusca(e.target.value)} placeholder={t.searchPh} className="w-full bg-transparent text-sm outline-none" /></div>
                  <MonthNav mes={mes} go={go} compact t={t} />
                </div>
                <div className="overflow-x-auto">
                  <table className="w-full min-w-[480px] text-left text-xs md:text-sm">
                    <thead className="border-b border-slate-200 bg-white text-slate-500"><tr><th className="px-4 py-3 font-semibold">{t.th[0]}</th><th className="px-4 py-3 font-semibold">{t.th[1]}</th><th className="px-4 py-3 font-semibold">{t.th[2]}</th><th className="px-4 py-3 text-right font-semibold">{t.th[3]}</th></tr></thead>
                    <tbody>
                      {tabela.length === 0 && <tr><td colSpan={4} className="p-8 text-center text-slate-500">{busca ? t.noResults : t.noEntries}</td></tr>}
                      {tabela.map((l) => (
                        <tr key={l.id} className="border-b border-slate-100 transition hover:bg-slate-50">
                          <td className="whitespace-nowrap px-4 py-3 text-slate-500">{fmtDate(l.data)}</td>
                          <td className="px-4 py-3 font-medium text-slate-800"><span className="flex items-center gap-2">{l.tipo === "entrada" ? <ArrowUpCircle size={16} className="shrink-0 text-emerald-500" /> : l.tipo === "credito" ? <CreditCard size={16} className="shrink-0 text-orange-500" /> : <ArrowDownCircle size={16} className="shrink-0 text-red-500" />}{l.desc}</span></td>
                          <td className="px-4 py-3"><span className="whitespace-nowrap rounded-md bg-slate-100 px-2 py-1 text-[10px] font-medium text-slate-600 md:text-xs">{t.cats[l.cat] ?? l.cat}</span></td>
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
