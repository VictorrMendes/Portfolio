import { test, beforeEach, afterEach } from "node:test";
import assert from "node:assert/strict";
import { POST } from "../src/app/api/contact/route.ts";

const valid = { user_name: "Ana", user_email: "ana@exemplo.com", message: "Olá" };
const realFetch = globalThis.fetch;
let calls: unknown[];
let n = 0;
const ip = () => `10.0.0.${++n}`; // IP novo por teste: o limite é global ao módulo

const post = (body: unknown, addr = ip()) =>
  POST(new Request("http://x/api/contact", { method: "POST", headers: { "x-forwarded-for": addr }, body: typeof body === "string" ? body : JSON.stringify(body) }));

beforeEach(() => {
  calls = [];
  Object.assign(process.env, { EMAILJS_SERVICE_ID: "s", EMAILJS_TEMPLATE_ID: "t", EMAILJS_PUBLIC_KEY: "p", EMAILJS_PRIVATE_KEY: "k" });
  globalThis.fetch = (async (_url: unknown, init?: RequestInit) => { calls.push(JSON.parse(String(init?.body))); return new Response("ok", { status: 200 }); }) as typeof fetch;
});
afterEach(() => { globalThis.fetch = realFetch; });

test("mensagem válida é enviada uma vez, sem o campo honeypot", async () => {
  const res = await post(valid);
  assert.equal(res.status, 200);
  assert.equal(calls.length, 1);
  assert.deepEqual((calls[0] as { template_params: object }).template_params, valid);
});

test("honeypot preenchido responde 200 mas não envia", async () => {
  const res = await post({ ...valid, website: "spam" });
  assert.equal(res.status, 200);
  assert.equal(calls.length, 0);
});

test("JSON inválido, campos vazios e e-mail malformado dão 400", async () => {
  assert.equal((await post("{quebrado")).status, 400);
  assert.equal((await post({ ...valid, user_name: "  " })).status, 400);
  assert.equal((await post({ ...valid, user_email: "ana@exemplo" })).status, 400);
  assert.equal((await post({ ...valid, message: "x".repeat(5001) })).status, 400);
  assert.equal(calls.length, 0);
});

test("sexta tentativa do mesmo IP leva 429 e outro IP continua liberado", async () => {
  const a = ip();
  for (let i = 0; i < 5; i++) assert.equal((await post(valid, a)).status, 200);
  assert.equal((await post(valid, a)).status, 429);
  assert.equal((await post(valid)).status, 200);
});

test("sem credenciais do EmailJS responde 500 sem chamar o provedor", async () => {
  delete process.env.EMAILJS_PRIVATE_KEY;
  assert.equal((await post(valid)).status, 500);
  assert.equal(calls.length, 0);
});

test("falha do provedor vira 502", async () => {
  globalThis.fetch = (async () => new Response("boom", { status: 500 })) as typeof fetch;
  const log = console.error; console.error = () => {};
  try { assert.equal((await post(valid)).status, 502); } finally { console.error = log; }
});
