"use client";

import { useState } from "react";
import Image from "next/image";
import { Menu, X } from "lucide-react";
import { LANG_TAG, type Lang } from "@/lib/i18n";

/* Réplica do Psique (D:\projetos\psique\frontend): mesmas telas, classes e textos, com dados fictícios. */

type View = "painel" | "pacientes" | "prontuarios" | "faturamento";
type Status = "agendada" | "realizada" | "cancelada";
type Appt = { id: number; time: string; pid: number; valor: number; online: boolean; status: Status };
type PayStatus = "pendente" | "pago" | "cancelado";
type Pay = { id: number; pid: number; valor: number; venc: string; metodo: "pix" | "cartao" | "dinheiro"; recibo: string; status: PayStatus; pagoEm?: string };
type Rec = { id: number; pid: number; dt: string; restrito: boolean; consulta: number | null; evolucao: string; pontos: string; atencao: string; anot: string };
type Editor = { id?: number; pid: number | ""; restrito: boolean; evolucao: string; pontos: string; atencao: string; anot: string; error: string };

const pt = {
  brand: "Gestão clínica",
  nav: { painel: "Painel Geral", pacientes: "Pacientes", agenda: "Agenda", prontuarios: "Prontuários", pacotes: "Pacotes", faturamento: "Faturamento" },
  soon: "Tela disponível no projeto completo",
  clinic: "Clínica",
  psychologist: "Psicólogo",
  signOut: "Sair da conta",
  dash: { eyebrow: "Painel geral", title: "Gestão clinica de psicologia", welcome: "Bem-vindo de volta, Dr. Julia!" },
  alerts: {
    eyebrow: "Alertas clínicos", title: "Pendências críticas", critical: "Crítico", warning: "Atenção", info: "Info",
    payments: (n: number) => `${n} pagamento${n > 1 ? "s" : ""} vencido${n > 1 ? "s" : ""} aguardando recebimento.`,
    records: "3 prontuários atrasados para revisão.",
    cancelled: (n: number) => `${n} consulta${n > 1 ? "s" : ""} cancelada${n > 1 ? "s" : ""} neste mês.`,
  },
  agenda: {
    eyebrow: "Planejamento diário", title: "Agenda de Sessões", today: "Hoje", newSession: "+ Nova Sessão", patient: "Paciente", time: "Horário", online: "Online",
    book: (d: number) => `Agendar para o dia ${d}`, dayTag: (d: number) => `Dia ${d}`, schedule: "Cronograma do Dia", free: "Agenda livre.", noneBooked: "Nenhum paciente marcado para esta data.",
    status: { agendada: "Agendada", realizada: "Realizada", cancelada: "Cancelada" } as Record<Status, string>,
    mode: { online: "💻 Online", inPerson: "🏢 Presencial" }, complete: "✓ Realizar", cancel: "✕ Cancelar", viewRecord: "Ver prontuário",
  },
  patients: {
    module: "Módulo", title: "Pacientes", search: "Buscar por nome, telefone ou email...",
    statusAll: "Todos os status", statusActive: "Somente ativos", statusInactive: "Somente inativos", sortRecent: "Mais recentes", sortName: "Nome (A-Z)",
    count: "Paciente(s)", none: "Nenhum paciente encontrado para os filtros atuais.", code: "Prontuário Código #",
    phone: "Telefone:", email: "Email:", session: "Sessão:", billing: "Financeiro:", pending: "Pendente", upToDate: "Em dia", last: "Última sessão realizada em:", never: "Nenhuma registrada",
  },
  records: {
    title: "Prontuários", sub: "Evoluções clínicas e anotações de sessão", total: "Total de registros", restricted: "Restritos / sigilosos",
    newBtn: "Nova Sessão / Prontuário", edit: "Editar", badge: "🔒 Restrito", appt: "Consulta #", empty: "Nenhum prontuário registrado ainda.", noContent: "Sem conteúdo registrado.", patientFallback: "Paciente",
    editorNew: "Nova Evolução de Sessão", editorEdit: "Editar anotações da sessão", hint: "Registre os acontecimentos e observações clínicas relevantes diretamente na ficha do paciente.",
    restrictedCb: "Prontuário Restrito (Sigilo Clínico)", linked: "Paciente Vinculado", selectPatient: "Selecione o paciente...",
    noteTitle: "💡 Nota de Sessão", note: "Este registro gera uma evolução com data e hora automática associada diretamente ao histórico geral deste paciente.",
    b1: "1. Evolução da Sessão *", b1Hint: "Desenvolvimento clínico geral e fala do paciente", b1Ph: "Descreva o andamento da sessão, queixas apresentadas e evolução psicoterapêutica...",
    b2: "2. Pontos Importantes / Temas Recorrentes", b2Ph: "Gatilhos descobertos, padrões repetitivos, insights obtidos ou temas centrais...",
    b3: "3. Sinais de Alerta / Pontos de Atenção", b3Ph: "Fatores de risco, ideações, recaídas ou comportamentos que demandam monitoramento próximo...",
    b4: "4. Anotações Corriqueiras & Combinados", b4Hint: "Tarefas de casa, combinados práticos ou agendamentos futuros", b4Ph: "Notas administrativas da sessão, exercícios propostos ou combinados estabelecidos...",
    errPatient: "Por favor, selecione um paciente para vincular este prontuário.", errEvolution: "O campo de evolução da sessão é obrigatório.", cancel: "Cancelar", save: "Salvar Prontuário",
  },
  billing: {
    title: "Faturamento & Recibos", received: "Recebido", pending: "Pendente", totalSessions: "Total de Sessões",
    paidCount: (n: number) => `${n} sessão(ões) paga(s)`, pendCount: (n: number) => `${n} sessão(ões) pendente(s)`, paidPend: (p: number, q: number) => `${p} pagas · ${q} pendentes`,
    filters: { todos: "Todos", pendente: "Pendente", pago: "Pago", cancelado: "Cancelado" } as Record<string, string>,
    status: { pendente: "Pendente", pago: "Pago", cancelado: "Cancelado" } as Record<PayStatus, string>,
    desc: "Sessão de psicoterapia", due: "Venc.", receipt: "Recibo:", markPaid: "Marcar Pago", viewReceipt: "Ver Recibo",
    methods: { pix: "Pix", cartao: "Cartão", dinheiro: "Dinheiro" },
    modal: { title: "Recibo de Pagamento", patient: "Paciente", description: "Descrição", descValue: "Sessão de Psicoterapia", due: "Vencimento", paidOn: "Data Pagamento", method: "Método", close: "Fechar" },
  },
  recs: [
    { pid: 3, dt: "2026-12-18T15:10", restrito: true, consulta: null, evolucao: "Paciente relata melhora no sono desde a última sessão e mais disposição para atividades sociais. Trabalhamos estratégias de enfrentamento para situações de ansiedade no trabalho.", pontos: "Ansiedade antecipatória ligada a reuniões; autocobrança elevada.", atencao: "", anot: "Praticar a respiração diafragmática antes das reuniões." },
    { pid: 1, dt: "2026-12-22T09:40", restrito: false, consulta: 1, evolucao: "Sessão focada na relação com a família. Mariana identificou padrões de evitação em conversas difíceis e definiu um primeiro passo prático.", pontos: "Evitação de conflitos; necessidade de aprovação.", atencao: "", anot: "Conversar com a irmã sobre o combinado das férias." },
    { pid: 2, dt: "2026-12-10T10:30", restrito: true, consulta: null, evolucao: "Retomada do acompanhamento após período de afastamento. Combinamos revisar os objetivos terapêuticos nas próximas sessões.", pontos: "Mudança recente de emprego.", atencao: "Oscilações de humor na última semana; acompanhar de perto.", anot: "" },
    { pid: 4, dt: "2026-12-03T16:00", restrito: false, consulta: null, evolucao: "Exploração de temas ligados à rotina de estudos e à autocobrança. Paciente respondeu bem às técnicas de organização propostas.", pontos: "Procrastinação seguida de culpa.", atencao: "", anot: "Montar um cronograma semanal de estudos." },
  ],
};

