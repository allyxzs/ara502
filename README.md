# ARA 502 — Varejo & Lojas

![Demonstração do ARA 502](assets/demo.gif)

<img src="assets/logo.svg" width="96" alt="Logo do ARA 502">

**A vitrine da sua loja, só que local: estoque, vendas do dia, ticket médio, clientes e margem organizados na sua máquina — sem nuvem e sem fingir que é o sistema da loja.**

Família ARA 5xx (Agentes de Domínio). Local e privado: roda em `127.0.0.1:5020`, só com a biblioteca padrão do Node (TypeScript com type stripping, sem build), sem dependências, sem CDN e sem mandar dado algum para fora da máquina. Não emite nota fiscal, não consulta meio de pagamento e não substitui o sistema da loja ou o contador — preços, custos, estoque e vendas são os que você digita ou coloca no arquivo JSON.

## O que faz

- **Estoque com alerta de mínimo** — cada produto tem preço, custo, estoque e estoque mínimo; a situação sai como `ok`, `repor` (estoque ≤ mínimo) ou `esgotado`, com o valor total em estoque a custo e a preço.
- **Vendas do dia** — para o dia de referência: número de vendas, itens, faturamento e **ticket médio** (faturamento ÷ vendas).
- **Clientes recorrentes** — compras e total por cliente no período informado; recorrente é quem comprou 2 ou mais vezes, ordenado por número de compras.
- **Margem por produto** — `(preço − custo) ÷ preço`, em percentual sobre o preço de venda, com calculadora avulsa na CLI e na página.
- **Interface web** em forma de vitrine de loja de rua: letreiro pintado, toldo listrado com babado, vidro com reflexo, prateleira com etiquetas de preço penduradas por barbante (preço + margem), selos REPOR/ESGOTADO, placa ABERTO balançando e balcão de madeira com o caixa do dia, a caderneta de clientes e a calculadora de margem.
- **Gráfico SVG** gerado pelo próprio código (comando `grafico`), determinístico byte a byte.

## Exemplo conferido (demo)

`./bin/ara502 demo` usa dados fictícios fixos (dia de referência 2026-12-15) e imprime, entre outras linhas:

```text
Vendas do dia: 6 vendas · 10 itens · faturamento R$ 679,00 · ticket médio R$ 113,17
  Camiseta básica    R$ 59,90 · margem  53,3% · estoque  42 (mín. 10) · ok
  Tênis runner      R$ 349,90 · margem  40,0% · estoque   6 (mín. 8) · repor
  Mochila urbana    R$ 189,90 · margem  50,0% · estoque   0 (mín. 5) · esgotado
Alertas de estoque: 3 (1 esgotado) · valor em estoque R$ 2.942,00 a custo / R$ 6.021,90 a preço
  Marina   3 compra(s) · R$ 359,60 · recorrente
Clientes recorrentes: 3 de 5
```

![Vitrine do ARA 502](assets/print.png)

![Gráfico gerado pelo próprio ARA 502](assets/grafico.svg)

## Como rodar

Requer Node 22.18+ (type stripping nativo, zero dependências).

```bash
./bin/ara502 demo                            # demonstração determinística offline
./bin/ara502 analisar exemplo/loja.json      # resume sua loja JSON (dia da demo)
./bin/ara502 analisar minha.json 2026-12-15  # com dia de referência
./bin/ara502 margem 59.9 28                  # margem de 53,3% sobre o preço
./bin/ara502 grafico > assets/grafico.svg    # regenera o gráfico
./bin/ara502 serve                           # http://127.0.0.1:5020
./bin/ara502 --version
```

O formato do arquivo está em [`exemplo/loja.json`](exemplo/loja.json): `nome`, `produtos[]` (`nome`, `preco`, `custo`, `estoque`, `estoqueMinimo`) e `vendas[]` (`data`, `produto`, `quantidade`, `valorUnitario`, `cliente`).

## Interface web e API JSON

`./bin/ara502 serve` sobe só em localhost (`127.0.0.1:5020`):

| Rota | O que devolve |
|---|---|
| `GET /` | vitrine com toldo, etiquetas penduradas e balcão |
| `GET /api/health` | `{"ok":true,"agente":"ara502","porta":5020}` |
| `GET /api/demo` | `{loja, resumo}` da demo |
| `POST /api/analisar` | `{"loja": {...}, "referencia": "2026-12-15"}` → resumo |
| `POST /api/margem` | `{"preco":59.9,"custo":28}` → `{"margem":53.3,"sobra":31.9,...}` |

## Testes

```bash
make test    # node --test tests/*.test.ts
make check   # testes + gráfico com diff byte a byte + demo
make assets  # regenera print.png e demo.gif (Python + PIL)
```

Os testes cobrem vendas do dia/faturamento/ticket médio, alertas e valor de estoque, margem por produto, clientes recorrentes, dia sem vendas, demo e gráfico determinísticos, CLI e o servidor (`/api/health`, `/api/demo`, `/api/margem`, `/api/analisar`, página). O CI (`.github/workflows/ci.yml`, ubuntu-24.04) roda testes, demo, gráfico com diff e os comandos `analisar`/`margem`.

## Privacidade

Tudo local: nenhum dado de cliente, preço ou estoque sai da máquina, não há conta, telemetria nem rede externa. O servidor escuta apenas em `127.0.0.1`. Seus arquivos JSON ficam onde você os guardar.

## Licença

MIT — veja [LICENSE](LICENSE). Copyright (c) 2026 allyxzs.
