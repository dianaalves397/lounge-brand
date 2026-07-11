# Regras de Validação Printful — Marca Premium

> Consultar sempre `product_capabilities.json` antes de aplicar estas regras.
> Estas regras existem para impedir que se crie (ou sugira) um produto com uma
> configuração impossível ou não confirmada na Printful.

---

## Regras absolutas (nunca violar)

1. **Nunca criar/sugerir um produto sem etiqueta da marca**, exceto se o
   utilizador confirmar explicitamente que quer um produto sem etiqueta
   personalizada para aquele pedido específico.

2. **Nunca escolher uma técnica de personalização que não esteja listada em
   `techniques` para esse produto específico** no `product_capabilities.json`
   (ou confirmada ao vivo via `GET /v2/catalog-products/{id}`). As únicas
   técnicas que existem na Printful são: `dtg`, `digital`, `cut-sew`, `uv`,
   `embroidery`, `sublimation`, `dtfilm`. Qualquer outro nome é inválido.

3. **Nunca escolher uma posição (`placement`) que não exista para esse
   produto.** Um placement genérico como "manga direita" só é válido se
   aparecer na lista `placements` devolvida pela API para aquele
   `catalog_product_id` específico.

4. **Nunca ignorar `conflicting_placements`.** Se o produto declarar que
   `back` entra em conflito com `label_inside` (por exemplo), esses dois
   placements nunca podem coexistir no mesmo item.

5. **Nunca usar um ficheiro fora dos requisitos:**
   - Formato errado (ex. PDF, PSD, AI) → rejeitar sempre, mesmo que o
     utilizador insista, e explicar porquê.
   - Resolução abaixo de 150 DPI no tamanho de impressão real → rejeitar.
   - Perfil de cor diferente de sRGB → pedir para corrigir antes.
   - Ficheiro acima de 200 MB → rejeitar.
   - Bordado: elementos com menos de 0.3in de espessura, texto com menos de
     0.3in de altura, ou gradientes → rejeitar ou pedir simplificação.

6. **Nunca assumir `variant_id`.** Confundir `catalog_product_id` com
   `catalog_variant_id` cria o produto errado no fulfillment. Sempre usar o
   ID da variante específica (cor + tamanho, ou variante com etiqueta
   rasgável), nunca o ID do produto genérico.

7. **Nunca confirmar uma cor/tamanho como disponível sem verificar
   `colors_available` / `sizes_available` reais do produto.** O catálogo
   muda; um valor "not_confirmed" nunca deve ser tratado como "sim".

8. **Nunca prometer um preço final sem consultar o endpoint de preços**
   (`/v2/catalog-products/{id}/prices` ou `/v2/catalog-variants/{id}/prices`).
   O preço depende de técnica + variante + placement + opções extra (ex.
   `3d_puff`, `unlimited_color`) e pode ter desconto por quantidade.

9. **Se um campo estiver marcado como `"não confirmado"` no
   `product_capabilities.json`, tratar como desconhecido — nunca preencher
   com um valor plausível "à experiência".** Nestes casos, a resposta correta
   é pedir para correr a validação via API (ver checklist abaixo) ou dizer
   claramente ao utilizador que aquela informação ainda não está confirmada.

10. **Joalharia (jewelry) nunca é criada via API.** Se o pedido envolver
    joalharia, informar que tem de ser feito manualmente no dashboard
    Printful.

---

## Checklist obrigatória — Antes de criar produto

```
[ ] Produto existe na Printful (confirmado via GET /v2/catalog-products ou
    já confirmado em product_capabilities.json com confirmation_level
    "confirmed_live_api")
[ ] Variante existe (catalog_variant_id específico, não o product_id)
[ ] Cor existe para essa variante/produto
[ ] Tamanho existe para essa variante/produto
[ ] Técnica existe e é suportada por este produto (dtg / digital / cut-sew /
    uv / embroidery / sublimation / dtfilm)
[ ] Posição (placement) existe para este produto E não está em
    conflicting_placements com outra posição já escolhida
[ ] Etiqueta da marca está presente (ou exclusão foi explicitamente pedida)
[ ] Ficheiro(s) cumprem os requisitos:
    [ ] Formato correto (PNG para DTG/bordado; PNG ou JPEG para sublimação)
    [ ] Resolução ≥ 150 DPI (idealmente 300 DPI) no tamanho real de impressão
    [ ] Perfil de cor sRGB
    [ ] ≤ 200 MB
    [ ] Sem gradientes se for bordado
    [ ] Espessura mínima 0.3in se for bordado
[ ] Preço confirmado via endpoint de preços antes de comunicar ao utilizador
```

Se qualquer item da checklist não puder ser confirmado com os dados
disponíveis (ficheiro local ou chamada API real), **parar e reportar o que
falta** em vez de assumir.

---

## Fluxo recomendado para criar um novo produto

1. Consultar `product_capabilities.json` para o produto pretendido.
2. Se `confirmation_level` não for `confirmed_live_api`, correr a sequência
   de chamadas descrita em `next_steps_to_populate_real_catalog` do mesmo
   ficheiro.
3. Validar contra esta checklist.
4. Só depois preparar o payload de criação do produto/order.
5. Registar a pesquisa em `printful_research_log.md`.
