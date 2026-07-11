# As duas bibliotecas de arte + como subir do teu computador

## As duas pastas

```
prints_seamless/
  files/            ← aqui pões os PADRÕES (repetem sem emendas → all-over print)
  catalog.json      ← preenchido automaticamente pelo analisador

prints_placed/
  files/            ← aqui pões as ESTAMPAS SOLTAS (logótipos, ilustrações → num sítio)
  catalog.json      ← preenchido automaticamente pelo analisador
```

**Regra simples de onde pôr cada ficheiro:**
- Repete sem emendas e serve para cobrir a peça toda? → `prints_seamless/files/`
- É uma arte solta (logótipo, motivo, ilustração)? → `prints_placed/files/`

O Claude decide qual usar conforme o pedido. Se pedires "bikini all-over
tropical", ele vai às seamless. Se pedires "t-shirt com logótipo ao peito",
vai às placed. **Se não disseres nada**, ele escolhe a arte e o tipo que melhor
combina com o brief.

---

## Como subir do teu computador para o GitHub

Tens **duas formas de adicionar arte**, e podes misturá-las à vontade:

### Forma A — Upload do ficheiro (para a pasta files/)
Boa para ficheiros normais que tens no computador.

### Forma B — Link (URL) num ficheiro de links
Boa para imagens grandes ou já alojadas (PostImages, Cloudinary). Em vez de
subir o ficheiro, escreves o link:
- `prints_seamless/links.json` → para padrões all-over
- `prints_placed/links.json` → para estampas localizadas

Abres o ficheiro no GitHub, e acrescentas ao array `links`:
```json
{
  "links": [
    { "id": "tropical-maldivas", "url": "https://i.postimg.cc/XXXX/estampa.png" },
    { "id": "logo-dourado", "url": "https://res.cloudinary.com/zpbeypqs/image/upload/logo.png" }
  ]
}
```
Cada link precisa de um `id` único (sem espaços) e a `url` da imagem. O
analisador trata do resto — descarrega, o Claude analisa, e enche o catálogo.

> A URL tem de ser **pública e direta para a imagem** (terminar em .png/.jpg).
> No PostImages, usa o "Direct link". No Cloudinary, a URL de entrega normal.

---

## Upload de ficheiro — passo a passo

### Opção 1 — GitHub Desktop (recomendado, sem terminal)
1. Instala o **GitHub Desktop** (desktop.github.com).
2. File → Clone repository → escolhe o teu repo → clona para uma pasta no PC.
3. No teu explorador de ficheiros, abre essa pasta. Vais ver `prints_seamless/`
   e `prints_placed/`.
4. **Arrasta** os teus PNG para dentro de `prints_seamless/files/` ou
   `prints_placed/files/`, conforme o tipo.
5. Volta ao GitHub Desktop → escreve um resumo (ex. "novas estampas verão") →
   **Commit to main** → **Push origin**.
6. Pronto — os ficheiros estão no GitHub.

### Opção 2 — Direto no site do GitHub (arrastar no browser)
1. Abre o teu repo em github.com.
2. Entra na pasta `prints_seamless/files/` (ou `prints_placed/files/`).
3. **Add file → Upload files** → arrasta os PNG → **Commit changes**.
   - Nota: pelo site só dá para subir para uma pasta de cada vez, e há limites
     de tamanho por ficheiro. Para muitos/grandes ficheiros, usa a Opção 1.

---

## Depois de subir

Corre o workflow **analisador** (`workflow_print_analyzer.json`) no n8n
(botão "Execute" ou espera pelo agendamento). Ele:
1. Vê que há ficheiros novos nas duas pastas.
2. O Claude analisa cada imagem (cores, motivos, estilo, se é seamless…).
3. Escreve a descrição no `catalog.json` da pasta certa.

A partir daí, quando pedires produtos, o Claude já conhece bem cada arte e
escolhe a mais adequada ao teu pedido e estilo.

---

## Dica sobre o tamanho dos ficheiros

O GitHub não é ideal para ficheiros muito grandes (avisa acima de 50 MB,
bloqueia acima de 100 MB). Estampas em alta resolução podem ser pesadas. Se
tiveres esse problema, o caminho é alojar no Cloudinary e guardar só a URL —
mas para já, com PNG normais, o GitHub serve bem.