const en: typeof pt = {
  brand: "Clinical management",
  nav: { painel: "Dashboard", pacientes: "Patients", agenda: "Schedule", prontuarios: "Records", pacotes: "Packages", faturamento: "Billing" },
  soon: "Screen available in the full project",
  clinic: "Clinic",
  psychologist: "Psychologist",
  signOut: "Sign out",
  dash: { eyebrow: "Dashboard", title: "Psychology clinic management", welcome: "Welcome back, Dr. Julia!" },
  alerts: {
    eyebrow: "Clinical alerts", title: "Critical issues", critical: "Critical", warning: "Warning", info: "Info",
    payments: (n) => `${n} overdue payment${n > 1 ? "s" : ""} awaiting collection.`,
    records: "3 records overdue for review.",
    cancelled: (n) => `${n} cancelled appointment${n > 1 ? "s" : ""} this month.`,
  },
  agenda: {
    eyebrow: "Daily planning", title: "Session Schedule", today: "Today", newSession: "+ New Session", patient: "Patient", time: "Time", online: "Online",
    book: (d) => `Book for day ${d}`, dayTag: (d) => `Day ${d}`, schedule: "Day Schedule", free: "Free day.", noneBooked: "No patients booked for this date.",
    status: { agendada: "Scheduled", realizada: "Completed", cancelada: "Cancelled" },
    mode: { online: "💻 Online", inPerson: "🏢 In person" }, complete: "✓ Complete", cancel: "✕ Cancel", viewRecord: "View record",
  },
  patients: {
    module: "Module", title: "Patients", search: "Search by name, phone or email...",
    statusAll: "All statuses", statusActive: "Active only", statusInactive: "Inactive only", sortRecent: "Most recent", sortName: "Name (A-Z)",
    count: "Patient(s)", none: "No patients found for the current filters.", code: "Record Code #",
    phone: "Phone:", email: "Email:", session: "Session:", billing: "Billing:", pending: "Pending", upToDate: "Up to date", last: "Last session held on:", never: "None recorded",
  },
  records: {
    title: "Records", sub: "Clinical progress notes and session records", total: "Total records", restricted: "Restricted / confidential",
    newBtn: "New Session / Record", edit: "Edit", badge: "🔒 Restricted", appt: "Appointment #", empty: "No records yet.", noContent: "No content recorded.", patientFallback: "Patient",
    editorNew: "New Session Progress Note", editorEdit: "Edit session notes", hint: "Record relevant clinical events and observations directly on the patient's file.",
    restrictedCb: "Restricted Record (Clinical Confidentiality)", linked: "Linked Patient", selectPatient: "Select a patient...",
    noteTitle: "💡 Session Note", note: "This entry creates a progress note with an automatic date and time, linked directly to this patient's overall history.",
    b1: "1. Session Progress *", b1Hint: "Overall clinical development and what the patient said", b1Ph: "Describe how the session went, the complaints presented and the psychotherapeutic progress...",
    b2: "2. Key Points / Recurring Themes", b2Ph: "Triggers found, repeating patterns, insights gained or central themes...",
    b3: "3. Warning Signs / Points of Attention", b3Ph: "Risk factors, ideation, relapses or behaviors that call for close monitoring...",
    b4: "4. Routine Notes & Agreements", b4Hint: "Homework, practical agreements or future appointments", b4Ph: "Administrative notes from the session, proposed exercises or agreements made...",
    errPatient: "Please select a patient to link this record to.", errEvolution: "The session progress field is required.", cancel: "Cancel", save: "Save Record",
  },
  billing: {
    title: "Billing & Receipts", received: "Received", pending: "Pending", totalSessions: "Total Sessions",
    paidCount: (n) => `${n} paid session(s)`, pendCount: (n) => `${n} pending session(s)`, paidPend: (p, q) => `${p} paid · ${q} pending`,
    filters: { todos: "All", pendente: "Pending", pago: "Paid", cancelado: "Cancelled" },
    status: { pendente: "Pending", pago: "Paid", cancelado: "Cancelled" },
    desc: "Psychotherapy session", due: "Due", receipt: "Receipt:", markPaid: "Mark Paid", viewReceipt: "View Receipt",
    methods: { pix: "Pix", cartao: "Card", dinheiro: "Cash" },
    modal: { title: "Payment Receipt", patient: "Patient", description: "Description", descValue: "Psychotherapy Session", due: "Due date", paidOn: "Payment date", method: "Method", close: "Close" },
  },
  recs: [
    { pid: 3, dt: "2026-12-18T15:10", restrito: true, consulta: null, evolucao: "Patient reports better sleep since the last session and more willingness to join social activities. We worked on coping strategies for anxiety at work.", pontos: "Anticipatory anxiety about meetings; high self-criticism.", atencao: "", anot: "Practice diaphragmatic breathing before meetings." },
    { pid: 1, dt: "2026-12-22T09:40", restrito: false, consulta: 1, evolucao: "Session focused on family relationships. Mariana identified avoidance patterns in difficult conversations and set a first practical step.", pontos: "Conflict avoidance; need for approval.", atencao: "", anot: "Talk to her sister about the holiday plans." },
    { pid: 2, dt: "2026-12-10T10:30", restrito: true, consulta: null, evolucao: "Resumed follow-up after a break. We agreed to review the therapeutic goals in the coming sessions.", pontos: "Recent job change.", atencao: "Mood swings last week; monitor closely.", anot: "" },
    { pid: 4, dt: "2026-12-03T16:00", restrito: false, consulta: null, evolucao: "Explored themes around study routine and self-criticism. Patient responded well to the proposed organization techniques.", pontos: "Procrastination followed by guilt.", atencao: "", anot: "Build a weekly study schedule." },
  ],
};

