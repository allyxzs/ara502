import { test } from "node:test";
import assert from "node:assert/strict";
import { rodarDemo } from "../src/demo.ts";
import { graficoSVG } from "../src/grafico.ts";

test("demo determinística com valores conferidos", () => {
  const a = rodarDemo();
  assert.equal(a, rodarDemo());
  for (const trecho of [
    "faturamento R$ 679,00",
    "ticket médio R$ 113,17",
    "Alertas de estoque: 3 (1 esgotado)",
    "Clientes recorrentes: 3 de 5",
    "Não emite nota fiscal",
  ]) {
    assert.ok(a.includes(trecho), `demo sem ${trecho}`);
  }
});

test("gráfico determinístico", () => {
  const g = graficoSVG();
  assert.equal(g, graficoSVG());
  assert.ok(g.includes("Mochila urbana") && g.includes("64,8%") && g.includes("R$ 679,00"));
});
