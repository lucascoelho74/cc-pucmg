# CSS

> Fontes: DIW 120 (parte CSS), 170 (Linguagem CSS), 171 (Sintaxe), 172 (Propriedades).
> Pipeline HTML → DOM → estilos: ver `01-fundamentos-da-web.md`.

**Índice:** 1 Motivação · 2 O que é · 3 Formas de uso · 4 Sintaxe e seletores · 5 Prioridade (cascata) · 6 Herança · 7 Valores e unidades · 8 Display · 9 Box model · 10 Tipografia · 11 Backgrounds · 12 Posicionamento · 13 Transformações · 14 Transições · 15 Animações

---

## 1. Motivação

- O HTML antigo **misturava conteúdo e formato**: `<font color=#ffff00>`, `<table border=1>`, `<body bgcolor=#eeff00 link=#ff0000>`, `<p align='center'>`.
- Portais com muitas páginas → **dificuldade de manutenção** e **necessidade de padronização estética**.
- Páginas diferentes têm conteúdos diferentes, mas o formato deveria ser comum.
- **CSS Zen Garden** (csszengarden.com): o **mesmo HTML** com visuais completamente diferentes, trocando só o CSS.

## 2. O que é

- **CSS** (*Cascading Style Sheets*): linguagem para definir **regras de apresentação** em documentos HTML e XML.
- Objetivo: **separar formato de conteúdo**.
- Os estilos são aplicados em **camadas (cascata)**, nesta ordem (a de baixo sobrescreve a de cima):
  1. **Browser style** (padrão do *user agent*)
  2. **User style** (configurações do próprio usuário)
  3. **Author style** (feito pelo desenvolvedor do site)

Exemplo (120/170):

```html
<!-- index.html -->
<head>
  <title>Site</title>
  <link rel="stylesheet" href="style.css">
</head>
<body>
  <h1>Page</h1>
  <p>Hello World!</p>
</body>
```

```css
/* style.css */
body {
    background-color: yellow;
    color: blue;
    font-family: Arial;
    font-size: 20px;
}
h1 {
    color: red;
}
```

Resultado: fundo amarelo, texto azul em Arial 20px e `h1` vermelho.

### Vantagens

- Controle **centralizado** da apresentação do site
- **Agilidade** para alterar a apresentação
- Saídas diferentes para cada tipo de mídia com um único HTML
- Menor tempo de carga dos documentos
- Aplicação simplificada de critérios de **acessibilidade e usabilidade**
- Documentos consistentes com aplicações futuras
- Maior **portabilidade**

## 3. Formas de uso no HTML

```html
<html>
<head>
  <link rel="stylesheet" href="style.css" type="text/css">       <!-- arquivo externo -->
  <!-- bloco interno -->
  <style type="text/css">
    p  { font-size: 10pt; font-family: "Verdana"; color: blue; }
    h1 { font-size: 16pt; font-family: "Impact"; color: red }
  </style>
</head>
<body>
  <p style="margin-left: 0.5in; font-size: 8pt">...</p>           <!-- inline -->
  <span style="font-weight: bold; background: red">...</span>
</body>
</html>
```

| Forma | Quando usar |
|---|---|
| **Arquivo externo** (`<link>`) | **Mais recomendada**: separa completamente formato e conteúdo; atualiza tudo em um só lugar |
| **Bloco interno** (`<style>`) | Útil para regras locais de um conteúdo específico; exige atualizar em cada página que usa |
| **Inline** (`style=""`) | **Evitar**, salvo sem alternativa: exige atualizar em vários pontos, prejudica a leitura do HTML e mistura conteúdo e formato |

Prioridade segundo o slide: **1) Inline > 2) Bloco interno > 3) Arquivo externo > 4) Browser default**.

⚠️ Precisão: `<style>` e `<link>` têm o **mesmo peso** (ambos são *author style*); vence o que aparece **por último** no documento (ordem de leitura, §5). O slide assume o caso comum, `<link>` antes de `<style>`. O inline vence porque tem a maior especificidade.

Associação por **nome do elemento**, **id** e **classe** (120):

```html
<h1 id="tit_1" class="noticias">Minha primeira página HTML</h1>
```

```css
h1       { color: blue; }          /* pelo NOME DO ELEMENTO */
#tit_1   { font-size: 20px; }      /* pelo ID DO ELEMENTO */
.noticias { font-family: arial; }  /* pela CLASSE DO ELEMENTO */
```

