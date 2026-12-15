import { test, before, after } from "node:test";
import assert from "node:assert/strict";
import type { Server } from "node:http";
import { criarServidor } from "../src/servidor.ts";

let servidor: Server;
let base: string;

before(async () => {
  servidor = criarServidor();
  await new Promise<void>((resolve) => servidor.listen(0, "127.0.0.1", resolve));
  const endereco = servidor.address();
  assert.ok(endereco && typeof endereco === "object");
  base = `http://127.0.0.1:${endereco.port}`;
});
after(() => servidor.close());

test("health e demo", async () => {
  const health = await (await fetch(`${base}/api/health`)).json();
  assert.deepEqual(health, { ok: true, agente: "ara502", porta: 5020 });
  const demo = await (await fetch(`${base}/api/demo`)).json();
  assert.equal(demo.resumo.faturamentoDoDia, 679);
  assert.equal(demo.resumo.ticketMedio, 113.17);
  assert.equal(demo.loja.produtos.length, 5);
});

test("página é a vitrine", async () => {
  const html = await (await fetch(`${base}/`)).text();
  assert.ok(html.includes("Vitrine") && html.includes("toldo") && html.includes("ABERTO") && html.includes("etiqueta"));
});

test("POST /api/margem e /api/analisar", async () => {
  const r = await fetch(`${base}/api/margem`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ preco: 59.9, custo: 28 }),
  });
  const m = await r.json();
  assert.equal(m.margem, 53.3);
  assert.equal(m.sobraFormatada, "R$ 31,90");

  const r2 = await fetch(`${base}/api/analisar`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({
      loja: {
        nome: "Teste",
        produtos: [{ nome: "Item", preco: 10, custo: 4, estoque: 1, estoqueMinimo: 2 }],
        vendas: [{ data: "2026-12-15", produto: "Item", quantidade: 2, valorUnitario: 10, cliente: "Ana" }],
      },
      referencia: "2026-12-15",
    }),
  });
  const resumo = await r2.json();
  assert.equal(resumo.alertas, 1);
  assert.equal(resumo.faturamentoDoDia, 20);
  assert.equal(resumo.ticketMedio, 20);
});
