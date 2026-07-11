# 📍 Onde Colocar o Quê — Guia Prático

Guia rápido para saberes, em 5 segundos, onde vai cada coisa. Segue a pergunta.

---

## "Tenho uma imagem/arte. Onde ponho?"

| A imagem é… | Vai para… |
|---|---|
| Um padrão que repete (all-over) | `design_assets/patterns/` e, se aprovado, `approved_designs/print/` |
| Um logótipo | `design_assets/logos/` |
| Uma ilustração/estampa solta | `design_assets/illustrations/` |
| Uma textura | `design_assets/textures/` |
| Um SVG/vetor | `design_assets/svg/` ou `design_assets/vectors/` |
| Inspiração (Pinterest, campanha de outra marca) | `moodboards/<tema>/` |
| Um mockup de um produto já feito | `products/<coleção>/mockups/` |
| Um design JÁ APROVADO para produção | `approved_designs/<tipo>/` (com metadata) |

> Regra: `design_assets/` = matéria-prima (originais, nunca modificar).
> `approved_designs/` = o que está validado e pronto a usar em produtos.

---

## "Tenho texto/informação. Onde ponho?"

| O texto é sobre… | Vai para… |
|---|---|
| Missão, valores, tom da marca | `brand/` |
| Como calcular preços | `pricing/` |
| O que a Printful suporta | `printful_catalog/` |
| Uma descrição de produto | `products/<coleção>/description.md` ou `content/` |
| Um email/campanha de marketing | `marketing/` |
| Uma resposta a cliente / política | `customer_support/` ou `legal/` |
| Conhecimento geral (ex. tipos de tecido) | `knowledge/<área>/` |
| Análise de um concorrente | `market_research/competitors/` |
| Um prompt para o Claude/agente | `prompts/<agente>/` |
| Definição do que um agente faz | `agents/` |

---

## "Tenho algo técnico. Onde ponho?"

| É… | Vai para… |
|---|---|
| Um workflow n8n (.json) | `workflows/` |
| Documentação de uma automação | `automation/<tipo>/` |
| Documentação de um endpoint/API | `api/` |
| Um script utilitário | `scripts/` |
| Documentação da loja/site | `website/` |
| Documentação da base de dados | `database/` |
| Um log de automação | `logs/` |

---

## "Vou criar uma coleção nova. Como faço?"

1. Copia a pasta `products/_TEMPLATE_collection/`.
2. Renomeia para o nome da coleção (ex. `products/maldives_summer_2026/`).
3. Preenche `product.json`, `description.md`, `technical_sheet.json`.
4. Põe os mockups em `mockups/` e os ficheiros de design em `design_files/`.
5. Regista a coleção em `collections/`.

---

## Dúvida geral: JSON ou Markdown?

- **JSON** → quando a IA/n8n vai LER os dados de forma estruturada
  (catálogos, regras, capacidades, metadata).
- **Markdown** → quando é para HUMANOS lerem (ou o Claude ler como contexto):
  identidade, documentação, descrições, guias.

## Dúvida geral: e se não houver pasta óbvia?

Vê o `README.md` da pasta que te parecer mais próxima — cada um diz "quando
usar". Se mesmo assim não encaixar, provavelmente vai para `knowledge/` (se é
conhecimento) ou `archive/` (se é antigo). Nunca cries uma pasta de topo nova
sem atualizar o `README.md` da raiz.