## 4. Sintaxe e seletores

```
seletor { propriedade: valor; propriedade: valor; }
div     { background-color: yellow; font-family: Arial; }
```

- **Regra** = seletor + bloco de **declarações**
- **Declaração** = `propriedade: valor`
- `:` separa propriedade/valor · `;` separa declarações · `{` `}` início e fim
- **Comentários** `/* ... */`: documentam o código ou **desativam** uma declaração; o navegador ignora.

### Tipos de seletores

HTML de referência:

```html
<p>Texto básico</p>
<p id="p101">Texto com id</p>
<p class="marked">Texto com class</p>
<p lang="pt-br">Texto com atributo</p>
```

| Seletor | Seleciona | Exemplo |
|---|---|---|
| **Elemento** | Todos os elementos daquela tag | `p { color: blue; }` |
| **Id** | O elemento com aquele `id` | `#p101 { color: blue; }` |
| **Classe** | Elementos daquela `class` | `.marked { color: blue; }` |
| **Atributo** | Elementos com o atributo / valor | `[lang]` (tem o atributo) · `[id="p101"]` (valor exato) · `[class~="marked"]` (lista separada por espaço contém o valor) |
| **Pseudo-classe** | **Estados ou situações** do elemento | `p:first-of-type`, `p:nth-child(3)`, `:hover` |
| **Pseudo-elemento** | **Partes** do elemento | `p::first-letter`, `p::first-line`, `p::after { content: "\00a9" }` |
| **Universal** | Qualquer elemento | `* { color: red }` |

Pseudo-classe usa `:`; pseudo-elemento usa `::`.

Pseudo-classes:

| Pseudo-classe | Descrição |
|---|---|
| `:first-of-type` | Primeiro elemento de determinado tipo |
| `:last-of-type` | Último elemento de determinado tipo |
| `:hover` | Mouse sobre o elemento |
| `:focus` | Elemento em foco |
| `:visited` | Links já visitados |
| `:link` | Condição original dos links |
| `:active` | Elemento sendo ativado |
| `:nth-child(n)` | Enésimo filho |
| `:first-child` / `:last-child` | Primeiro / último filho |
| `:empty` | Elemento vazio ou sem texto |
| `:not()` | Negação. Ex.: `:not(p)` |

Mais pseudo-classes: MDN (*Pseudo-classes and pseudo-elements*).

### Combinação de seletores

| Regra | Significado | Exemplo |
|---|---|---|
| `A, B` | Duas regras distintas: `A {}` e `B {}` | `p, span { color: black; }` |
| `AB` | Elemento que é A **e** B ao mesmo tempo (com classes, ids) | `p.titulo { color: black; }` |
| `A B` | B **descendente** de A (qualquer nível) | `div p { color: black; }` |
| `A > B` | B **filho direto** de A | `div > p { color: black; }` |
| `A + B` | B **próximo irmão** imediato de A | `div + p { color: black; }` |
| `A ~ B` | B, **todos os irmãos seguintes** de A | `div ~ p { color: black; }` |

## 5. Prioridade (cascata)

Em caso de conflito, decidem: **ordem de leitura**, **especificidade** e **importância**.
Ordem real de desempate: **importância/origem → especificidade → ordem de leitura**.

### Ordem de leitura

Mesma especificidade → **a última regra vence**.

```css
p { color: blue }
p { color: green }
p { color: red }   /* vence: texto vermelho */
```

### Especificidade

Conta-se um ponto em cada "casa" para cada item do seletor:

```
(inline , IDs , classes/pseudo-classes/atributos , elementos/pseudo-elementos)
 MAIS ESPECÍFICO  ←─────────────────────────────→  MENOS ESPECÍFICO
 style=""   #id10   .titulo                          div
```

- 🔗 A comparação é **lexicográfica**, casa a casa da esquerda para a direita (como `strcmp` ou um `compareTo` de tupla), **não** uma soma: `0,1,0,0` vence `0,0,15,0`.

Exemplo: `#sec100 div.esquerda p span.titulo { color:red }` → IDs: `#sec100`; classes: `.esquerda`, `.titulo`; elementos: `div`, `p`, `span` → **0,1,2,3**.

