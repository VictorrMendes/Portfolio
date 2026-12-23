import { test } from "node:test";
import assert from "node:assert/strict";
import { resumoMes, type Lanc, type Conta } from "../src/components/home/demos/finance-calc.ts";

const l = (id: number, tipo: Lanc["tipo"], valor: number, data: string): Lanc => ({ id, tipo, valor, data, desc: "x", cat: "x" });
const c = (id: number, valor: number, venc: string, pago = false): Conta => ({ id, desc: "x", valor, venc, pago });

test("saldo do mês = entradas - saídas - cartão", () => {
  const r = resumoMes([l(1, "entrada", 1000, "2026-12-01"), l(2, "saida", 200, "2026-12-02"), l(3, "credito", 300, "2026-12-03")], [], "2026-12");
  assert.equal(r.saldo, 500);
});

test("saldo acumula os meses anteriores e ignora os futuros", () => {
  const r = resumoMes([l(1, "entrada", 1000, "2026-11-10"), l(2, "saida", 400, "2026-11-12"), l(3, "entrada", 100, "2026-12-01"), l(4, "saida", 999, "2027-01-01")], [], "2026-12");
  assert.equal(r.saldo, 700);
});

test("projeção desconta só contas pendentes do mês", () => {
  const r = resumoMes([l(1, "entrada", 1000, "2026-12-01")], [c(1, 100, "2026-12-20"), c(2, 50, "2026-12-21", true), c(3, 70, "2027-01-05")], "2026-12");
  assert.equal(r.pendMes, 100);
  assert.equal(r.projetado, 900);
  assert.equal(r.pct, 10);
});

test("barra limitada a 100% e sem NaN quando o saldo é zero", () => {
  const r = resumoMes([], [c(1, 500, "2026-12-20")], "2026-12");
  assert.equal(r.saldo, 0);
  assert.equal(r.pct, 100);
  assert.ok(Number.isFinite(r.pct));
});
