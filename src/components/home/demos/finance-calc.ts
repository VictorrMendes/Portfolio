export type Tipo = "entrada" | "saida" | "credito";
export type Lanc = { id: number; tipo: Tipo; valor: number; data: string; desc: string; cat: string };
export type Conta = { id: number; desc: string; valor: number; venc: string; pago: boolean };

export const ym = (d: string) => d.slice(0, 7);
export const sum = (l: Lanc[], t: Tipo) => l.filter((x) => x.tipo === t).reduce((a, x) => a + x.valor, 0);

/** Saldo do mês `k` ("AAAA-MM"): acumulado dos meses anteriores + movimentos do mês, e projeção descontando as contas ainda pendentes. */
export function resumoMes(lanc: Lanc[], contas: Conta[], k: string) {
  const doMes = lanc.filter((l) => ym(l.data) === k);
  const anteriores = lanc.filter((l) => ym(l.data) < k);
  const acumAnt = sum(anteriores, "entrada") - sum(anteriores, "saida") - sum(anteriores, "credito");
  const entradas = sum(doMes, "entrada"), saidas = sum(doMes, "saida"), credito = sum(doMes, "credito");
  const saldo = acumAnt + entradas - saidas - credito;
  const pendMes = contas.filter((c) => !c.pago && ym(c.venc) === k).reduce((a, c) => a + c.valor, 0);
  return { doMes, entradas, saidas, credito, saldo, pendMes, projetado: saldo - pendMes, pct: Math.min(100, (pendMes / (saldo || 1)) * 100) };
}
