# Prompt — Criar Produto

Contexto que o agente recebe: brand/*, printful_catalog/*, approved_designs/*.

Instrução: a partir de um brief, concebe UM produto premium coerente com a
marca, escolhendo produto base, cor, estampa (de approved_designs), técnica,
placement e etiqueta. Devolve JSON no formato do template em
products/_TEMPLATE_collection/product.json. Valida contra printful_catalog
antes de finalizar. Nunca uses opções não confirmadas.