| Seletor | Especificidade | Por quê |
|---|---|---|
| `div ul li a` | 0,0,0,4 | 4 elementos |
| `div.content ul li` | 0,0,1,3 | 1 classe + 3 elementos |
| `a:hover` | 0,0,1,1 | 1 pseudo-classe (vale como classe) + 1 elemento |
| `div.menu a:hover` | 0,0,2,2 | 1 classe + 1 pseudo-classe + 2 elementos |
| `#content p` | 0,1,0,1 | 1 id + 1 elemento |

### Importância

`!important` faz a declaração prevalecer sobre as demais:

```css
p { color: blue !important }   /* vence */
p { color: green }
p { color: red }
```

Precedência de aplicação (**da menor para a maior**):
1. Declarações do *user agent* (browser)
2. Declarações normais do usuário
3. Declarações normais do autor
4. Declarações **importantes** do autor
5. Declarações **importantes** do usuário

## 6. Herança

- Elementos **filhos herdam** do elemento **pai** as propriedades herdáveis que não foram especificadas neles (ex.: `color`, `font-*`).
- 🔗 Não confundir com herança de classes em Java: aqui é pai → filho **na árvore DOM**.

```css
body { color: green; }
.inherit a { color: inherit; }   /* força herdar do pai → verde */
.initial a { color: initial; }   /* valor inicial da especificação → preto */
.unset a   { color: unset; }     /* herdável? age como inherit; senão, como initial */
```

```html
<ul>
  <li>Cor padrão do <a href="#">link</a></li>                  <!-- azul do browser -->
  <li class="inherit">Herda a cor do <a href="#">link</a></li>
  <li class="initial">Redefine a cor do <a href="#">link</a></li>
  <li class="unset">Retira a cor do <a href="#">link</a></li>
</ul>
```

⚠️ O slide descreve `unset` como "retira a cor". Como `color` é herdável, `unset` aqui se comporta igual a `inherit` (link verde).

## 7. Valores e unidades

### Comprimento e tamanho

| Tipo | Unidade | Significado | Observação |
|---|---|---|---|
| Absoluto | `in` | Polegadas | `1in = 2,54cm = 25,4mm = 72pt = 6pc` |
| Absoluto | `cm` / `mm` | Centímetros / milímetros | |
| Absoluto | `pt` | Pontos | Padrão em tipografia e impressão; 72pt por polegada |
| Absoluto | `pc` | Paicas | 1pc = 12pt |
| Relativo | `em` | Tamanho da fonte | `1.2em` = `120%`; muito usado em margens |
| Relativo | `px` | Pixels | |
| Relativo | `%` | Percentual | `h1 { line-height: 120% }` → 120% da altura corrente |

⚠️ A especificação do CSS classifica `px` como unidade **absoluta** (1px = 1/96in); o slide o lista como relativo porque o tamanho físico varia conforme a tela.

### Cores

| Forma | Exemplo |
|---|---|
| `#RRGGBB` (hexa, 00–FF por canal) | `#FF88CC` |
| `#RGB` (forma curta, dígitos repetidos) | `#F8C` = `#FF88CC` |
| `rgb(r, g, b)` (0–255) | verde puro `rgb(0, 255, 0)` |
| Palavras-chave (cores do Windows VGA) | aqua, black, blue, fuchsia, gray, green, lime, maroon, navy, olive, purple, red, silver, teal, white, yellow |

## 8. Display e tipos de elemento

- **Inline**: em linha, no fluxo padrão; normalmente contêm só dados ou outros inline. Ex.: `<img>`, `<span>`, `<a>`, `<button>`, `<input>`, `<label>`
- **Block-level**: iniciam nova linha. Ex.: `<div>`, `<h1>`..`<h6>`, `<p>`, `<form>`, `<canvas>`, `<table>`, `<section>`

| `display` | Efeito |
|---|---|
| `none` | Elemento **não é exibido** |
| `block` | Renderiza como bloco, mesmo sendo inline (ex.: `<a>`) |
| `inline` | Renderiza em linha, mesmo sendo bloco (ex.: `<li>`) |
| `inline-block` | Comporta-se como bloco (aceita largura/altura), mas fica **em linha** com os demais |

```css
span { display: block; }               /* transforma <span> em contêiner */
img  { display: block; margin: 0 auto; } /* centraliza imagem */
```

⚠️ O slide escreve `span: { ... }`; os dois-pontos após o seletor são erro de sintaxe.

## 9. Box model

