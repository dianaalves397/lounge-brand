# Estratégia de Preço

## Fórmula base
```
Preço final = Custo Printful + Portes Europa (10€) + Margem (9€)
```

## Princípios
- **Posicionamento premium**: o preço comunica qualidade. Não competir por ser o mais barato.
- **Transparência de margem**: a margem cobre marca, curadoria e serviço, não só o produto.
- **Consistência**: produtos semelhantes têm preços coerentes entre si.

## Como a IA calcula
1. Obtém `custo_printful` real via API (nunca assume).
2. Soma portes e margem (ver `pricing_rules.json`).
3. Aplica arredondamento psicológico.
4. Apresenta como **sugestão** — tu confirmas na Printful.

## PREENCHER: exceções e posicionamento por categoria
