# CSS responsivo: viewport, media queries, Flex e Grid

> Fontes: Módulo 2, PDFs 002 (CSS Viewport e Media Queries) e 003 (Layout Flex e Grid, partes 1 a 3).
> Página ao vivo: `layout-responsivo.html`. Conceitos de responsividade e breakpoints do Bootstrap: `05-web-e-computacao-movel.md` e `06-bootstrap.md`.

## 1. Viewport

- **Viewport** = a área visível da página. É menor no celular do que no desktop.
- Antes de tablets e smartphones, as páginas eram feitas só para monitor, com design estático e tamanho fixo.
- **Sem** a meta tag, o navegador do celular tenta encaixar a página inteira na tela (fica minúscula).
- **Com** a meta tag, a página acompanha a largura do aparelho.

```html
<meta name="viewport" content="width=X, Y, Z">
<!-- X = valor fixo em px ou device-width
     Y = initial-scale=1
     Z = minimum-scale / maximum-scale / user-scalable -->

<meta name="viewport" content="width=device-width, initial-scale=1">
```

⚠️ `user-scalable=no` e `maximum-scale=1` bloqueiam o zoom com os dedos. Quem enxerga mal depende dele, e a WCAG exige que o zoom funcione: deixe-o livre.

### Unidades relativas à viewport

| Unidade | Vale |
|---|---|
| `vw` | 1% da **largura** da viewport |
| `vh` | 1% da **altura** da viewport |
| `vmin` | 1% do **menor** lado (largura ou altura) |
| `vmax` | 1% do **maior** lado |

🔗 É como `%`, só que medido pela janela inteira e não pelo elemento pai.

## 2. Media queries

Seletores que só valem em certas condições: um tamanho de tela, o modo impressão, o celular deitado (**paisagem**) ou em pé (**retrato**).

```css
@media screen and (max-width: 768px) {   /* @media + tipo de mídia + condições */
  #contents { width: 60%; }               /* CSS aplicado só quando tudo for verdade */
  #sidebar  { width: 40%; }
}
```

| Parte | Valores |
|---|---|
| **Tipos de mídia** | `all`, `print`, `screen` (o slide também lista `speech`, `braile`, `projection`) |
| **Condicionais** | `and`, `not` (a vírgula funciona como "ou") |
| **Características** | `min-width`, `max-width`, `orientation: portrait / landscape`, `min-resolution`… |

⚠️ Pela especificação atual (Media Queries nível 4), só `all`, `screen` e `print` são usados. `projection`, `braille` (o slide escreve "braile") e similares estão obsoletos e não batem com nada; `speech` existe mas os navegadores comuns não o aplicam.

Exemplo do slide, uma cor de fundo por faixa de largura:

```css
@media screen and (min-width: 1001px) and (max-width: 1400px) { body { background-color: red; } }
@media screen and (min-width: 501px)  and (max-width: 1000px) { body { background-color: blue; } }
@media screen and (min-width: 240px)  and (max-width: 500px)  { body { background-color: white; } }
```

- Também é possível usar `not` para negar a query.
- ⚠️ Entre `max-width: 500px` e `min-width: 501px` sobra uma fresta: com zoom, a janela pode ter 500,5px e nenhuma regra vale. A sintaxe de intervalo evita isso: `@media (500px < width <= 1000px)`.

### Razão de pixel (*device pixel ratio*)

- No monitor, 1px de CSS = 1px físico. No celular **não**: a resolução lógica (a do CSS) é diferente da física (a do hardware).
- O breakpoint da media query usa a resolução **lógica**:

```
resolução lógica = resolução física ÷ razão do pixel
```

| Aparelho | Física | Razão | Lógica |
|---|---|---|---|
| Apple iPhone 11 Pro Max | 1242 × 2688 | 3 | 414 × 896 |
| Samsung S10 | 1440 × 3040 | 4 | 360 × 760 |

### Breakpoints comuns (larguras lógicas)

| Largura | Uso típico |
|---|---|
| 320 | Celular em pé |
| 480 | Celular deitado e em pé |
| 600 | Tablet pequeno em pé |
| 768 | Tablet grande em pé |
| 800 | Celular e tablet pequeno deitados |
| 1024 | Tablet grande deitado |
| 1280 | Desktop |
| 1440+ | Desktop de tela larga |

## 3. Um pouco de história do layout

Sem layout → layouts com **tabelas** → layouts com **float** → layouts com **frameworks** (o foco do curso, ex.: Bootstrap) → **Flex e Grid** (o padrão atual).

## 4. Flex e Grid

- São estruturas CSS que organizam elementos por **posição, tamanho e alinhamento**.
- Hoje são a **recomendação** para layouts responsivos.
- As duas técnicas podem trabalhar **juntas** (ex.: cabeçalho em flex dentro de uma página em grid).

| | Flex | Grid |
|---|---|---|
| Dimensões | **Uma**: linha **ou** coluna | **Duas**: linhas **e** colunas |
| Indicado para | Alinhar componentes em sequência | Layouts complexos, com itens ocupando várias linhas/colunas |
| Espaçamento | Calculado sozinho, sem se preocupar com a quantidade de itens | Você explicita o fracionamento das linhas e colunas |
| Mesclar linha e coluna | ❌ | ✅ |

## 5. Layout Flex

```css
.header {
    background: #727272;
    display: flex;                   /* liga o layout flex */
    flex-wrap: wrap;                 /* sem espaço para os itens, quebra a linha */
    justify-content: space-between;  /* espaçamento entre os itens */
    align-items: center;             /* alinhamento no outro eixo */
    padding: 20px;
}
```