```
┌──────────── margin (espaço externo) ────────────┐
│ ┌────────── border (borda) ───────────────────┐ │
│ │ ┌──────── padding (espaço interno) ───────┐ │ │
│ │ │        conteúdo (width × height)        │ │ │
│ │ └─────────────────────────────────────────┘ │ │
│ └─────────────────────────────────────────────┘ │
└─────────────────────────────────────────────────┘
```

| Propriedade | Função |
|---|---|
| `height`, `width` | Tamanho básico do elemento |
| `margin` | Espaço **ao redor** do elemento |
| `border` | Borda em torno do elemento |
| `padding` | Espaço **entre a borda e o conteúdo** |
| `background` | Cor ou imagem de fundo |

```css
* { margin: 0px; padding: 0px; }
div {
    height: 100px;
    background-color: red;
    margin: 35px;
    padding: 35px;
    border: solid 20px black;
}
```

Por padrão, `width`/`height` medem só o **conteúdo**; padding e border somam por fora. No exemplo: altura da caixa = 100 + 2×35 + 2×20 = **210px** (a margem fica fora disso).

Derivadas: `margin-top | -right | -bottom | -left`, `padding-top | …`, `border-top | …`.

### Atalho com 1 a 4 valores (vale para margin, padding, border-width)

| Valores | Aplicação | Exemplo |
|---|---|---|
| 1 | Todos os lados | `border-width: 10px;` |
| 2 | 1º → top e bottom · 2º → right e left | `border-width: 5px 20px;` |
| 3 | 1º → top · 2º → right e left · 3º → bottom | `border-width: 5px 20px 10px;` |
| 4 | Sentido **horário**: top, right, bottom, left | `border-width: 5px 20px 10px 20px;` |

Mnemônico para 4 valores: **TRBL** ("*trouble*").

⚠️ O slide escreve os exemplos com `border:`, mas o atalho `border` aceita **uma** espessura só (mais estilo e cor, como em `border: solid 20px black`). Com 2 a 4 espessuras o navegador descarta a linha inteira. Os 4 valores funcionam em `border-width`, `margin` e `padding`.

## 10. Tipografia

| Propriedade | Função | Valores |
|---|---|---|
| `font-family` | Fonte (lista de alternativas) | `arial, helvetica, sans-serif` |
| `font-size` | Tamanho | `xx-small` … `xx-large`, `smaller`, `larger`, `10px`, `80%` |
| `font-style` | Estilo | `normal`, `italic`, `oblique` |
| `font-weight` | Peso/espessura | `normal`, `bold`, `bolder`, `lighter`, `100`…`900` |
| `font-variant` | Minúsculas como versaletes | `normal`, `small-caps` |
| `line-height` | Altura da linha | `normal`, `1.6`, `80%`, `200%` |
| `color` | Cor do texto | `[cor]` |
| `text-align` | Alinhamento | `left`, `right`, `center`, `justify` |
| `text-shadow` | Sombra | `none`, `x y [cor]` |
| `text-decoration-line` | Decoração | `none`, `underline`, `overline`, `line-through` |
| `text-decoration-style` | Estilo da decoração | `solid`, `wavy`, `dashed` |
| `text-decoration-color` | Cor da decoração | `[cor]` |
| `letter-spacing` / `word-spacing` | Espaço entre letras / palavras | `normal`, `2px`, `0.1em` |
| `text-transform` | Caixa | `none`, `capitalize`, `uppercase`, `lowercase` |

⚠️ O slide escreve `font-weigth` e `leter-spading`; os nomes corretos são `font-weight` e `letter-spacing`.

Exemplo do slide: `#p2 { font-family: arial; line-height: 1.6; font-style: italic; }`, `.smallcaps { font-variant: small-caps; }`, `.bolder { font-weight: bolder }`.

## 11. Backgrounds

| Propriedade | Função | Exemplos |
|---|---|---|
| `background-color` | Cor de fundo | `yellow` |
| `background-image` | Imagem ou gradiente | `url(images/praia.jpg)`, `linear-gradient(white, lightblue)` |
| `background-repeat` | Repetição se a imagem for menor que o elemento | `no-repeat`, `repeat`, `repeat-x`, `repeat-y`, `space`, `round` |
| `background-position` | Posição inicial do fundo | `top`, `left`, `center`, `right`, `bottom` |

⚠️ O slide escreve `linear-gradient (red, blue)` com espaço: em CSS, o nome da função precisa vir **colado** ao `(`, senão a declaração é inválida.

## 12. Posicionamento

