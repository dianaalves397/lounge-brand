# Análise visual de estampas

O Claude agora **olha** para cada estampa e escreve ele próprio a descrição
rica, em vez de dependeres só do que escreves à mão. Isto faz com que a escolha
da estampa certa para cada pedido seja muito mais precisa.

## Dois workflows, dois momentos

### 1. Analisador (`workflow_print_analyzer.json`) — corre quando adicionas estampas
```
Sobes PNGs para  seamless_prints/files/  no GitHub
        ↓
O analisador lista os ficheiros
        ↓
Para cada estampa AINDA não analisada:
   Claude vê a imagem (via raw URL do GitHub) →
   descreve cores, motivos, estilo, densidade, vibe, onde fica bem
        ↓
Grava tudo em seamless_prints/catalog.json (commit automático)
```
- Podes correr à mão (botão "Execute") sempre que adicionas estampas, ou
  deixá-lo agendado (por defeito, de 6 em 6 horas — ajusta no nó "Agendado").
- Só analisa estampas **novas** (as que ainda não têm `status: ready`), por
  isso não desperdiça chamadas.

### 2. Criador (`workflow_printful_ai_creator_v2.json`) — corre quando pedes produtos
```
"faz 5 bikinis das Maldivas"
        ↓
Claude lê o catálogo JÁ ANALISADO e escolhe as estampas certas
        ↓
valida contra a Printful → cria drafts
```
- Este já não precisa de ver imagens — usa as descrições ricas que o
  analisador guardou. Fica mais rápido e mais barato.

## Fluxo completo do teu dia-a-dia

1. Crias/compras estampas seamless → sobes para `seamless_prints/files/`.
2. Corres o **analisador** uma vez → o catálogo enche-se de descrições.
3. Sempre que quiseres, pedes produtos ao **criador** → ele escolhe as
   melhores estampas para o brief e cria os drafts.

## Como o Claude vê o GitHub

O Claude analisa imagens por URL. Cada ficheiro no GitHub tem uma URL "raw":
```
https://raw.githubusercontent.com/TEU-USER/TEU-REPO/main/seamless_prints/files/nome.png
```
O analisador obtém estas URLs automaticamente da API do GitHub — não tens de
as escrever.

## Requisito importante

O `GITHUB_TOKEN` precisa de permissão de **escrita** no repo (para o analisador
gravar o catálogo enriquecido). Se o repo for privado, o token também precisa
de acesso de leitura para as raw URLs funcionarem.
