# Key visual: anúncios Google PMax e Meta Ads

Fonte única: `key-visual.html` (um formato por `?f=`). Para regerar os PNGs: `node scripts/anuncios.mjs`.

## Arquivos (pasta `png/`)

| Arquivo | Onde usar |
|---|---|
| `meta-feed-4x5-1080x1350.png` | Meta: Feed do Instagram e Facebook (formato preferido) |
| `meta-feed-1x1-1080x1080.png` | Meta: Feed, Marketplace, coluna da direita |
| `meta-stories-reels-9x16-1080x1920.png` | Meta: Stories e Reels |
| `pmax-paisagem-1.91x1-1200x628.png` | PMax: imagem paisagem (obrigatória) |
| `pmax-quadrado-1x1-1200x1200.png` | PMax: imagem quadrada (obrigatória) |
| `pmax-retrato-4x5-960x1200.png` | PMax: imagem retrato (recomendada) |
| `pmax-logo-1x1-1200x1200.png` | PMax: logo quadrado (obrigatório) |
| `pmax-logo-4x1-1200x300.png` | PMax: logo paisagem (opcional) |

## Variante sem foto

Cada arquivo acima (exceto os logos) tem uma versão `-sem-foto.png`: no lugar da foto entra uma
ilustração flat de um gerenciador de campanhas (cards de métricas, gráfico e tabela), feita só com
formas, sem números, textos ou logos de terceiros. Gerada com `?v=sem-foto` no `key-visual.html`.

Mais duas variantes sem foto, no mesmo estilo:
- `-serp.png`: página de resultados de busca com o anúncio patrocinado em destaque no topo,
  orgânicos abaixo e mapa local ao lado (`?v=serp`).
- `-insta.png`: celular com o feed do Instagram e um post patrocinado com faixa de CTA (`?v=insta`).

## Versão para clínicas (sem foto)

Em `png/clinicas/`: título "**Mais pacientes** para sua clínica com tráfego pago" e apoio "Google Ads e
Meta Ads para clínicas e consultórios" (`?h=clinicas`), com três ilustrações:
- `-agenda`: semana de consultas lotada com aviso de novo agendamento (Meta e PMax);
- `-serp`: busca com o anúncio em destaque e mapa local (Meta);
- `-insta`: post patrocinado no feed (Meta).

Fundo escuro e claro (`-claro`). Para o PMax use as imagens `-agenda` com estes textos:

**Títulos (até 30)**
1. Tráfego Pago para Clínicas
2. Mais Pacientes na Agenda
3. Google Ads para Clínicas
4. Meta Ads para Clínicas
5. Agenda Cheia com Anúncios
6. Diagnóstico Gratuito
7. 50% OFF nos 6 Primeiros Meses
8. Especialista Google Ads
9. Agendamentos pelo WhatsApp
10. Anúncios para Consultórios

**Títulos longos (até 90)**
1. Mais pacientes para sua clínica com Google Ads e Meta Ads, medidos no GA4
2. Tráfego pago para clínicas e consultórios: 50% de desconto nos 6 primeiros meses

**Descrições (a 1ª até 60, as demais até 90)**
1. Google Ads e Meta Ads para clínicas e consultórios.
2. Campanhas para clínicas com agendamentos medidos no GA4 e otimização toda semana.
3. Peça seu diagnóstico gratuito e descubra quanto sua clínica perde em anúncios hoje.

## Fundo claro

Todas as versões e formatos acima também existem com fundo claro (#f7fafd) em `png/fundo-claro/`,
com o sufixo `-claro` (`?t=claro`). Logo colorido, textos escuros e destaques em azul ("mais leads")
e vermelho ("50%"), porque o amarelo não tem contraste sobre fundo claro.

## Título "mais vendas" (sem foto)

Em `png/mais-vendas/`: "Tráfego pago para você conquistar **mais vendas**", com o destaque em verde,
nas versões sem foto (`-sem-foto`, `-serp`, `-insta`), fundo escuro e claro (`-claro`). Só formatos do
Meta: as imagens do PMax não têm título, então servem as mesmas. Para o PMax, some aos títulos:
"Mais Vendas com Tráfego Pago" (28) e "Conquiste Mais Vendas" (21).

## Regras seguidas

- **PMax sem texto, logo ou botão sobre a imagem.** O Google limita ou reprova imagens assim e
  monta o anúncio com os títulos e descrições abaixo. A mensagem do PMax vem dos textos.
- **Stories/Reels:** o conteúdo importante fica entre 250 px do topo e 670 px da base
  (área coberta pela interface do Reels). O que está na base é só decoração.
- **Meta:** o CTA desenhado repete o botão nativo; escolha "Saiba mais" ou "Enviar mensagem"
  (WhatsApp) no gerenciador para combinar com "Quero meu diagnóstico".

## Textos para o PMax (limites conferidos)

**Títulos (até 30 caracteres)**
1. Tráfego Pago com Especialista
2. Google Ads e Meta Ads
3. Especialista Google Ads
4. Mais Leads no WhatsApp
5. Diagnóstico Gratuito
6. 50% OFF nos 6 Primeiros Meses
7. Mensuração Real no GA4
8. Otimização Toda Semana
9. Contas 100% no Seu Nome
10. Certificado pelo Google
11. 16 Anos em Tráfego Pago
12. Pare de Queimar Verba
13. Gestão de Tráfego Pago
14. Anúncios que Geram Clientes
15. Fale Comigo no WhatsApp

**Títulos longos (até 90)**
1. Tráfego pago para você conquistar mais leads, com Google Ads e Meta Ads
2. Gestão de Google Ads e Meta Ads com mensuração real no GA4 e foco em lead qualificado
3. Especialista Certificado Google Ads: 50% de desconto nos 6 primeiros meses de gestão
4. Pare de queimar verba: campanhas medidas no GA4 e otimizadas toda semana
5. Peça seu diagnóstico gratuito e descubra onde sua verba de anúncios está sendo perdida

**Descrições (a 1ª até 60, as demais até 90)**
1. Gestão de Google Ads e Meta Ads para gerar leads.
2. Google Ads e Meta Ads com mensuração real no GA4 e otimização semanal. Peça o diagnóstico.
3. 50% de desconto nos 6 primeiros meses. Campanhas, dados e acessos 100% no seu nome.
4. Para serviços, clínicas e negócios locais que querem mais clientes pelo WhatsApp.
5. Especialista certificado pelo Google, 16 anos de experiência e relatórios semanais.

**Nome da empresa (até 25):** Daniel Bezerra