| `position` | Segue o fluxo? | Posicionado? | Referência de `top/right/bottom/left` |
|---|---|---|---|
| `static` (**padrão**) | Sim | Não | Ignora `top`…`left` e `z-index` |
| `relative` | Sim (o espaço original é mantido) | Sim | A **própria posição original** do elemento |
| `fixed` | **Não** | Sim | A **janela (viewport)**: fica fixo e não acompanha a rolagem |
| `absolute` | **Não** | Sim | O **ancestral posicionado mais próximo** |

⚠️ Correções:
- `relative`: o slide diz "ponto zero no canto superior esquerdo"; o deslocamento é em relação à **posição normal do próprio elemento**.
- `absolute`: o slide diz "canto superior esquerdo do objeto pai"; só vale se o pai for posicionado (`position` ≠ `static`). Sem ancestral posicionado, a referência é a página. Padrão comum: pai `relative` + filho `absolute`.

Deslocamento:
- `top` / `right` / `bottom` / `left`: posiciona a partir da borda correspondente. Valores: `0`, `20px`, `-120px`, `auto`.

`z-index`: ordem no **eixo z** (um elemento sobre ou sob outro). Valores: `auto`, `1`, `-1`. **Só funciona em elementos posicionados** (`position` ≠ `static`).

## 13. Transformações

Alteram forma, tamanho e posição (translação, rotação, escala, inclinação):

```css
transform: funcao(...);
```

| Função | Efeito |
|---|---|
| `translate(x, y)` / `translateX(x)` / `translateY(y)` | Translada nos eixos |
| `scale(x, y)` / `scaleX(x)` / `scaleY(y)` | Aumenta largura/altura |
| `rotate(n)` | Rotaciona n graus (ex.: `rotate(45deg)`) |
| `skew(x, y)` | Inclina nos eixos X e Y |

⚠️ O slide escreve `transition: [função]`; o correto é `transform`.

## 14. Transições

Definem como o navegador conduz a **mudança de estado** de um elemento, gerando um efeito. São declaradas na **regra inicial** do elemento.

```css
transition: [property] [duration] [timing-function] [delay];
transition: width 1s ease-in-out 0.5s;
```

| Propriedade | Função | Exemplo |
|---|---|---|
| `transition-property` | Propriedade afetada | `width` |
| `transition-duration` | Tempo para concluir | `1s` |
| `transition-delay` | Espera entre o disparo e o início | `0.5s` |
| `transition-timing-function` | Dinâmica do tempo | `linear`, `step-end`, `steps(x, end)`, `ease`, `ease-in`, `ease-out`, `ease-in-out` |

```css
.caixa       { width: 100px; transition: width 1s; }  /* regra inicial */
.caixa:hover { width: 200px; }                        /* novo estado */
```

⚠️ O slide escreve `transition-time-function` e `easy…`; os corretos são `transition-timing-function` e `ease…`. Com os nomes errados o navegador descarta a declaração e fica no padrão `ease`, sem dar erro.

## 15. Animações

Criam efeitos animados. A sequência é definida com **`@keyframes`** e aplicada por `animation-name`:

```css
@keyframes nome_sequencia {
    from { background-color: red; }
    to   { background-color: yellow; }
}

@keyframes nome_sequencia {
    0%   { background-color: blue; }
    50%  { background-color: red; }
    100% { background-color: red; }
}
```

| Propriedade | Função | Valores |
|---|---|---|
| `animation-name` | Animação a aplicar (nome do `@keyframes`) | `nome_sequencia` |
| `animation-duration` | Tempo para concluir | `1s` |
| `animation-delay` | Atraso para começar | `0.5s` |
| `animation-iteration-count` | Quantas vezes executa | `n`, `infinite` |
| `animation-direction` | Sentido de execução | `normal`, `reverse`, `alternate`, `alternate-reverse` |
| `animation-timing-function` | Dinâmica do tempo | `linear`, `ease`, `ease-in`, `ease-out`, `ease-in-out`, `cubic-bezier(n,n,n,n)` |
| `animation-fill-mode` | Estilo aplicado antes/depois da animação | `none`, `forwards`, `backwards`, `both` |

⚠️ Erros do slide: `from: {` (o correto é `from {`, sem dois-pontos; com os dois-pontos o `@keyframes` fica vazio e a animação não faz nada); o exemplo de `animation-iteration-count` repete `animation-delay`; as descrições de `animation-direction` e `animation-fill-mode` foram copiadas da de `timing-function`.
