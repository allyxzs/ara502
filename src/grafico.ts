import { analisar, brl } from "./varejo.ts";
import { lojaDemo, REFERENCIA_DEMO } from "./demo.ts";

// Gráfico determinístico gerado pelo próprio código: margem por produto e
// estoque contra o mínimo, com os dados fictícios da demo.
export function graficoSVG(): string {
  const r = analisar(lojaDemo(), REFERENCIA_DEMO);
  const cores: Record<string, string> = { ok: "#2e6b46", repor: "#c26d1b", esgotado: "#b03a2e" };
  const partes: string[] = [
    '<svg xmlns="http://www.w3.org/2000/svg" width="820" height="460" viewBox="0 0 820 460" role="img" aria-label="Margens e estoque da demo do ARA 502">',
    '<rect width="820" height="460" fill="#f7efe0"/>',
    '<text x="40" y="48" font-family="Georgia,serif" font-size="26" fill="#4a2c14">ARA 502 — Varejo &amp; Lojas</text>',
    '<text x="40" y="74" font-family="Georgia,serif" font-size="14" fill="#8a6a4a">Margem por produto (sobre o preço) · cor = situação do estoque · dados fictícios da demo</text>',
  ];
  let y = 104;
  for (const p of r.produtos) {
    const largura = Math.round((p.margem / 100) * 340);
    partes.push(`<text x="40" y="${y + 14}" font-family="Georgia,serif" font-size="15" fill="#4a2c14">${p.nome}</text>`);
    partes.push(`<rect x="230" y="${y}" width="340" height="16" rx="4" fill="#eadfc8"/>`);
    partes.push(`<rect x="230" y="${y}" width="${largura}" height="16" rx="4" fill="${cores[p.situacao]}"/>`);
    partes.push(
      `<text x="582" y="${y + 14}" font-family="Georgia,serif" font-size="13" fill="${cores[p.situacao]}">${p.margem.toFixed(1).replace(".", ",")}% · estoque ${p.estoque}/${p.estoqueMinimo} · ${p.situacao}</text>`,
    );
    y += 38;
  }
  y += 12;
  partes.push(
    `<text x="40" y="${y}" font-family="Georgia,serif" font-size="16" fill="#4a2c14">Dia ${r.referencia}: ${r.vendasDoDia} vendas · faturamento ${brl(r.faturamentoDoDia)} · ticket médio ${brl(r.ticketMedio)} · ${r.alertas} alertas de estoque</text>`,
  );
  partes.push('<text x="40" y="440" font-family="Georgia,serif" font-size="12" fill="#a08a68">Não emite nota fiscal. Gráfico gerado pelo próprio ARA 502 (comando grafico).</text>');
  partes.push("</svg>");
  return partes.join("\n") + "\n";
}
