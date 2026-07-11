# 🚀 COMEÇAR AQUI

Guia para (1) pôr isto no GitHub por terminal e (2) fazer o sistema funcionar
com o mínimo preenchido. Segue por ordem.

---

## PARTE 1 — Pôr no GitHub (terminal)

### 1.1 Cria o repositório no GitHub (no site, uma vez)
- github.com → New repository → nome ex. `lounge-brand` → **Private** → Create.
- NÃO adiciones README (já temos um).
- Copia o URL que aparece, algo como:
  `https://github.com/TEU-USER/lounge-brand.git`

### 1.2 No terminal, dentro da pasta `lounge-brand`
```bash
cd caminho/para/lounge-brand

git init
git add .
git commit -m "Estrutura inicial da base de conhecimento"
git branch -M main
git remote add origin https://github.com/TEU-USER/lounge-brand.git
git push -u origin main
```

Se pedir login, usa o teu utilizador GitHub e um **Personal Access Token**
como password (github.com → Settings → Developer settings → Personal access
tokens → Generate new token → dá acesso "repo").

Feito. O repositório está online.

> Sempre que mudares ficheiros no futuro:
> ```bash
> git add .
> git commit -m "descrição da mudança"
> git push
> ```

---

## PARTE 2 — O MÍNIMO para o sistema funcionar

O sistema funciona mesmo com quase tudo por preencher. Só precisas de 3 coisas.

### ✅ Coisa 1 — As chaves (obrigatório)
Estas vão para o **n8n** (não para o GitHub). Precisas de:
- `PRINTFUL_API_TOKEN` — Printful → Settings → API Access.
- `PRINTFUL_STORE_ID` — Printful → Settings → Stores.
- `ANTHROPIC_API_KEY` — console.anthropic.com.
- `GITHUB_TOKEN`, `GITHUB_OWNER`, `GITHUB_REPO` — o token de cima + o teu
  utilizador + o nome do repo.

Vê a lista completa em `.env.example`.

### ✅ Coisa 2 — Pelo menos 1 produto real (obrigatório)
O Claude só pode escolher produtos que existam. Abre
`printful_catalog/printful_products.json` e adiciona 1 produto real da tua
Printful. Como obter os dados: ver
`printful_catalog/product_capabilities.json` →
`next_steps_to_populate_real_catalog` (é uma chamada à Printful API).

> Sem isto, o Claude não tem nada para escolher e todos os produtos saem
> "inválidos".

### ✅ Coisa 3 — Pelo menos 1 estampa (obrigatório se quiseres estampas)
Sobe 1 imagem para `prints_seamless/files/` ou `prints_placed/files/`
(ou mete um link em `links.json`). Depois corre o workflow analisador.

> Se só queres produtos lisos (sem estampa, só com etiqueta), podes saltar
> isto — mas garante que tens a etiqueta em `brand_labels/`.

### ⬜ Tudo o resto — opcional, enche com o tempo
Missão, valores, moodboards, marketing, knowledge... O sistema funciona sem
eles. Quanto mais preencheres, melhores e mais coerentes ficam os resultados,
mas nada disto impede o sistema de correr.

---

## PARTE 3 — Ligar o n8n (uma vez)

1. Abre o n8n (n8n.cloud ou local).
2. Mete as chaves da Coisa 1 em Settings → Variables.
3. Importa os workflows de `workflows/`:
   - `workflow_print_analyzer.json` — analisa estampas novas.
   - `workflow_printful_ai_creator_v2.json` — cria produtos a partir de briefs.
4. Ativa o workflow criador e copia o URL do webhook.

---

## PARTE 4 — Usar

### Analisar estampas (depois de subires imagens)
Corre o workflow analisador no n8n (botão "Execute").

### Criar produtos
```bash
curl -X POST https://TEU-N8N/webhook/ai-collection-creator \
  -H "Content-Type: application/json" \
  -H "x-shared-secret: O_TEU_SEGREDO" \
  -d '{ "brief": "faz 5 bikinis inspirados nas Maldivas", "count": 5, "gender": "women" }'
```

Resultado: drafts criados na Printful. Vais lá, revês, pões preço, publicas.
Depois, no teu site, clicas "Sincronizar Printful".

---

## Resumo do "o que faço agora"

1. Sobe tudo ao GitHub (Parte 1).
2. Mete as chaves no n8n (Coisa 1).
3. Adiciona 1 produto real (Coisa 2) e 1 estampa (Coisa 3).
4. Importa e liga os workflows (Parte 3).
5. Faz o primeiro pedido de teste com `"dry_run": true` para veres o que sai
   sem criar nada.

O resto do repositório enche-se com calma, ao teu ritmo.
