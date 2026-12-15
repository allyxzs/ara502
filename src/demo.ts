import { analisar, brl, type Loja } from "./varejo.ts";

// Dados fictícios e fixos da demo (offline, determinística).
export const REFERENCIA_DEMO = "2026-12-15";

export function lojaDemo(): Loja {
  return {
    nome: "Loja de exemplo",
    produtos: [
      { nome: "Camiseta básica", preco: 59.9, custo: 28, estoque: 42, estoqueMinimo: 10 },
      { nome: "Tênis runner", preco: 349.9, custo: 210, estoque: 6, estoqueMinimo: 8 },
      { nome: "Mochila urbana", preco: 189.9, custo: 95, estoque: 0, estoqueMinimo: 5 },
      { nome: "Boné", preco: 49.9, custo: 18, estoque: 25, estoqueMinimo: 10 },
      { nome: "Meia (par)", preco: 19.9, custo: 7, estoque: 8, estoqueMinimo: 12 },
    ],
    vendas: [
      { data: "2026-12-15", produto: "Camiseta básica", quantidade: 2, valorUnitario: 59.9, cliente: "Marina" },
      { data: "2026-12-15", produto: "Tênis runner", quantidade: 1, valorUnitario: 349.9, cliente: "Carlos" },
      { data: "2026-12-15", produto: "Boné", quantidade: 1, valorUnitario: 49.9, cliente: "Marina" },
      { data: "2026-12-15", produto: "Meia (par)", quantidade: 3, valorUnitario: 19.9, cliente: "Ana" },
      { data: "2026-12-15", produto: "Meia (par)", quantidade: 2, valorUnitario: 19.9, cliente: "Carlos" },
      { data: "2026-12-15", produto: "Camiseta básica", quantidade: 1, valorUnitario: 59.9, cliente: "João" },
      { data: "2026-12-10", produto: "Mochila urbana", quantidade: 1, valorUnitario: 189.9, cliente: "Marina" },
      { data: "2026-12-12", produto: "Camiseta básica", quantidade: 1, valorUnitario: 59.9, cliente: "Ana" },
      { data: "2026-12-08", produto: "Boné", quantidade: 1, valorUnitario: 49.9, cliente: "Pedro" },
    ],
  };
}

const pct = (v: number): string => v.toFixed(1).replace(".", ",") + "%";

export function rodarDemo(): string {
  const r = analisar(lojaDemo(), REFERENCIA_DEMO);
  const linhas: string[] = [
    "ARA 502 — Varejo & Lojas (demo local, dados fictícios)",
    `${r.loja} · dia de referência ${r.referencia}`,
    `Vendas do dia: ${r.vendasDoDia} vendas · ${r.itensDoDia} itens · faturamento ${brl(r.faturamentoDoDia)} · ticket médio ${brl(r.ticketMedio)}`,
    "Vitrine (preço · margem · estoque):",
    ...r.produtos.map(
      (p) =>
        `  ${p.nome.padEnd(16)} ${brl(p.preco).padStart(10)} · margem ${pct(p.margem).padStart(6)} · estoque ${String(p.estoque).padStart(3)} (mín. ${p.estoqueMinimo}) · ${p.situacao}`,
    ),
    `Alertas de estoque: ${r.alertas} (${r.esgotados} esgotado) · valor em estoque ${brl(r.valorEstoqueCusto)} a custo / ${brl(r.valorEstoquePreco)} a preço`,
    "Clientes (recorrente = 2+ compras no período):",
    ...r.clientes.map(
      (c) => `  ${c.cliente.padEnd(8)} ${c.compras} compra(s) · ${brl(c.total)}${c.recorrente ? " · recorrente" : ""}`,
    ),
    `Clientes recorrentes: ${r.recorrentes} de ${r.clientes.length}`,
    `Observação: ${r.observacao}`,
  ];
  return linhas.join("\n") + "\n";
}
