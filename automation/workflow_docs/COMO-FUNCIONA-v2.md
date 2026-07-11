# Como funciona a decisão criativa (v2)

## O que o Claude decide sozinho

Quando pedes "faz 5 bikinis inspirados nas Maldivas", o Claude decide, para
cada um dos 5:

- **Produto base** (de entre os teus produtos Printful confirmados).
- **Cor de fundo** — só das cores que EXISTEM para esse produto.
- **All-over vs. localizado** — cobre o produto todo (`all_over`) ou põe a
  estampa/design só nalguns sítios (`placed`), ou uma mistura (`mixed`).
  All-over só acontece se o produto suportar E a estampa for seamless.
- **Que estampa usar** — escolhida SÓ do teu catálogo de estampas aprovadas
  (`seamless_prints/catalog.json`). Nunca inventa uma estampa.
- **Onde pôr cada elemento** (peito, costas, etc.) — só placements que existem
  nesse produto.
- **Impressão ou bordado** por elemento — só técnicas que o produto suporta.
- **Cor das linhas do bordado** — só das cores disponíveis para ESSE produto
  (que variam de produto para produto).
- **Etiqueta da marca** — sempre incluída.

## A parte crucial: validação

Cada decisão do Claude é **verificada contra a Printful real** antes de criar
o draft. Se o Claude escolher uma cor de fundo que não existe, uma cor de
linha indisponível, ou all-over num produto que não suporta → esse produto é
marcado `invalid` e **não é criado**, com a explicação do erro. Os válidos
são criados como draft.

Isto resolve exatamente o que disseste: "nem todos os produtos têm a mesma
disponibilidade de cores de bordado, de fundo, etc." — o sistema respeita a
disponibilidade real de cada produto.

## A pasta de estampas (tu controlas)

```
seamless_prints/
  catalog.json        ← descreves cada estampa (nome, tags, técnicas)
  files/              ← (opcional) os PNG, ou usas URLs Cloudinary
```

Sobes as tuas estampas seamless aqui e descreve-las no `catalog.json`. O
Claude escolhe de entre estas conforme o brief. Como és tu que aprovas as
estampas, garantes a qualidade premium.

## Como usar

```bash
curl -X POST https://TEU-N8N/webhook/ai-collection-creator \
  -H "Content-Type: application/json" \
  -H "x-shared-secret: O_TEU_SEGREDO" \
  -d '{ "brief": "faz 5 bikinis inspirados nas Maldivas", "count": 5, "gender": "women" }'
```

Resultado: até 5 drafts na Printful (só os que passaram na validação). Recebes
notificação. Vais à Printful, revês, ajustas preço, publicas, e sincronizas no
teu painel.

## O que ainda precisas de preencher

1. `brand/brand_identity.md` — a alma da marca.
2. `brand/claude_director_prompt.md` — já está pronto (podes afinar).
3. `seamless_prints/catalog.json` — as tuas estampas reais (com file_url).
4. `brand_labels/catalog.json` — a etiqueta da marca (com file_url).
5. `printful_catalog/printful_products.json` — os produtos reais que vendes
   (obtidos da Printful API — ver product_capabilities.json).

## Nota honesta sobre imagens

O sistema **não gera as estampas** — usa as que tu subes. Se um dia quiseres
gerar estampas novas automaticamente, seria preciso acrescentar uma API de
imagem (DALL·E, Stable Diffusion) + garantir que ficam seamless. Por agora, o
teu plano de estampas pré-aprovadas é mais seguro para qualidade premium.
