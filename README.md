# ⚡ Jean Energy Hub

Portfólio de **liderança empresarial / CEO** e ferramentas abertas de engenharia de energia de **Jean Emanoel Melo Moreira** — gestão executiva de operações e O&M em energia: solar fotovoltaica, eólica, BESS, datacenter/infraestrutura crítica, comissionamento e PCM. Inclui ainda uma área de vendas e conteúdo (TikTok Shop, e-commerce e LinkedIn).

🌐 **Site:** https://jeanmelomoreira-ops.github.io/jean-energy-hub/

## 🧰 Ferramentas

| Ferramenta | O que calcula |
|---|---|
| [👔 Liderança & CEO](lideranca.html) | Posicionamento executivo + painel: EBITDA, margem, custo por MWh, disponibilidade e payback |
| [🔋 BESS](tools/bess.html) | Energia útil, autonomia, DoD, eficiência round-trip, ciclos/ano e degradação |
| [☀️ Solar](tools/solar.html) | Geração diária/mensal/anual, performance ratio, fator de capacidade e receita estimada |
| [🌬️ Eólica](tools/eolica.html) | Geração anual, horas equivalentes, potência média e receita estimada |
| [🖥️ Datacenter](tools/datacenter.html) | PUE, DCiE, consumo, custo mensal e redundância N / N+1 / 2N |
| [🛠️ O&M — KPIs](tools/om-kpis.html) | Disponibilidade, MTBF e MTTR |
| [🛒 Vendas & Conteúdo](tools/vendas.html) | Preço/margem para TikTok Shop e e-commerce + gerador de roteiros e posts |

> As calculadoras são para estimativas rápidas. Valide sempre com o projeto, as fichas dos fabricantes e as normas aplicáveis.

## 🛠️ Stack

- HTML5, CSS3 e JavaScript puro — **sem dependências externas**
- Visual técnico escuro, responsivo, fontes do sistema
- Hospedagem: GitHub Pages

## ▶️ Rodar localmente

```bash
git clone https://github.com/jeanmelomoreira-ops/jean-energy-hub.git
cd jean-energy-hub
# abra o index.html no navegador, ou sirva a pasta:
python3 -m http.server 8000
# acesse http://localhost:8000
```

## 📁 Estrutura

```
index.html          → portfólio (hero, liderança, áreas, competências, ferramentas, vendas, contato)
lideranca.html      → liderança empresarial/CEO + painel executivo
tools/              → páginas das calculadoras e do gerador de conteúdo
assets/style.css    → tema visual compartilhado
assets/tools.js     → lógica de todas as calculadoras
```

## 👤 Autor

**Jean Emanoel Melo Moreira** — [@jeanmelomoreira-ops](https://github.com/jeanmelomoreira-ops)
Liderança empresarial & CEO em energia · O&M/PCM · Solar · Eólica · BESS · Datacenter · Comissionamento
