# Printful Research Log

> Regista aqui toda pesquisa feita sobre a Printful (API, produtos, técnicas,
> limitações). Cada entrada deve indicar a fonte e o que ficou realmente
> confirmado vs. por confirmar.

---

## Entrada 1

**Data:** 2026-07-11
**Produto pesquisado:** Estrutura geral da API v2 (catálogo, técnicas,
placements, preços, ficheiros) — pesquisa de base, não específica de um
produto da marca.

**Fonte:**
- https://developers.printful.com/docs/v2-beta/ (documentação oficial da API)
- https://www.printful.com/graphics-and-embroidery-guide (guia oficial)
- https://www.printful.com/blog/everything-you-need-to-know-to-prepare-the-perfect-printfile
- https://www.printful.com/creating-dtg-file
- https://help.printful.com/hc/en-us/articles/360014007920-What-is-DPI-resolution-and-actual-print-file-size
- https://help.printful.com/hc/en-us/articles/360014007500-Can-I-use-my-own-digitized-file-for-embroidery

**Capacidades confirmadas:**
- Enum oficial de técnicas: `dtg`, `digital`, `cut-sew`, `uv`, `embroidery`,
  `sublimation`, `dtfilm`.
- Estrutura de um catalog product: `techniques[]`, `placements[]`
  (com `technique`, `layers[]`, `layer_options[]`, `placement_options[]`,
  `conflicting_placements[]`), `product_options[]`.
- Cada variante tem `placement_dimensions[]` com altura/largura reais em
  polegadas por posição — é a fonte correta da área de impressão exata
  (não um valor fixo genérico).
- Existe endpoint dedicado de preços por produto e por variante, que soma
  preço base + placements adicionais + opções extra (ex. `3d_puff`,
  `unlimited_color`).
- Requisitos de ficheiro confirmados: PNG preferido (obrigatório para DTG
  com fundo transparente), mínimo 150 DPI (recomendado 300 DPI), sRGB,
  máximo 200 MB, PDF/PSD/AI desaconselhados.
- Bordado: espessura mínima 0.3in, texto mínimo 0.3in, sem gradientes,
  digitalização paga por ficheiro novo (grátis a partir de 25 itens de
  bordado na mesma order), paleta de cores de linha é devolvida por produto
  (não é fixa globalmente).
- Etiqueta interior (`label_inside`) existe como placement dedicado e pode
  conflituar com outras posições (ex. `back`) — confirmar por produto.
- Existem variantes de produto com etiqueta rasgável ("tear away label")
  como variante do produto, não como opção universal.
- Jewelry **não é suportado via API** — apenas manual no dashboard.

**Limitações encontradas:**
- IDs de produto/variante mostrados na documentação oficial (ex. `294`,
  `71`, `9224`) são **exemplos ilustrativos**, não uma lista fiável do
  catálogo atual — não confirmam que esses produtos existem ativos hoje.
- Não foi possível (sem token de API autenticado) obter a lista real e
  atual de produtos, cores, tamanhos e preços específicos da conta da
  marca — isso requer chamadas autenticadas às endpoints
  `/v2/catalog-products`, `/v2/catalog-products/{id}`,
  `/v2/catalog-products/{id}/catalog-variants`, `/v2/catalog-products/{id}/sizes`
  e `/v2/catalog-products/{id}/prices`.
- Áreas de impressão "genéricas" (ex. "12in x 16in para t-shirts") existem
  em conteúdo de marketing/blog, mas a Printful deixa claro que o valor
  exato varia por produto — não deve ser tratado como universal.

---

## Entrada 2 (placeholder — preencher após validação ao vivo)

**Data:**
**Produto pesquisado:**
**Fonte:** (chamada real à API — indicar endpoint e timestamp)
**Capacidades confirmadas:**
**Limitações encontradas:**

---

## Como preencher novas entradas

Sempre que se pesquisar um produto específico (ex. "hoodie premium bordado"),
criar uma nova entrada com:
1. Data da pesquisa.
2. Produto exato (nome + `printful_product_id` se já confirmado).
3. Fonte (URL da doc oficial, ou "chamada API GET .../{id}" com timestamp).
4. O que ficou confirmado (técnica, placements, cores, ficheiro).
5. O que ficou por confirmar / limitações encontradas.

Depois, atualizar `product_capabilities.json` com os dados confirmados e
subir o `confirmation_level` para `confirmed_live_api` quando vier
diretamente de uma chamada API autenticada.
