// ARA 502 — Varejo & Lojas. Núcleo local e determinístico: estoque com
// alerta de mínimo, vendas do dia, ticket médio, clientes recorrentes e
// margem por produto, com números informados pela própria loja. Não emite
// nota, não consulta meio de pagamento e não manda nada para a nuvem.

export interface Produto {
  nome: string;
  preco: number; // R$ de venda
  custo: number; // R$ de custo
  estoque: number; // unidades
  estoqueMinimo: number; // alerta quando estoque <= mínimo
}

export interface Venda {
  data: string; // AAAA-MM-DD
  produto: string;
  quantidade: number;
  valorUnitario: number; // R$ cobrado na venda
  cliente: string;
}

export interface Loja {
  nome: string;
  produtos: Produto[];
  vendas: Venda[];
}

export interface ProdutoResumo extends Produto {
  margem: number; // percentual sobre o preço de venda
  situacao: "ok" | "repor" | "esgotado";
  valorEstoqueCusto: number;
  valorEstoquePreco: number;
}

export interface ClienteResumo {
  cliente: string;
  compras: number;
  total: number;
  recorrente: boolean; // 2 ou mais compras no período informado
}

export interface Resumo {
  loja: string;
  referencia: string; // dia das vendas do dia
  produtos: ProdutoResumo[];
  alertas: number; // repor + esgotado
  esgotados: number;
  valorEstoqueCusto: number;
  valorEstoquePreco: number;
  vendasDoDia: number;
  itensDoDia: number;
  faturamentoDoDia: number;
  ticketMedio: number;
  clientes: ClienteResumo[];
  recorrentes: number;
  observacao: string;
}

export const OBSERVACAO =
  "Organização local apenas: preços, custos, estoque e vendas são os que você informou. Não emite nota fiscal nem substitui o sistema da loja ou o contador.";

const r2 = (v: number): number => Math.round(v * 100) / 100;
const r1 = (v: number): number => Math.round(v * 10) / 10;

/** Margem percentual sobre o preço de venda: (preço − custo) / preço. */
export function margem(preco: number, custo: number): number {
  if (preco <= 0) throw new Error("preço precisa ser positivo");
  if (custo < 0) throw new Error("custo não pode ser negativo");
  return r1(((preco - custo) / preco) * 100);
}

export function resumirProduto(p: Produto): ProdutoResumo {
  if (p.estoque < 0 || p.estoqueMinimo < 0) {
    throw new Error(`estoque negativo em "${p.nome}"`);
  }
  const situacao = p.estoque === 0 ? "esgotado" : p.estoque <= p.estoqueMinimo ? "repor" : "ok";
  return {
    ...p,
    margem: margem(p.preco, p.custo),
    situacao,
    valorEstoqueCusto: r2(p.estoque * p.custo),
    valorEstoquePreco: r2(p.estoque * p.preco),
  };
}

/** Resume a loja: estoque/margens e as vendas do dia de referência. */
export function analisar(loja: Loja, referencia: string): Resumo {
  if (!/^\d{4}-\d{2}-\d{2}$/.test(referencia)) {
    throw new Error(`referência inválida "${referencia}" (use AAAA-MM-DD)`);
  }
  const produtos = loja.produtos.map(resumirProduto);
  let vendasDoDia = 0;
  let itensDoDia = 0;
  let faturamentoDoDia = 0;
  const porCliente = new Map<string, { compras: number; total: number }>();
  for (const v of loja.vendas) {
    if (v.quantidade <= 0 || v.valorUnitario < 0) {
      throw new Error(`venda inválida de "${v.produto}" (quantidade/valor)`);
    }
    const total = v.quantidade * v.valorUnitario;
    const c = porCliente.get(v.cliente) ?? { compras: 0, total: 0 };
    c.compras += 1;
    c.total += total;
    porCliente.set(v.cliente, c);
    if (v.data === referencia) {
      vendasDoDia += 1;
      itensDoDia += v.quantidade;
      faturamentoDoDia += total;
    }
  }
  const clientes = [...porCliente.entries()]
    .map(([cliente, c]) => ({
      cliente,
      compras: c.compras,
      total: r2(c.total),
      recorrente: c.compras >= 2,
    }))
    .sort((a, b) => b.compras - a.compras || b.total - a.total || a.cliente.localeCompare(b.cliente));
  return {
    loja: loja.nome,
    referencia,
    produtos,
    alertas: produtos.filter((p) => p.situacao !== "ok").length,
    esgotados: produtos.filter((p) => p.situacao === "esgotado").length,
    valorEstoqueCusto: r2(produtos.reduce((s, p) => s + p.valorEstoqueCusto, 0)),
    valorEstoquePreco: r2(produtos.reduce((s, p) => s + p.valorEstoquePreco, 0)),
    vendasDoDia,
    itensDoDia,
    faturamentoDoDia: r2(faturamentoDoDia),
    ticketMedio: vendasDoDia > 0 ? r2(faturamentoDoDia / vendasDoDia) : 0,
    clientes,
    recorrentes: clientes.filter((c) => c.recorrente).length,
    observacao: OBSERVACAO,
  };
}

export const brl = (v: number): string =>
  "R$ " + v.toFixed(2).replace(".", ",").replace(/\B(?=(\d{3})+(?!\d))/g, ".");
