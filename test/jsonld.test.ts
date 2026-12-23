import { test } from "node:test";
import assert from "node:assert/strict";
import { buildSiteJsonLd } from "../src/lib/jsonld.ts";

type Node = Record<string, unknown> & { "@type": string; "@id": string };
const data = buildSiteJsonLd();
const graph = data["@graph"] as unknown as Node[];
const byType = (t: string) => graph.find((n) => n["@type"] === t)!;

test("@graph tem Person, WebSite e ProfilePage", () => {
  assert.equal(data["@context"], "https://schema.org");
  assert.deepEqual(graph.map((n) => n["@type"]).sort(), ["Person", "ProfilePage", "WebSite"]);
});

test("@ids únicos e referências apontam para @ids existentes", () => {
  const ids = graph.map((n) => n["@id"]);
  assert.equal(new Set(ids).size, ids.length);
  const ref = (v: unknown) => (v as { "@id": string })["@id"];
  const refs = [
    ref(byType("ProfilePage").mainEntity),
    ref(byType("ProfilePage").isPartOf),
    ref(byType("WebSite").publisher),
    ref(byType("WebSite").author),
  ];
  for (const r of refs) assert.ok(ids.includes(r), `@id inexistente: ${r}`);
  assert.ok(ids.includes("https://www.vmstorm.com.br/#person"));
});

test("urls, image e sameAs são https absolutos", () => {
  const person = byType("Person");
  for (const n of graph) assert.match(n.url as string, /^https:\/\//);
  assert.match(person.image as string, /^https:\/\/.+\/image_perfil\.png$/);
  for (const u of person.sameAs as string[]) assert.match(u, /^https:\/\//);
});

test("sem dados de contato no JSON", () => {
  const s = JSON.stringify(data);
  for (const bad of ["@gmail", "wa.me", "mailto", "telephone", "email"]) {
    assert.ok(!s.includes(bad), `contém ${bad}`);
  }
});

test("nenhum valor undefined, vazio ou null", () => {
  const walk = (v: unknown, path: string) => {
    assert.notEqual(v, undefined, path);
    assert.notEqual(v, null, path);
    if (typeof v === "string") assert.ok(v.trim() !== "", `vazio em ${path}`);
    else if (Array.isArray(v)) {
      assert.ok(v.length > 0, `array vazio em ${path}`);
      v.forEach((x, i) => walk(x, `${path}[${i}]`));
    } else if (typeof v === "object") {
      Object.entries(v as object).forEach(([k, x]) => walk(x, `${path}.${k}`));
    }
  };
  walk(data, "$");
});
