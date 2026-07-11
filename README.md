# lounge by gigi — Base de Conhecimento (AI-first)

Este repositório é a **fonte única de verdade** da marca. É consultado por
humanos, pelo **Claude** (direção criativa, copywriting, validação) e pelo
**n8n** (automações: criação de produtos, marketing, sincronização).

> Princípio central: **o Claude e as automações consultam este repositório
> ANTES de tomar qualquer decisão.** Se algo não está aqui, não é assumido.

## Como está organizado (mapa rápido)

| Pasta | Para quê | Quem usa |
|---|---|---|
| `brand/` | Identidade, tom, regras visuais | Claude |
| `moodboards/` | Inspiração visual por tema | Claude |
| `design_assets/` | Ativos originais (logos, padrões, fontes) | Claude, n8n |
| `approved_designs/` | Só designs aprovados, com metadata | Claude, n8n |
| `printful_catalog/` | O que a Printful suporta (validação) | Claude, n8n |
| `products/` | Cada coleção e produto criado | Claude, n8n |
| `collections/` | Info de alto nível das coleções | Claude |
| `prompts/` | Prompts dos agentes IA | Claude, n8n |
| `agents/` | Definição de cada agente IA | Humano, Claude |
| `knowledge/` | Conhecimento de indústria | Claude |
| `market_research/` | Concorrência, tendências, preços | Claude |
| `suppliers/` | Fornecedores (Printful, Printify…) | Claude, n8n |
| `automation/` | Documentação das automações | Humano, n8n |
| `workflows/` | Workflows n8n exportáveis | n8n |
| `api/` | Endpoints, exemplos, webhooks | Claude, n8n |
| `website/` | Documentação da loja Next.js | Humano, Claude |
| `database/` | Documentação da BD | Humano, Claude |
| `pricing/` | Estratégia e regras de preço | Claude, n8n |
| `quality_control/` | Checklists de validação | Claude, n8n |
| `marketing/` | Campanhas, emails, SEO, social | Claude, n8n |
| `content/` | Descrições, copys, FAQs | Claude |
| `customer_support/` | Respostas, políticas | Claude, n8n |
| `legal/` | Termos, privacidade, cookies | Humano, Claude |
| `scripts/` | Scripts utilitários | Humano, n8n |
| `logs/` | Logs das automações | n8n |
| `archive/` | Versões antigas | Humano |

## Como cresce (regra de ouro)

1. Cada pasta tem um `README.md` que explica finalidade, quando o Claude a usa,
   quando o n8n a usa, exemplos, ficheiros recomendados e boas práticas.
2. Para criar algo novo, **copia um template existente** (ex.
   `products/_TEMPLATE_collection/`) — não inventes uma estrutura nova.
3. Ficheiros de dados que a IA lê → **JSON**. Ficheiros para humanos/IA
   lerem → **Markdown**.
4. Segredos NUNCA entram aqui. Só no `.env` (que está no `.gitignore`).

## Diagrama de ligações

```
                 ┌─────────────────────────────┐
                 │   Este repositório (GitHub)  │
                 │  brand / printful / prompts  │
                 │  pricing / knowledge / ...   │
                 └───────────┬─────────────────┘
                             │ (lê antes de decidir)
              ┌──────────────┼───────────────┐
              ▼              ▼                ▼
          ┌───────┐     ┌────────┐      ┌──────────┐
          │ Claude│     │  n8n   │      │ Humano   │
          │  (IA) │     │(automac│      │ (tu)     │
          └───┬───┘     └───┬────┘      └──────────┘
              │             │
              ▼             ▼
        decisões       Printful API ──→ drafts ──→ loja (Vercel)
        criativas
```

Ver `docs` de cada pasta e o `ONDE-COLOCAR-O-QUE.md` na raiz para o guia prático.
