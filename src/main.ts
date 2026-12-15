// ARA 502 — Varejo & Lojas: estoque, vitrine, vendas e clientes da loja.
import { readFileSync } from "node:fs";
import { analisar, brl, margem, type Loja } from "./varejo.ts";
import { REFERENCIA_DEMO, rodarDemo } from "./demo.ts";
import { graficoSVG } from "./grafico.ts";
import { servir } from "./servidor.ts";

export const VERSAO = "1.0.0";

const USO = `ARA 502 — Varejo & Lojas (local e privado)
Uso:
  ara502 demo                                   demonstração determinística offline
  ara502 analisar arquivo.json [AAAA-MM-DD]     resume uma loja JSON (exemplo/loja.json)
  ara502 margem <preco> <custo>                 margem percentual sobre o preço
  ara502 grafico                                gráfico SVG no stdout
  ara502 serve                                  interface web em http://127.0.0.1:5020
  ara502 --version | --help
Não emite nota fiscal: preços, custos e estoque são os que você informar.
`;

function numero(v: string | undefined, nome: string): number {
  const n = Number(v?.replace(",", "."));
  if (v === undefined || Number.isNaN(n)) throw new Error(`${nome} precisa ser número (recebido: ${v})`);
  return n;
}

export function executar(args: string[]): void {
  const [comando, ...resto] = args;
  switch (comando) {
    case undefined:
    case "--help":
    case "-h":
    case "help":
      process.stdout.write(USO);
      break;
    case "--version":
    case "version":
      console.log("ara502", VERSAO);
      break;
    case "demo":
      process.stdout.write(rodarDemo());
      break;
    case "grafico":
      process.stdout.write(graficoSVG());
      break;
    case "analisar": {
      if (!resto[0]) throw new Error("uso: ara502 analisar arquivo.json [AAAA-MM-DD]");
      const loja = JSON.parse(readFileSync(resto[0], "utf-8")) as Loja;
      console.log(JSON.stringify(analisar(loja, resto[1] ?? REFERENCIA_DEMO), null, 2));
      break;
    }
    case "margem": {
      const preco = numero(resto[0], "preço");
      const custo = numero(resto[1], "custo");
      const m = margem(preco, custo);
      console.log(
        `Margem de ${m.toFixed(1).replace(".", ",")}% sobre o preço (preço ${brl(preco)}, custo ${brl(custo)}, sobra ${brl(preco - custo)} por unidade).`,
      );
      break;
    }
    case "serve":
      servir();
      break;
    default:
      process.stdout.write(USO);
      process.exitCode = 2;
  }
}

if (import.meta.url === `file://${process.argv[1]}`) {
  try {
    executar(process.argv.slice(2));
  } catch (e) {
    console.error("erro:", e instanceof Error ? e.message : e);
    process.exit(1);
  }
}
