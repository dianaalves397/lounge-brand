# /printful_catalog

## Finalidade
Tudo o que a Printful suporta. A fonte de verdade para validação.

## Quando o Claude deve consultar
SEMPRE antes de escolher produto, cor, técnica ou placement. Nunca assumir capacidades.

## Quando o n8n deve utilizar
Valida cada decisão do Claude contra estes ficheiros antes de criar o draft.

## Exemplos de conteúdo
product_capabilities.json, colors.json, embroidery.json

## Ficheiros recomendados / formato ideal
JSON. Atualizado idealmente por automação que chama a Printful API.

## Boas práticas
Marcar sempre o nível de confirmação (schema vs. confirmado ao vivo via API).