| Propriedade | Onde | O que faz |
|---|---|---|
| `display: flex` | pai | Liga o flex: os filhos viram itens |
| `flex-direction` | pai | `row` (padrão) ou `column` |
| `flex-wrap` | pai | `nowrap` (padrão) ou `wrap` |
| `justify-content` | pai | Eixo principal: `flex-start`, `center`, `space-between`, `space-around`, `space-evenly` |
| `align-items` | pai | Outro eixo: `stretch` (padrão), `center`, `flex-start`, `flex-end` |
| `gap` | pai | Espaço entre os itens |
| `flex-basis` | filho | Tamanho de partida |
| `flex-grow` / `flex-shrink` | filho | Quanto cresce com sobra / encolhe com falta |

O slide mostra `display`, `flex-wrap`, `justify-content` e `align-items`. As outras completam o quadro e são as que fazem o wireframe abaixo funcionar.

**Mão na massa (wireframe flex):** cabeçalho com "Marca" à esquerda e menu (Home, Quem Somos, Serviços, Contato) à direita; seis itens (imagem + "Item n") em três colunas; rodapé "Copyright: todos os direitos reservados". Com `flex: 1 1 160px` nos itens e `flex-wrap: wrap`, as três colunas viram duas e depois uma, sem media query.

## 6. Grid Layout

```css
.grid1 {
    display: grid;                           /* liga o grid */
    grid-template-columns: repeat(3, 1fr);   /* três colunas, cada uma com 1 fração */
    max-width: 800px;                        /* largura máxima usada */
    margin: 0 auto;                          /* centraliza */
    grid-gap: 20px;                          /* espaço entre os itens */
}
```

- `fr` = uma fração do espaço que sobra. `repeat(3, 1fr)` = `1fr 1fr 1fr`; `2fr 1fr` dá à primeira coluna o dobro da segunda.
- `grid-gap` é o nome antigo de `gap`; os dois funcionam.

### Grid com sobreposição

```html
<div class="container">
  <div class="a">A</div> <div class="b">B</div> <div class="c">C</div>
  <div class="d">D</div> <div class="e">E</div> <div class="f">F</div>
</div>
```

```css
.container {
  display: grid;
  grid-gap: 10px;
  grid-template-columns: repeat(3, 100px);
}
.a { grid-column: 1 / 3; grid-row: 1; }      /* da linha vertical 1 até a 3: duas colunas */
.b { grid-column: 3;     grid-row: 1 / 3; }  /* duas linhas de altura */
.c { grid-column: 1;     grid-row: 2 / 4; }
```

Resultado:

```
┌───────────┬─────┐
│     A     │  B  │
├─────┬─────┤     │
│  C  │  D  │     │
│     ├─────┼─────┤
│     │  E  │  F  │
└─────┴─────┴─────┘
```

- As **linhas** do grid (as divisas, não as células) são numeradas a partir de 1, e de −1 a partir do fim.
- `início / fim`: o item vai da divisa `início` até a `fim`.
- Itens sem posição (D, E, F) ocupam os buracos que sobram, em ordem.
- ⚠️ Num site que também usa Bootstrap, não chame o pai de `.container`: o Bootstrap já tem essa classe. Na página do site ele virou `.grade-sobreposta`.

**Mão na massa (wireframe grid):** cabeçalho igual ao do flex; três "Postagens" em linha; abaixo, uma lista de seis itens (miniatura + texto) em duas colunas ocupando 2/3 da largura e um "Banner" ocupando 1/3; rodapé.

## 7. Grid + media query: o menu de celular

Para ficar mais próximo do modelo mobile:
1. Diminuir a marca
2. Esconder o menu
3. Criar um ícone (☰) que chama o menu em tela cheia
4. Estilizar o menu com **overlay** (camada escura por cima do conteúdo)
5. Botão de fechar (✕)

Sem JavaScript dá para fazer com `:target`, a pseudo-classe do elemento cujo id está no fragmento da URL:

```html
<a class="abrir-menu" href="#menu-celular">☰</a>
<div id="menu-celular" class="sobreposicao">
  <a href="#">✕</a>
  <a href="#">Home</a> <!-- ... -->
</div>
```

```css
.abrir-menu, .sobreposicao { display: none; }
.sobreposicao:target { display: flex; }          /* aparece quando a URL termina em #menu-celular */

@media (max-width: 767px) {
  .menu { display: none; }
  .abrir-menu { display: block; }
}
```

Com JavaScript, o mesmo fica um `<button>` que faz `classList.toggle('aberto')` (ver `09-javascript-dom.md`).

## 8. Alternativas de alinhamento: float × flex × grid

Seis caixas (A a F) de 100px lado a lado, quebrando linha:

```css
/* Float: o jeito antigo */
.box { float: left; width: 100px; margin: 5px; }

/* Flex */
.container { display: flex; flex-wrap: wrap; }
.box { flex-basis: 100px; margin: 5px; }

/* Grid */
.container {
  display: grid;
  grid-gap: 10px;
  grid-template-columns: repeat(auto-fit, 100px);   /* quantas colunas de 100px couberem */
}
```

- Com float, o pai não cresce para conter os filhos; é preciso um *clearfix* (`.container:after { content: ""; display: block; clear: both; }`).

## 9. Tipos de arranjos possíveis com grid

Cabeçalho, rodapé, barras laterais, colunas de tamanhos diferentes: o grid permite praticamente qualquer combinação. Referência de estudo: XWiki — *Layout Variations* (design.xwiki.org/xwiki/bin/view/Proposal/Skin10x/LayoutVariations).
