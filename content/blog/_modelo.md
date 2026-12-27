---
titulo: Pergunta ou tema do artigo, como a pessoa pesquisa
titulo_seo: Opcional, até 45 caracteres (o site acrescenta "| Daniel Bezerra")
descricao: De 120 a 155 caracteres. Aparece no Google, nos cards e abaixo do título.
resposta: De 40 a 60 palavras que respondem ao título sozinhas. É o trecho que buscadores e IAs mais citam.
categoria: Google Ads
palavras_chave: termo principal, termo secundário
data: 2026-12-27
atualizado: 2026-12-27
capa_alt: Descrição da imagem de capa para quem não enxerga
---

Como publicar:

1. Copie este arquivo para `content/blog/nome-do-artigo.md`. O nome do arquivo vira o endereço (`/blog/nome-do-artigo/`). Arquivos que começam com `_` não são publicados.
2. Salve a capa em `content/blog/capas/nome-do-artigo.png`, com 1200x630. Na página ela aparece em 16:9, então deixe uma folga nas laterais.
3. Rode `npm run build` e envie as mudanças. Lista, RSS, sitemap, llms.txt, dados estruturados e versão em Markdown saem sozinhos.

## Cada seção começa com ## e entra no sumário

Comece respondendo à pergunta do subtítulo na primeira frase. Depois explique.

### Subseções usam ###

- Listas com hífen.
- Links internos: [preço da gestão](/#preco).

| Tabela | Exemplo |
| --- | --- |
| Linha | Valor |

## Perguntas frequentes

### A pergunta vai com ### nesta seção?

Sim. Esta seção vira o bloco de perguntas da página e o dado estruturado FAQPage.

## Fontes

- [Nome da fonte](https://exemplo.com)