const T = { pt, en };

const PATIENTS = [
  { id: 1, nome: "Mariana Costa", tel: "(11) 90000-0001", email: "mariana@exemplo.com", valor: 180, pend: false, ativo: true, ultima: "2026-12-15", upd: 5 },
  { id: 2, nome: "Rafael Almeida", tel: "(11) 90000-0002", email: "rafael@exemplo.com", valor: 150, pend: true, ativo: true, ultima: "2026-12-10", upd: 4 },
  { id: 3, nome: "Beatriz Nunes", tel: "(11) 90000-0003", email: "beatriz@exemplo.com", valor: 200, pend: false, ativo: true, ultima: "2026-12-18", upd: 6 },
  { id: 4, nome: "Lucas Ferreira", tel: "(11) 90000-0004", email: "lucas@exemplo.com", valor: 180, pend: true, ativo: true, ultima: "2026-12-03", upd: 3 },
  { id: 5, nome: "Camila Duarte", tel: "(11) 90000-0005", email: "camila@exemplo.com", valor: 160, pend: false, ativo: true, ultima: "", upd: 2 },
  { id: 6, nome: "Thiago Martins", tel: "(11) 90000-0006", email: "thiago@exemplo.com", valor: 180, pend: false, ativo: false, ultima: "2026-10-21", upd: 1 },
];
const nameOf = (pid: number) => PATIENTS.find((p) => p.id === pid)?.nome ?? "";

const APPTS: Record<number, Appt[]> = {
  21: [{ id: 9, time: "16:00", pid: 4, valor: 180, online: false, status: "cancelada" }],
  22: [
    { id: 1, time: "09:00", pid: 1, valor: 180, online: false, status: "realizada" },
    { id: 2, time: "10:30", pid: 2, valor: 150, online: true, status: "agendada" },
    { id: 3, time: "14:00", pid: 3, valor: 200, online: false, status: "agendada" },
  ],
  23: [{ id: 4, time: "16:00", pid: 5, valor: 160, online: true, status: "agendada" }],
  28: [{ id: 5, time: "15:30", pid: 4, valor: 180, online: false, status: "agendada" }],
};

const PAYS: Pay[] = [
  { id: 1, pid: 1, valor: 180, venc: "2026-12-22", metodo: "pix", recibo: "REC-2026-0041", status: "pago", pagoEm: "2026-12-22" },
  { id: 2, pid: 3, valor: 200, venc: "2026-12-18", metodo: "cartao", recibo: "REC-2026-0040", status: "pago", pagoEm: "2026-12-18" },
  { id: 3, pid: 2, valor: 150, venc: "2026-12-10", metodo: "pix", recibo: "REC-2026-0038", status: "pendente" },
  { id: 4, pid: 4, valor: 180, venc: "2026-12-03", metodo: "pix", recibo: "REC-2026-0035", status: "pendente" },
  { id: 5, pid: 5, valor: 160, venc: "2026-12-05", metodo: "dinheiro", recibo: "REC-2026-0036", status: "cancelado" },
];

const NAV: { key: keyof typeof pt.nav; n: string; view?: View }[] = [
  { key: "painel", n: "01", view: "painel" },
  { key: "pacientes", n: "02", view: "pacientes" },
  { key: "agenda", n: "03" },
  { key: "prontuarios", n: "04", view: "prontuarios" },
  { key: "pacotes", n: "05" },
  { key: "faturamento", n: "06", view: "faturamento" },
];

const card = "rounded-[28px] border border-slate-100 bg-white text-slate-950 shadow-[0_18px_50px_rgba(17,24,39,0.08)]";
const blank = (): Editor => ({ pid: "", restrito: true, evolucao: "", pontos: "", atencao: "", anot: "", error: "" });

