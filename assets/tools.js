"use strict";
const $=id=>document.getElementById(id);
const num=id=>{const v=parseFloat(($(id).value||"").replace(",","."));return isNaN(v)?0:v;};
const fmt=(v,d=2)=>v.toLocaleString("pt-BR",{minimumFractionDigits:d,maximumFractionDigits:d});
const brl=v=>v.toLocaleString("pt-BR",{style:"currency",currency:"BRL"});
function set(id,txt){const e=$(id);if(e)e.textContent=txt;}
function on(ids,fn){ids.forEach(id=>{const e=$(id);if(e)e.addEventListener("input",fn);});fn();}

/* BESS */
if($("bess-form"))on(["b-pot","b-cap","b-dod","b-ef","b-ciclos","b-deg"],()=>{
  const pot=num("b-pot"),cap=num("b-cap"),dod=num("b-dod")/100,ef=num("b-ef")/100,cic=num("b-ciclos"),deg=num("b-deg")/100;
  const util=cap*dod, entregue=util*ef, autonomia=pot>0?entregue/pot:0;
  const ano=entregue*cic, cap5=cap*Math.pow(1-deg,5), cap10=cap*Math.pow(1-deg,10);
  set("r-util",fmt(util,1)+" kWh");set("r-entregue",fmt(entregue,1)+" kWh");
  set("r-autonomia",fmt(autonomia,2)+" h");set("r-taxa",cap>0?fmt(pot/cap,2)+" C":"—");
  set("r-ano",fmt(ano/1000,2)+" MWh/ano");set("r-cap5",fmt(cap5,1)+" kWh");set("r-cap10",fmt(cap10,1)+" kWh");
});

/* Solar */
if($("solar-form"))on(["s-pot","s-hsp","s-pr","s-tarifa","s-deg"],()=>{
  const pot=num("s-pot"),hsp=num("s-hsp"),pr=num("s-pr")/100,tar=num("s-tarifa"),deg=num("s-deg")/100;
  const dia=pot*hsp*pr,mes=dia*30.44,ano=dia*365;
  let total25=0;for(let i=0;i<25;i++)total25+=ano*Math.pow(1-deg,i);
  set("r-dia",fmt(dia,1)+" kWh");set("r-mes",fmt(mes,0)+" kWh");set("r-ano",fmt(ano/1000,2)+" MWh");
  set("r-fc",fmt(hsp*pr/24*100,1)+" %");set("r-receita",brl(ano*tar));set("r-25",fmt(total25/1000,1)+" MWh");
});

/* Eólica */
if($("eolica-form"))on(["e-pot","e-fc","e-disp","e-tarifa"],()=>{
  const pot=num("e-pot"),fc=num("e-fc")/100,disp=num("e-disp")/100,tar=num("e-tarifa");
  const ano=pot*8760*fc*disp, media=pot*fc*disp;
  set("r-ano",fmt(ano,1)+" MWh/ano");set("r-mes",fmt(ano/12,1)+" MWh/mês");
  set("r-media",fmt(media,2)+" MW");set("r-heq",fmt(8760*fc*disp,0)+" h/ano");
  set("r-receita",brl(ano*1000*tar));
});

/* Datacenter */
if($("dc-form"))on(["d-it","d-pue","d-tarifa","d-red"],()=>{
  const it=num("d-it"),pue=num("d-pue"),tar=num("d-tarifa"),red=$("d-red").value;
  const total=it*pue,over=total-it,mes=total*24*30.44,custo=mes*tar,ano=total*8760;
  const cap={N:it,"N+1":it*1.5,"2N":it*2}[red]||it;
  set("r-total",fmt(total,0)+" kW");set("r-over",fmt(over,0)+" kW");
  set("r-dcie",pue>0?fmt(100/pue,1)+" %":"—");set("r-mes",fmt(mes/1000,1)+" MWh/mês");
  set("r-custo",brl(custo));set("r-ano",fmt(ano/1000,0)+" MWh/ano");set("r-cap",fmt(cap,0)+" kW");
});

/* O&M KPIs */
if($("om-form"))on(["o-horas","o-falhas","o-reparo","o-planejado"],()=>{
  const h=num("o-horas"),f=num("o-falhas"),rep=num("o-reparo"),plan=num("o-planejado");
  const mtbf=f>0?h/f:0, mttr=f>0?rep/f:0;
  const disp=(h+rep)>0?h/(h+rep)*100:0, dispPlan=(h+rep+plan)>0?h/(h+rep+plan)*100:0;
  set("r-mtbf",f>0?fmt(mtbf,1)+" h":"sem falhas");set("r-mttr",f>0?fmt(mttr,2)+" h":"—");
  set("r-disp",fmt(disp,2)+" %");set("r-disp-plan",fmt(dispPlan,2)+" %");
  set("r-indisp",fmt(rep+plan,1)+" h");
});

