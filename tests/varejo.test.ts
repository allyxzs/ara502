import { test } from "node:test";
import assert from "node:assert/strict";
import { analisar, brl, margem } from "../src/varejo.ts";
import { lojaDemo, REFERENCIA_DEMO } from "../src/demo.ts";

test("vendas do dia, faturamento e ticket médio da demo", () => {
  const r = analisar(lojaDemo(), REFERENCIA_DEMO);
  assert.equal(r.vendasDoDia, 6);
  assert.equal(r.itensDoDia, 10);
  assert.equal(r.faturamentoDoDia, 679);
  assert.equal(r.ticketMedio, 113.17);
});

test("estoque: alertas, esgotado e valor em estoque", () => {
  const r = analisar(lojaDemo(), REFERENCIA_DEMO);
  assert.equal(r.alertas, 3);
  assert.equal(r.esgotados, 1);
  assert.equal(r.valorEstoqueCusto, 2942);
  assert.equal(r.valorEstoquePreco, 6021.9);
  const situacoes = Object.fromEntries(r.produtos.map((p) => [p.nome, p.situacao]));
  assert.deepEqual(situacoes, {
    "Camiseta básica": "ok",
    "Tênis runner": "repor",
    "Mochila urbana": "esgotado",
    "Boné": "ok",
    "Meia (par)": "repor",
  });
});

test("margem por produto", () => {
  assert.equal(margem(59.9, 28), 53.3);
  assert.equal(margem(349.9, 210), 40);
  assert.equal(margem(100, 100), 0);
  assert.throws(() => margem(0, 10));
  const r = analisar(lojaDemo(), REFERENCIA_DEMO);
  assert.deepEqual(
    r.produtos.map((p) => p.margem),
    [53.3, 40, 50, 63.9, 64.8],
  );
});

test("clientes recorrentes ordenados por compras", () => {
  const r = analisar(lojaDemo(), REFERENCIA_DEMO);
  assert.equal(r.recorrentes, 3);
  assert.deepEqual(
    r.clientes.map((c) => [c.cliente, c.compras, c.total, c.recorrente]),
    [
      ["Marina", 3, 359.6, true],
      ["Carlos", 2, 389.7, true],
      ["Ana", 2, 119.6, true],
      ["João", 1, 59.9, false],
      ["Pedro", 1, 49.9, false],
    ],
  );
  assert.match(r.observacao, /Não emite nota fiscal/);
});

test("dia sem vendas e formatação em reais", () => {
  const r = analisar(lojaDemo(), "2026-12-01");
  assert.equal(r.vendasDoDia, 0);
  assert.equal(r.ticketMedio, 0);
  assert.equal(brl(679), "R$ 679,00");
  assert.equal(brl(6021.9), "R$ 6.021,90");
});
