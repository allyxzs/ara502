// UI-objeto: vitrine de loja de rua — letreiro pintado, toldo listrado com
// babado, vidro com reflexo diagonal, prateleiras com etiquetas de preço
// penduradas por barbante, placa ABERTO balançando e balcão de madeira
// onde ficam o caixa do dia e a calculadora de margem. Sem CDN, sem fonte
// externa.
export const PAGINA_HTML = `<!DOCTYPE html>
<html lang="pt-BR"><head><meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>ARA 502 — Varejo &amp; Lojas · Vitrine</title>
<style>
*{box-sizing:border-box}body{margin:0;background:#5d6e63;background-image:repeating-linear-gradient(0deg,#5d6e63 0 26px,#55665b 26px 28px);font-family:Verdana,Geneva,sans-serif;color:#4a2c14;padding:28px 12px}
.loja{max-width:920px;margin:0 auto;background:#f3e5cd;border:6px solid #6b4423;border-radius:8px;overflow:hidden;box-shadow:0 22px 48px rgba(0,0,0,.5)}
.letreiro{background:#6b4423;color:#f7e8c8;text-align:center;padding:20px 16px 14px;position:relative}
.letreiro h1{margin:0;font-size:34px;letter-spacing:4px;text-transform:uppercase}
.letreiro p{margin:5px 0 0;font-style:italic;color:#e5cf9f;font-size:14px}
.numero{position:absolute;right:16px;top:16px;border:2px solid #c9a227;color:#f7e8c8;padding:4px 10px;border-radius:4px;letter-spacing:2px;font-size:13px}
.toldo{height:58px;background:repeating-linear-gradient(90deg,#a33b2e 0 46px,#f7efe0 46px 92px);position:relative;box-shadow:0 8px 12px rgba(0,0,0,.3)}
.toldo:after{content:"";position:absolute;left:0;right:0;bottom:-16px;height:16px;background:radial-gradient(circle at 23px -4px,transparent 20px,#a33b2e 21px);background-size:92px 16px;background-repeat:repeat-x;filter:drop-shadow(0 4px 3px rgba(0,0,0,.25))}
.vitrine{margin:30px 26px 0;background:linear-gradient(115deg,#dfe9e4 0 32%,#f4f8f2 32% 40%,#d5e2da 40% 100%);border:8px solid #6b4423;padding:22px 22px 8px;position:relative}
.aberto{position:absolute;top:14px;right:22px;background:#fdf8ea;border:2px solid #6b4423;color:#2e6b46;font-weight:bold;letter-spacing:3px;padding:7px 14px;transform-origin:top center;animation:balanco 3.2s ease-in-out infinite;box-shadow:0 4px 8px rgba(0,0,0,.25)}
@keyframes balanco{0%,100%{transform:rotate(-3deg)}50%{transform:rotate(3deg)}}
.prateleira{display:flex;gap:16px;flex-wrap:wrap;align-items:flex-end;border-bottom:10px solid #8a5a2e;padding:6px 4px 0;margin-bottom:22px}
.produto{flex:1 1 140px;text-align:center;position:relative;padding-bottom:12px}
.produto .desenho{font-size:15px;font-weight:bold;background:#fffdf4;border:2px solid #c9b18a;border-radius:8px;padding:16px 8px 12px;min-height:86px;display:flex;flex-direction:column;justify-content:center;gap:5px}
.produto .estoque{font-size:12px;color:#8a6a4a;font-weight:normal}
.etiqueta{display:inline-block;margin-top:14px;background:#fdf3c9;border:1.5px solid #c9a227;padding:6px 12px 7px;transform:rotate(-5deg);position:relative;box-shadow:2px 3px 0 rgba(74,44,20,.2)}
.etiqueta:before{content:"";position:absolute;top:-15px;left:50%;width:1.5px;height:15px;background:#8a6a4a}
.etiqueta:after{content:"";position:absolute;top:-4px;left:calc(50% - 4px);width:7px;height:7px;border:1.5px solid #8a6a4a;border-radius:50%;background:#f3e5cd}
.etiqueta b{font-size:19px;color:#a33b2e}.etiqueta small{display:block;color:#8a6a4a}
.selo{position:absolute;top:-10px;left:-6px;background:#c26d1b;color:#fff;font-size:10px;font-weight:bold;letter-spacing:1px;padding:4px 8px;transform:rotate(-8deg);z-index:2}
.selo.esgotado{background:#b03a2e}
.balcao{margin-top:26px;background:repeating-linear-gradient(90deg,#8a5a2e 0 110px,#7d5128 110px 113px);color:#fdf3dd;padding:20px 32px 28px;border-top:12px solid #6b4423}
.balcao h2{margin:6px 0 12px;font-size:17px;text-transform:uppercase;letter-spacing:2px;color:#f7e8c8}
.quadros{display:flex;gap:12px;flex-wrap:wrap}
.quadro{background:#fdf8ea;color:#4a2c14;padding:10px 16px;text-align:center;min-width:132px;border-radius:4px;box-shadow:0 4px 8px rgba(0,0,0,.3)}
.quadro b{display:block;font-size:21px}.quadro small{text-transform:uppercase;letter-spacing:1px;font-size:10px;color:#8a6a4a}
table{width:100%;border-collapse:collapse;background:#fdf8ea;color:#4a2c14;border-radius:4px;overflow:hidden}
th{text-align:left;padding:8px 12px;border-bottom:2px solid #6b4423;font-variant:small-caps;letter-spacing:1px}
td{padding:7px 12px;border-bottom:1px dotted #c9b18a}
.num{text-align:right}.recorrente{color:#2e6b46;font-weight:bold}
form{display:flex;gap:12px;flex-wrap:wrap;align-items:end}
label{font-size:12.5px;display:flex;flex-direction:column;gap:4px;color:#f7e8c8}
input{font-family:inherit;font-size:16px;padding:8px 10px;border:1px solid #c9b18a;border-radius:5px;background:#fffdf4;width:140px;color:#4a2c14}
button{font-family:inherit;background:#a33b2e;color:#fff;border:0;padding:11px 20px;border-radius:6px;cursor:pointer;font-weight:bold;letter-spacing:1px;box-shadow:0 4px 0 #6e261d}
button:active{transform:translateY(3px);box-shadow:0 1px 0 #6e261d}
#resultado{font-size:18px;font-weight:bold;color:#fdf3c9}
.rodape{margin:18px 0 0;font-size:12.5px;color:#e5cf9f}
@media(max-width:640px){.balcao{padding:18px}.vitrine{margin:26px 12px 0;padding:16px 12px 4px}.numero{position:static;display:inline-block;margin-top:8px}}
</style></head><body>
<div class="loja">
<header class="letreiro">
<h1>Loja de exemplo</h1>
<p>ARA 502 — Varejo &amp; Lojas · estoque, vitrine, vendas e clientes, só nesta máquina · dados fictícios</p>
<div class="numero">nº 502</div>
</header>
<div class="toldo" aria-hidden="true"></div>
<section class="vitrine" aria-label="Vitrine com produtos e etiquetas de preço">
<div class="aberto">ABERTO</div>
<div class="prateleira" id="prateleira"></div>
</section>
<section class="balcao">
<h2>No balcão — caixa do dia <span id="dia"></span></h2>
<div class="quadros" id="quadros"></div>
<h2 style="margin-top:24px">Caderneta de clientes</h2>
<table><thead><tr><th>Cliente</th><th class="num">Compras</th><th class="num">Total no período</th><th></th></tr></thead>
<tbody id="corpo-clientes"></tbody></table>
<h2 style="margin-top:24px">Calcular margem</h2>
<form id="form-margem">
<label>Preço de venda (R$)<input id="preco" type="number" step="0.01" value="59.90" required></label>
<label>Custo (R$)<input id="custo" type="number" step="0.01" value="28" required></label>
<button type="submit">Calcular</button>
<span id="resultado" aria-live="polite"></span>
</form>
<p class="rodape" id="observacao"></p>
<p class="rodape">Vitrine gerada localmente pelo ARA 502 · 127.0.0.1:5020 · nenhum dado sai da máquina.</p>
</section>
</div>
<script>
function brl(v){return 'R$ '+v.toFixed(2).replace('.',',').replace(/\\B(?=(\\d{3})+(?!\\d))/g,'.')}
fetch('/api/demo').then(function(r){return r.json()}).then(function(d){
  var r=d.resumo;
  document.getElementById('dia').textContent='('+r.referencia+')';
  document.getElementById('prateleira').innerHTML=r.produtos.map(function(p){
    var selo=p.situacao==='esgotado'?'<span class="selo esgotado">ESGOTADO</span>':
      p.situacao==='repor'?'<span class="selo">REPOR ESTOQUE</span>':'';
    return '<div class="produto">'+selo+'<div class="desenho">'+p.nome+
      '<span class="estoque">estoque '+p.estoque+' · mínimo '+p.estoqueMinimo+'</span></div>'+
      '<span class="etiqueta"><b>'+brl(p.preco)+'</b><small>margem '+p.margem.toFixed(1).replace('.',',')+'%</small></span></div>';
  }).join('');
  var quadros=[[r.vendasDoDia,'vendas hoje'],[r.itensDoDia,'itens'],[brl(r.faturamentoDoDia),'faturamento'],
    [brl(r.ticketMedio),'ticket médio'],[r.alertas,'alertas de estoque'],[brl(r.valorEstoqueCusto),'estoque a custo']];
  document.getElementById('quadros').innerHTML=quadros.map(function(q){
    return '<div class="quadro"><b>'+q[0]+'</b><small>'+q[1]+'</small></div>'}).join('');
  document.getElementById('corpo-clientes').innerHTML=r.clientes.map(function(c){
    return '<tr><td>'+c.cliente+'</td><td class="num">'+c.compras+'</td><td class="num">'+brl(c.total)+'</td>'+
      '<td class="'+(c.recorrente?'recorrente':'')+'">'+(c.recorrente?'recorrente':'')+'</td></tr>'}).join('');
  document.getElementById('observacao').textContent=r.observacao;
});
document.getElementById('form-margem').addEventListener('submit',function(ev){
  ev.preventDefault();
  fetch('/api/margem',{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify({
    preco:parseFloat(document.getElementById('preco').value),
    custo:parseFloat(document.getElementById('custo').value)})})
  .then(function(r){return r.json()}).then(function(d){
    document.getElementById('resultado').textContent=d.erro?d.erro:
      'Margem de '+d.margem.toFixed(1).replace('.',',')+'% · sobra '+d.sobraFormatada+' por unidade.';
  });
});
</script></body></html>
`;