/* Vendas: margem/preço */
if($("vendas-form"))on(["v-custo","v-frete","v-comissao","v-taxa","v-margem"],()=>{
  const custo=num("v-custo"),frete=num("v-frete"),com=num("v-comissao")/100,taxa=num("v-taxa"),marg=num("v-margem")/100;
  const base=custo+frete+taxa, denom=1-com-marg;
  if(denom<=0){set("r-preco","margem+comissão ≥ 100%");set("r-lucro","—");set("r-comissao","—");return;}
  const preco=base/denom, lucro=preco*marg, comissao=preco*com;
  set("r-preco",brl(preco));set("r-lucro",brl(lucro));set("r-comissao",brl(comissao));
  set("r-markup",custo>0?fmt(preco/custo,2)+"×":"—");
});

/* Vendas: gerador de roteiro/post */
function gerarTexto(){
  const canal=$("g-canal").value,prod=$("g-produto").value.trim()||"[produto]",
    ben=$("g-beneficio").value.trim()||"[benefício principal]",
    dor=$("g-dor").value.trim()||"[problema que resolve]",
    cta=$("g-cta").value.trim()||"Garanta o seu pelo link!";
  let t="";
  if(canal==="tiktok"){
    t=`🎬 ROTEIRO TIKTOK SHOP — ${prod}\n\n`+
    `[0–3s · GANCHO] "Você ainda sofre com ${dor}? Olha isso aqui 👇"\n`+
    `[3–15s · DEMONSTRAÇÃO] Mostre o ${prod} em uso, de perto, sem corte. Fale: "${ben}."\n`+
    `[15–25s · PROVA] Mostre o antes/depois ou o resultado na prática. Reforce o benefício com um exemplo real.\n`+
    `[25–30s · CTA] "${cta}" Aponte para o carrinho laranja e fixe o comentário com o link.\n\n`+
    `📌 Legenda: ${prod} — ${ben}. ${cta}\n#tiktokshop #achadinhos #${prod.toLowerCase().replace(/[^a-z0-9]+/g,"")}`;
  }else{
    t=`💼 POST LINKEDIN — ${prod}\n\n`+
    `Quem trabalha com ${dor} sabe o custo de não resolver isso.\n\n`+
    `É por isso que apresento o ${prod}: ${ben}.\n\n`+
    `Na prática, isso significa menos retrabalho, mais previsibilidade e resultado mensurável para a operação.\n\n`+
    `${cta}\n\n`+
    `E você, como tem lidado com ${dor} na sua rotina? Comenta aqui 👇\n\n`+
    `#energia #engenharia #inovacao #produtividade`;
  }
  $("g-out").value=t;
}
if($("gerador-form")){
  ["g-canal","g-produto","g-beneficio","g-dor","g-cta"].forEach(id=>$(id).addEventListener("input",gerarTexto));
  gerarTexto();
  $("g-copy").addEventListener("click",async()=>{
    try{await navigator.clipboard.writeText($("g-out").value);$("g-copy").textContent="Copiado ✓";}
    catch(e){$("g-out").select();document.execCommand("copy");$("g-copy").textContent="Copiado ✓";}
    setTimeout(()=>$("g-copy").textContent="Copiar texto",2000);
  });
}

/* Painel executivo / CEO */
if($("exec-form"))on(["x-receita","x-om","x-outros","x-geracao","x-hdisp","x-htotal","x-capex","x-periodos"],()=>{
  const rec=num("x-receita"),om=num("x-om"),out=num("x-outros"),ger=num("x-geracao");
  const hdisp=num("x-hdisp"),htotal=num("x-htotal"),capex=num("x-capex"),per=num("x-periodos");
  const custos=om+out, ebitda=rec-custos;
  const margem=rec>0?ebitda/rec*100:0;
  const custoMwh=ger>0?custos/ger:0, receitaMwh=ger>0?rec/ger:0;
  const disp=htotal>0?hdisp/htotal*100:0;
  const ebitdaAno=ebitda*per;
  const payback=ebitdaAno>0?capex/ebitdaAno:0;
  set("r-ebitda",brl(ebitda));set("r-margem",fmt(margem,1)+" %");
  set("r-custo-mwh",ger>0?brl(custoMwh):"—");set("r-receita-mwh",ger>0?brl(receitaMwh):"—");
  set("r-disp-exec",htotal>0?fmt(disp,2)+" %":"—");set("r-ebitda-ano",brl(ebitdaAno));
  set("r-payback",ebitdaAno>0?fmt(payback,1)+" anos":"sem EBITDA positivo");
});