export default function PsiqueDemo({ lang = "pt" }: { lang?: Lang }) {
  const t = T[lang];
  const tag = LANG_TAG[lang] === "en" ? "en-US" : LANG_TAG[lang];
  const brl = (n: number) => n.toLocaleString(tag, { style: "currency", currency: "BRL" });
  // datas fixas em UTC: mesma saída no servidor e no navegador
  const fmtDate = (iso: string) => new Date(`${iso}T00:00:00Z`).toLocaleDateString(tag, { timeZone: "UTC" });
  const fmtLong = (iso: string) => new Date(`${iso}T00:00:00Z`).toLocaleDateString(tag, { day: "numeric", month: "short", year: "numeric", timeZone: "UTC" });
  const fmtStamp = (iso: string) => new Date(`${iso}:00Z`).toLocaleString(tag, { dateStyle: "medium", timeStyle: "short", timeZone: "UTC" });
  const monthLabel = new Date("2026-12-01T00:00:00Z").toLocaleDateString(tag, { month: "long", year: "numeric", timeZone: "UTC" });

  const [view, setView] = useState<View>("painel");
  const [menuOpen, setMenuOpen] = useState(false);
  const [day, setDay] = useState(22);
  const [appts, setAppts] = useState(APPTS);
  const [pays, setPays] = useState(PAYS);
  const [recibo, setRecibo] = useState<Pay | null>(null);
  const [adding, setAdding] = useState(false);
  const [form, setForm] = useState({ pid: PATIENTS[0].id, time: "11:00", online: false });
  const [q, setQ] = useState("");
  const [status, setStatus] = useState("todos");
  const [sort, setSort] = useState("recentes");
  const [filtro, setFiltro] = useState("todos");
  // os textos dos prontuários vêm do idioma; as edições do visitante ficam em `edits` (por id) e `added`
  const [edits, setEdits] = useState<Record<number, Rec>>({});
  const [added, setAdded] = useState<Rec[]>([]);
  const [ed, setEd] = useState<Editor | null>(null);

  const setStatusAppt = (id: number, s: Status) =>
    setAppts((a) => ({ ...a, [day]: a[day].map((x) => (x.id === id ? { ...x, status: s } : x)) }));
  const schedule = () => {
    const p = PATIENTS.find((x) => x.id === form.pid)!;
    setAppts((a) => ({ ...a, [day]: [...(a[day] ?? []), { id: Date.now(), time: form.time, pid: p.id, valor: p.valor, online: form.online, status: "agendada" }] }));
    setAdding(false);
  };
  const pagar = (id: number) => setPays((p) => p.map((x) => (x.id === id ? { ...x, status: "pago", pagoEm: "2026-12-22" } : x)));

  const dayList = [...(appts[day] ?? [])].sort((a, b) => a.time.localeCompare(b.time));
  const pendentes = pays.filter((p) => p.status === "pendente").length;
  const canceladas = Object.values(appts).flat().filter((a) => a.status === "cancelada").length;
  const alerts = [
    pendentes > 0 && { t: "critical", label: t.alerts.critical, msg: t.alerts.payments(pendentes), n: pendentes },
    { t: "warning", label: t.alerts.warning, msg: t.alerts.records, n: 3 },
    canceladas > 0 && { t: "info", label: t.alerts.info, msg: t.alerts.cancelled(canceladas), n: canceladas },
  ].filter(Boolean) as { t: "critical" | "warning" | "info"; label: string; msg: string; n: number }[];
  const tone = { critical: "bg-rose-100 text-rose-700 border-rose-200", warning: "bg-amber-50 text-amber-700 border-amber-200", info: "bg-sky-50 text-sky-700 border-sky-200" };

  const patients = PATIENTS.filter((p) => {
    const s = q.trim().toLowerCase();
    const okQ = !s || p.nome.toLowerCase().includes(s) || p.tel.includes(s) || p.email.includes(s);
    return okQ && (status === "todos" || (status === "ativos" ? p.ativo : !p.ativo));
  }).sort((a, b) => (sort === "nome" ? a.nome.localeCompare(b.nome, tag) : b.upd - a.upd));

  const shownPays = pays.filter((p) => filtro === "todos" || p.status === filtro);
  const sum = (s: PayStatus) => pays.filter((p) => p.status === s).reduce((a, p) => a + p.valor, 0);

  const seedRecs: Rec[] = t.recs.map((r, i) => edits[i + 1] ?? { ...r, id: i + 1 });
  const records = [...seedRecs, ...added].sort((a, b) => b.dt.localeCompare(a.dt));
  const restritos = records.filter((r) => r.restrito).length;

  const openEditor = (r?: Rec) => setEd(r ? { id: r.id, pid: r.pid, restrito: r.restrito, evolucao: r.evolucao, pontos: r.pontos, atencao: r.atencao, anot: r.anot, error: "" } : blank());
  const saveRecord = () => {
    if (!ed) return;
    if (!ed.pid) return setEd({ ...ed, error: t.records.errPatient });
    if (!ed.evolucao.trim()) return setEd({ ...ed, error: t.records.errEvolution });
    const base = ed.id ? records.find((r) => r.id === ed.id)! : null;
    const rec: Rec = { id: ed.id ?? 1000 + added.length, pid: Number(ed.pid), dt: base?.dt ?? "2026-12-22T11:47", restrito: ed.restrito, consulta: base?.consulta ?? null, evolucao: ed.evolucao, pontos: ed.pontos, atencao: ed.atencao, anot: ed.anot };
    if (ed.id && ed.id <= t.recs.length) setEdits((e) => ({ ...e, [rec.id]: rec }));
    else if (ed.id) setAdded((a) => a.map((x) => (x.id === rec.id ? rec : x)));
    else setAdded((a) => [...a, rec]);
    setEd(null);
  };

  return (
    <div className="relative overflow-hidden rounded-2xl bg-[#f4f7fb] text-slate-900 shadow-2xl">
      <div className="flex h-[600px] flex-col gap-3 p-3 md:flex-row">
        {/* Sidebar */}
        <aside className="relative z-20 flex shrink-0 flex-col rounded-[24px] bg-[#0a1020] p-4 text-white md:w-[200px] md:p-5">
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
              <p className="mt-0.5 text-[9px] uppercase leading-tight tracking-[0.22em] text-white/35">{t.brand}</p>
            </div>
            <button type="button" aria-label="Menu" aria-expanded={menuOpen} aria-controls="psique-nav" onClick={() => setMenuOpen((o) => !o)}
              className="ml-auto grid h-10 w-10 shrink-0 cursor-pointer place-items-center rounded-xl bg-white/[.08] text-white transition hover:bg-white/[.14] md:hidden">
              {menuOpen ? <X size={18} /> : <Menu size={18} />}
            </button>
          </div>
          <nav id="psique-nav" className={`${menuOpen ? "flex" : "hidden"} absolute inset-x-0 top-full mt-2 flex-col gap-1 rounded-[20px] bg-[#0a1020] p-2 shadow-2xl ring-1 ring-white/10 md:static md:mt-0 md:flex md:gap-0 md:space-y-1 md:rounded-none md:bg-transparent md:p-0 md:shadow-none md:ring-0`}>
            {NAV.map((l) => {
              const active = l.view === view;
              return (
                <button key={l.n} type="button" disabled={!l.view} onClick={() => { if (l.view) { setView(l.view); setMenuOpen(false); } }} title={l.view ? undefined : t.soon}
                  className={`flex w-full shrink-0 items-center justify-between gap-3 rounded-2xl px-3.5 py-2.5 text-left text-[13px] transition ${active ? "bg-white/[.12] text-white" : l.view ? "cursor-pointer text-white/70 hover:bg-white/[.08] hover:text-white" : "cursor-default text-white/35"}`}>
                  <span>{t.nav[l.key]}</span><span className="hidden text-[11px] text-white/35 md:inline">{l.n}</span>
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
              <div className="min-w-0"><p className="truncate text-[13px] font-semibold">{t.clinic}</p><p className="truncate text-[11px] text-white/45">{t.psychologist}</p></div>
            </div>
            <div className="mt-3 rounded-xl border border-white/10 bg-white/[.06] py-1.5 text-center text-[11px] font-medium text-white/60">{t.signOut}</div>
          </div>
        </aside>

        {/* Conteúdo */}
        <section className="min-w-0 flex-1 overflow-auto rounded-[24px] bg-white p-4 shadow-[0_18px_50px_rgba(17,24,39,0.08)] md:p-5">
          {view === "painel" && (
            <>
              <header className="flex items-center justify-between gap-4 rounded-3xl bg-[#eef2ff] px-6 py-5">
                <div>
                  <p className="text-xs font-semibold uppercase tracking-[0.28em] text-[#5b4df0]">{t.dash.eyebrow}</p>
                  <h2 className="mt-2 text-2xl font-semibold tracking-tight text-slate-950">{t.dash.title}</h2>
                  <p className="mt-2 text-sm text-slate-500">{t.dash.welcome}</p>
                </div>
                <Image src="/projects/psique/image-btn-home-analises.png" alt="" width={100} height={100} className="hidden shrink-0 sm:block" />
              </header>

              <div className="mt-4 space-y-4">
                <div className={`${card} p-5`}>
                  <p className="text-sm uppercase tracking-[0.22em] text-slate-500">{t.alerts.eyebrow}</p>
                  <div className="mt-2 flex items-center justify-between">
                    <h3 className="text-xl font-semibold text-slate-950">{t.alerts.title}</h3>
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
                      <p className="text-xs font-bold uppercase tracking-[0.22em] text-slate-400">{t.agenda.eyebrow}</p>
                      <h3 className="mt-1 text-2xl font-bold text-slate-900">{t.agenda.title}</h3>
                    </div>
                    <div className="flex items-center gap-3">
                      <button type="button" onClick={() => setDay(22)} className="cursor-pointer rounded-xl border border-slate-200 bg-slate-50 px-3 py-2 text-xs font-medium text-slate-600 hover:bg-slate-200/50">{t.agenda.today}</button>
                      <button type="button" onClick={() => setAdding((v) => !v)} className="cursor-pointer rounded-xl bg-slate-900 px-4 py-2 text-sm font-semibold text-white shadow-md hover:bg-slate-800">{t.agenda.newSession}</button>
                    </div>
                  </div>

                  {adding && (
                    <div className="flex flex-wrap items-end gap-3 border-b border-slate-100 bg-slate-50 px-5 py-3 text-sm">
                      <label className="text-xs font-semibold text-slate-500">{t.agenda.patient}
                        <select value={form.pid} onChange={(e) => setForm({ ...form, pid: Number(e.target.value) })} className="mt-1 block rounded-xl border border-slate-200 bg-white px-3 py-2 text-sm">
                          {PATIENTS.filter((p) => p.ativo).map((p) => <option key={p.id} value={p.id}>{p.nome}</option>)}
                        </select></label>
                      <label className="text-xs font-semibold text-slate-500">{t.agenda.time}
                        <input type="time" value={form.time} onChange={(e) => setForm({ ...form, time: e.target.value })} className="mt-1 block rounded-xl border border-slate-200 bg-white px-3 py-2 text-sm" /></label>
                      <label className="flex items-center gap-2 pb-2 text-xs font-semibold text-slate-500"><input type="checkbox" checked={form.online} onChange={(e) => setForm({ ...form, online: e.target.checked })} /> {t.agenda.online}</label>
                      <button type="button" onClick={schedule} className="cursor-pointer rounded-xl bg-emerald-600 px-4 py-2 text-sm font-semibold text-white hover:bg-emerald-700">{t.agenda.book(day)}</button>
                    </div>
                  )}

                  <div className="grid gap-4 p-4 lg:grid-cols-[250px_1fr]">
                    <div className="rounded-2xl border border-slate-100 bg-slate-50 p-4">
                      <div className="mb-4 flex items-center justify-between">
                        <span className="text-sm font-semibold capitalize text-slate-700">{monthLabel}</span>
                        <span className="rounded-full border border-slate-200 bg-white px-2.5 py-0.5 text-xs font-bold text-slate-600 shadow-sm">{t.agenda.dayTag(day)}</span>
                      </div>
                      <div className="grid grid-cols-7 gap-1">
                        {Array.from({ length: 2 }, (_, i) => <span key={`b${i}`} />)}
                        {Array.from({ length: 31 }, (_, i) => i + 1).map((d) => (
                          <button key={d} type="button" onClick={() => setDay(d)} aria-label={t.agenda.dayTag(d)} aria-pressed={d === day}
                            className={`flex aspect-square cursor-pointer items-center justify-center rounded-xl text-sm font-medium transition ${d === day ? "bg-slate-900 text-white shadow-sm" : "border border-slate-100 bg-white text-slate-700 hover:border-slate-300"}`}>{d}</button>
                        ))}
                      </div>
                    </div>

                    <div className="rounded-2xl border border-slate-100 bg-slate-50 p-4">
                      <p className="mb-3 text-xs font-bold uppercase tracking-wider text-slate-400">{t.agenda.schedule}</p>
                      {dayList.length === 0 ? (
                        <div className="flex flex-col items-center py-10 text-center">
                          <p className="text-sm font-medium text-slate-500">{t.agenda.free}</p>
                          <p className="mt-1 text-xs text-slate-400">{t.agenda.noneBooked}</p>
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
                                  <span className="font-semibold text-slate-800">{nameOf(a.pid)}</span>
                                  <span className={`ml-auto rounded-full px-2.5 py-0.5 text-[10px] font-bold ${real ? "bg-emerald-50 text-emerald-700" : canc ? "bg-rose-50 text-rose-600" : "bg-amber-50 text-amber-700"}`}>{t.agenda.status[a.status]}</span>
                                </div>
                                <div className="mt-2 flex flex-wrap items-center gap-1.5">
                                  <span className="text-xs text-slate-400">{brl(a.valor)}</span>
                                  <span className="rounded-full border border-slate-100 bg-slate-100 px-2 py-0.5 text-[10px] font-medium text-slate-500">{a.online ? t.agenda.mode.online : t.agenda.mode.inPerson}</span>
                                  <div className="ml-auto flex gap-1.5">
                                    {a.status === "agendada" && (
                                      <>
                                        <button type="button" onClick={() => setStatusAppt(a.id, "realizada")} className="cursor-pointer rounded-lg bg-emerald-600 px-2.5 py-1 text-[11px] font-semibold text-white hover:bg-emerald-700">{t.agenda.complete}</button>
                                        <button type="button" onClick={() => setStatusAppt(a.id, "cancelada")} className="cursor-pointer rounded-lg border border-rose-100 bg-rose-50 px-2.5 py-1 text-[11px] font-semibold text-rose-600 hover:bg-rose-100">{t.agenda.cancel}</button>
                                      </>
                                    )}
                                    {real && <button type="button" onClick={() => setView("prontuarios")} className="cursor-pointer rounded-lg border border-slate-200 bg-slate-50 px-2.5 py-1 text-[11px] font-semibold text-slate-600 hover:bg-slate-100">{t.agenda.viewRecord}</button>}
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
                  <p className="text-xs font-semibold uppercase tracking-[0.28em] text-[#5b4df0]">{t.patients.module}</p>
                  <h2 className="mt-1 text-2xl font-semibold text-slate-950">{t.patients.title}</h2>
                </div>
                <Image src="/projects/psique/image-btn-home-pacientes.png" alt="" width={90} height={90} className="hidden sm:block" />
              </header>
              <div className="rounded-3xl border border-slate-100 bg-white p-5 shadow-sm">
                <div className="grid gap-3 sm:grid-cols-2">
                  <input value={q} onChange={(e) => setQ(e.target.value)} placeholder={t.patients.search} className="rounded-2xl border border-slate-200 bg-slate-50/50 px-4 py-2.5 text-sm outline-none transition focus:border-slate-400 focus:bg-white" />
                  <select value={status} onChange={(e) => setStatus(e.target.value)} className="cursor-pointer rounded-2xl border border-slate-200 bg-white px-3 py-2.5 text-sm outline-none">
                    <option value="todos">{t.patients.statusAll}</option><option value="ativos">{t.patients.statusActive}</option><option value="inativos">{t.patients.statusInactive}</option>
                  </select>
                  <select value={sort} onChange={(e) => setSort(e.target.value)} className="cursor-pointer rounded-2xl border border-slate-200 bg-white px-3 py-2.5 text-sm outline-none">
                    <option value="recentes">{t.patients.sortRecent}</option><option value="nome">{t.patients.sortName}</option>
                  </select>
                  <div className="self-center px-2 text-xs font-bold uppercase tracking-wider text-slate-400 sm:text-right">{patients.length} {t.patients.count}</div>
                </div>
              </div>
              {patients.length === 0 && <div className="rounded-3xl border border-dashed border-slate-200 bg-slate-50/20 py-8 text-center text-sm font-medium text-slate-500">{t.patients.none}</div>}
              {patients.map((p) => (
                <div key={p.id} className="overflow-hidden rounded-3xl border border-slate-100 bg-white p-6 transition hover:-translate-y-0.5 hover:shadow-md">
                  <div className="text-xl font-bold text-slate-900">{p.nome}</div>
                  <div className="text-xs font-semibold uppercase tracking-wider text-slate-400">{t.patients.code}{p.id}</div>
                  <div className="flex flex-wrap gap-x-6 gap-y-1.5 pt-2 text-sm text-slate-600">
                    <span><strong className="font-medium text-slate-400">{t.patients.phone}</strong> {p.tel}</span>
                    <span><strong className="font-medium text-slate-400">{t.patients.email}</strong> {p.email}</span>
                    <span><strong className="font-medium text-slate-400">{t.patients.session}</strong> {brl(p.valor)}</span>
                    <span><strong className="font-medium text-slate-400">{t.patients.billing}</strong> <span className={p.pend ? "font-semibold text-rose-600" : "font-medium text-emerald-600"}>{p.pend ? t.patients.pending : t.patients.upToDate}</span></span>
                    <span className="font-medium text-slate-700"><span className="text-slate-400">{t.patients.last}</span> {p.ultima ? fmtLong(p.ultima) : t.patients.never}</span>
                  </div>
                </div>
              ))}
            </div>
          )}

          {view === "prontuarios" && (
            <div className="space-y-5">
              <div className="flex items-center justify-between rounded-3xl border border-blue-50 bg-[#F0F5FF] px-7 py-5">
                <div>
                  <p className="text-xs font-semibold uppercase tracking-[0.25em] text-blue-300">{t.patients.module}</p>
                  <h2 className="mt-1 text-2xl font-semibold text-slate-900 sm:text-3xl">{t.records.title}</h2>
                  <p className="mt-0.5 text-sm text-slate-500">{t.records.sub}</p>
                </div>
                <Image src="/projects/psique/image-btn-home-registros.png" alt="" width={110} height={110} className="hidden shrink-0 sm:block" />
              </div>

              <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                <div className="rounded-2xl border border-slate-100 bg-slate-50 p-5"><p className="text-xs font-semibold uppercase tracking-wider text-slate-500">{t.records.total}</p><p className="mt-1 text-3xl font-bold text-slate-800">{records.length}</p></div>
                <div className="rounded-2xl border border-amber-100 bg-amber-50 p-5"><p className="text-xs font-semibold uppercase tracking-wider text-amber-600">{t.records.restricted}</p><p className="mt-1 text-3xl font-bold text-amber-700">{restritos}</p></div>
              </div>

              <div className="flex justify-end">
                <button type="button" onClick={() => openEditor()} className="cursor-pointer rounded-xl bg-gradient-to-r from-slate-950 to-slate-700 px-4 py-2.5 font-medium text-white shadow-lg shadow-slate-950/20 transition hover:-translate-y-0.5 hover:shadow-xl">{t.records.newBtn}</button>
              </div>

              {records.length === 0 ? (
                <div className="rounded-3xl border border-dashed border-slate-200 bg-slate-50/30 py-16 text-center"><p className="text-sm font-medium text-slate-400">{t.records.empty}</p></div>
              ) : (
                <div className="grid gap-3">
                  {records.map((r) => (
                    <div key={r.id} className={`rounded-2xl border bg-white p-5 shadow-sm transition hover:shadow-md ${r.restrito ? "border-amber-200" : "border-slate-100"}`}>
                      <div className="flex flex-wrap items-start justify-between gap-3">
                        <div>
                          <div className="flex flex-wrap items-center gap-2">
                            <span className="font-semibold text-slate-900">{nameOf(r.pid) || `${t.records.patientFallback} #${r.pid}`}</span>
                            {r.restrito && <span className="rounded-full border border-amber-200 bg-amber-50 px-2.5 py-0.5 text-[11px] font-semibold text-amber-700">{t.records.badge}</span>}
                            {r.consulta && <span className="rounded-full border border-slate-100 bg-slate-50 px-2.5 py-0.5 text-[11px] text-slate-500">{t.records.appt}{r.consulta}</span>}
                          </div>
                          <p className="mt-0.5 text-xs text-slate-400">{fmtStamp(r.dt)}</p>
                        </div>
                        <button type="button" onClick={() => openEditor(r)} className="cursor-pointer rounded-xl border border-slate-200 bg-white px-3 py-1.5 text-xs font-semibold text-slate-600 transition hover:bg-slate-50">{t.records.edit}</button>
                      </div>
                      <p className="mt-3 line-clamp-2 border-t border-slate-50 pt-3 text-sm leading-relaxed text-slate-600">{r.evolucao.slice(0, 160) || t.records.noContent}{r.evolucao.length > 160 && "…"}</p>
                    </div>
                  ))}
                </div>
              )}
            </div>
          )}

          {view === "faturamento" && (
            <div className="space-y-5 min-w-0">
              <div className="flex items-center justify-between rounded-3xl border border-emerald-50 bg-[#F0FDF4] px-6 py-5">
                <div>
                  <p className="text-xs font-semibold uppercase tracking-[0.25em] text-emerald-400">{t.patients.module}</p>
                  <h2 className="mt-1 text-2xl font-semibold text-slate-900">{t.billing.title}</h2>
                  <p className="mt-0.5 text-sm capitalize text-slate-500">{monthLabel}</p>
                </div>
                <Image src="/projects/psique/image-btn-home-pagamentos.png" alt="" width={90} height={90} className="hidden sm:block" />
              </div>
              <div className="grid grid-cols-1 gap-3 sm:grid-cols-3">
                <div className="rounded-2xl border border-emerald-100 bg-emerald-50 p-4"><div className="mb-1 text-xs font-semibold uppercase tracking-wider text-emerald-600">{t.billing.received}</div><div className="text-xl font-bold text-emerald-700">{brl(sum("pago"))}</div><div className="mt-1 text-xs text-emerald-600">{t.billing.paidCount(pays.filter((p) => p.status === "pago").length)}</div></div>
                <div className="rounded-2xl border border-amber-100 bg-amber-50 p-4"><div className="mb-1 text-xs font-semibold uppercase tracking-wider text-amber-600">{t.billing.pending}</div><div className="text-xl font-bold text-amber-700">{brl(sum("pendente"))}</div><div className="mt-1 text-xs text-amber-600">{t.billing.pendCount(pendentes)}</div></div>
                <div className="rounded-2xl border border-slate-100 bg-slate-50 p-4"><div className="mb-1 text-xs font-semibold uppercase tracking-wider text-slate-500">{t.billing.totalSessions}</div><div className="text-xl font-bold text-slate-700">{pays.length}</div><div className="mt-1 text-xs text-slate-500">{t.billing.paidPend(pays.filter((p) => p.status === "pago").length, pendentes)}</div></div>
              </div>
              <div className="flex flex-wrap gap-2">
                {["todos", "pendente", "pago", "cancelado"].map((s) => (
                  <button key={s} type="button" onClick={() => setFiltro(s)} className={`cursor-pointer rounded-xl px-4 py-2 text-sm font-medium transition ${filtro === s ? "bg-slate-900 text-white" : "bg-slate-100 text-slate-600 hover:bg-slate-200"}`}>{t.billing.filters[s]}</button>
                ))}
              </div>
              <div className="grid gap-3">
                {shownPays.map((p) => (
                  <div key={p.id} className="flex flex-col justify-between gap-3 rounded-2xl border border-slate-100 bg-white p-4 shadow-sm transition hover:shadow-md sm:flex-row sm:items-center">
                    <div>
                      <div className="font-semibold text-slate-800">{nameOf(p.pid)}</div>
                      <div className="mt-0.5 text-xs text-slate-500">{t.billing.desc} · {t.billing.due} {fmtDate(p.venc)} · {t.billing.methods[p.metodo]}</div>
                      <div className="mt-0.5 text-[11px] text-slate-400">{t.billing.receipt} {p.recibo}</div>
                    </div>
                    <div className="flex items-center gap-3">
                      <div className="text-right">
                        <div className="text-lg font-bold text-slate-800">{brl(p.valor)}</div>
                        <span className={`inline-block rounded-full px-2.5 py-0.5 text-xs font-semibold ${p.status === "pago" ? "bg-emerald-100 text-emerald-800" : p.status === "pendente" ? "bg-amber-100 text-amber-800" : "bg-rose-100 text-rose-700"}`}>{t.billing.status[p.status]}</span>
                      </div>
                      <div className="flex flex-col gap-1.5">
                        {p.status === "pendente" && <button type="button" onClick={() => pagar(p.id)} className="cursor-pointer whitespace-nowrap rounded-lg border border-emerald-200 bg-emerald-50 px-3 py-1.5 text-xs font-semibold text-emerald-700 hover:bg-emerald-100">{t.billing.markPaid}</button>}
                        <button type="button" onClick={() => setRecibo(p)} className="cursor-pointer rounded-lg border border-slate-200 bg-slate-50 px-3 py-1.5 text-xs font-semibold text-slate-600 hover:bg-slate-100">{t.billing.viewReceipt}</button>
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
              <div className="mt-1 text-xs uppercase tracking-widest text-slate-400">{t.billing.modal.title}</div>
              <div className="mt-1 text-sm text-slate-500">{recibo.recibo}</div>
            </div>
            <div className="space-y-2.5 text-sm">
              {[[t.billing.modal.patient, nameOf(recibo.pid)], [t.billing.modal.description, t.billing.modal.descValue], [t.billing.modal.due, fmtDate(recibo.venc)], ...(recibo.pagoEm ? [[t.billing.modal.paidOn, fmtDate(recibo.pagoEm)]] : []), [t.billing.modal.method, t.billing.methods[recibo.metodo]]].map(([l, v]) => (
                <div key={l} className="flex justify-between"><span className="text-slate-500">{l}</span><span className="font-medium text-slate-800">{v}</span></div>
              ))}
            </div>
            <div className="mt-5 rounded-2xl bg-emerald-50 p-4 text-center">
              <div className="text-2xl font-bold text-emerald-700">{brl(recibo.valor)}</div>
              <div className="mt-1 text-xs uppercase tracking-wider text-emerald-600">{t.billing.status[recibo.status]}</div>
            </div>
            <button type="button" onClick={() => setRecibo(null)} className="mt-5 w-full cursor-pointer rounded-xl border border-slate-200 py-2.5 text-sm font-medium text-slate-600 hover:bg-slate-50">{t.billing.modal.close}</button>
          </div>
        </div>
      )}

      {ed && (
        <div className="absolute inset-0 z-10 flex items-center justify-center bg-black/40 p-3 backdrop-blur-sm">
          <form onSubmit={(e) => { e.preventDefault(); saveRecord(); }} className="flex h-full w-full flex-col overflow-hidden rounded-3xl bg-white p-5 shadow-2xl">
            <div className="mb-3 flex flex-wrap items-start justify-between gap-3 border-b border-slate-100 pb-3">
              <div>
                <h3 className="text-lg font-semibold text-slate-950">{ed.id ? t.records.editorEdit : t.records.editorNew}</h3>
                <p className="mt-1 text-xs text-slate-500">{t.records.hint}</p>
              </div>
              <label className="flex cursor-pointer select-none items-center gap-2 rounded-full border border-slate-200 bg-slate-50 px-3 py-1.5 text-xs text-slate-700">
                <input type="checkbox" checked={ed.restrito} onChange={(e) => setEd({ ...ed, restrito: e.target.checked })} className="rounded" />
                <span>{t.records.restrictedCb}</span>
              </label>
            </div>

            <div className="grid flex-1 gap-4 overflow-y-auto lg:grid-cols-[220px_minmax(0,1fr)] lg:overflow-hidden">
              <div className="flex flex-col justify-between rounded-2xl border border-slate-100 bg-slate-50 p-4">
                <div className="space-y-3">
                  <div>
                    <div className="mb-1 text-xs font-semibold uppercase tracking-wider text-slate-400">{t.records.linked}</div>
                    {ed.id ? <p className="text-sm font-bold text-slate-800">{nameOf(Number(ed.pid))}</p> : (
                      <select value={ed.pid} onChange={(e) => setEd({ ...ed, pid: Number(e.target.value) })} className="w-full rounded-xl border border-slate-200 bg-white px-3 py-2 text-sm text-slate-800 shadow-sm outline-none focus:border-slate-400">
                        <option value="">{t.records.selectPatient}</option>
                        {PATIENTS.map((p) => <option key={p.id} value={p.id}>{p.nome}</option>)}
                      </select>
                    )}
                  </div>
                  <div className="space-y-1 rounded-xl border border-amber-200 bg-amber-50 p-3 text-xs text-amber-800">
                    <p className="font-semibold">{t.records.noteTitle}</p>
                    <p>{t.records.note}</p>
                  </div>
                </div>
                {ed.error && <p className="mt-3 rounded-xl border border-rose-200 bg-rose-50 px-3 py-2 text-xs font-medium text-rose-700">{ed.error}</p>}
              </div>

              <div className="grid grid-cols-1 gap-3 pb-1 pr-1 md:grid-cols-2 lg:overflow-y-auto">
                <div className="flex flex-col space-y-1.5 rounded-xl border border-slate-200 bg-white p-3 transition focus-within:border-emerald-500 md:col-span-2">
                  <div className="flex items-center justify-between gap-2"><label htmlFor="rec-1" className="text-xs font-bold uppercase tracking-wider text-slate-700">{t.records.b1}</label><span className="text-[10px] text-slate-400">{t.records.b1Hint}</span></div>
                  <textarea id="rec-1" value={ed.evolucao} onChange={(e) => setEd({ ...ed, evolucao: e.target.value })} placeholder={t.records.b1Ph} className="min-h-[96px] w-full flex-1 resize-none border-0 bg-transparent p-0 text-sm leading-relaxed text-slate-800 outline-none placeholder:text-slate-400" />
                </div>
                <div className="flex flex-col space-y-1.5 rounded-xl border border-slate-200 bg-white p-3 transition focus-within:border-emerald-500">
                  <label htmlFor="rec-2" className="text-xs font-bold uppercase tracking-wider text-slate-700">{t.records.b2}</label>
                  <textarea id="rec-2" value={ed.pontos} onChange={(e) => setEd({ ...ed, pontos: e.target.value })} placeholder={t.records.b2Ph} className="min-h-[72px] w-full flex-1 resize-none border-0 bg-transparent p-0 text-sm leading-relaxed text-slate-800 outline-none placeholder:text-slate-400" />
                </div>
                <div className="flex flex-col space-y-1.5 rounded-xl border border-amber-200 bg-amber-50/30 p-3 transition focus-within:border-amber-500">
                  <label htmlFor="rec-3" className="text-xs font-bold uppercase tracking-wider text-amber-800">{t.records.b3}</label>
                  <textarea id="rec-3" value={ed.atencao} onChange={(e) => setEd({ ...ed, atencao: e.target.value })} placeholder={t.records.b3Ph} className="min-h-[72px] w-full flex-1 resize-none border-0 bg-transparent p-0 text-sm leading-relaxed text-slate-800 outline-none placeholder:text-amber-700" />
                </div>
                <div className="flex flex-col space-y-1.5 rounded-xl border border-slate-200 bg-white p-3 transition focus-within:border-emerald-500 md:col-span-2">
                  <div className="flex items-center justify-between gap-2"><label htmlFor="rec-4" className="text-xs font-bold uppercase tracking-wider text-slate-700">{t.records.b4}</label><span className="text-[10px] text-slate-400">{t.records.b4Hint}</span></div>
                  <textarea id="rec-4" value={ed.anot} onChange={(e) => setEd({ ...ed, anot: e.target.value })} placeholder={t.records.b4Ph} className="min-h-[56px] w-full flex-1 resize-none border-0 bg-transparent p-0 text-sm leading-relaxed text-slate-800 outline-none placeholder:text-slate-400" />
                </div>
              </div>
            </div>

            <div className="mt-3 flex justify-end gap-2 border-t border-slate-100 pt-3">
              <button type="button" onClick={() => setEd(null)} className="cursor-pointer rounded-xl px-4 py-2 text-sm text-slate-600 transition hover:bg-slate-100">{t.records.cancel}</button>
              <button type="submit" className="cursor-pointer rounded-xl bg-slate-900 px-5 py-2 text-sm font-medium text-white shadow-md transition hover:bg-slate-800">{t.records.save}</button>
            </div>
          </form>
        </div>
      )}
    </div>
  );
}
