# JavaScript: DOM (e os exercícios do Módulo 3)

> Fontes: Nota de aula 4.3 (Linguagem JavaScript — DOM) e as duas imagens do Módulo 3 (calculadora e jogo da memória).
> Páginas ao vivo: `dom.html`, `calculadora.html`, `jogo-da-memoria.html`. Base da linguagem: `08-javascript.md`.

## 1. O que é o DOM

- **Document Object Model**: API orientada a objetos para manipular as estruturas do navegador e do documento Web: **conteúdo, estrutura e estilos**.
- É um **padrão W3C**, independente de plataforma e de linguagem.
- 🔗 É a árvore que o navegador monta ao fazer o *parse* do HTML (ver `01-fundamentos-da-web.md`).

```html
<!DOCTYPE html>
<html lang="pt-br">
<head></head>
<body>
  <h1> Título </h1>
  <button id="btnHello">Hello</button>
</body>
<script src="script.js"></script>
</html>
```

```js
// script.js
var elem = document.getElementById('btnHello');
elem.addEventListener('click', function () {
    alert("Hello World!");
}, false);
```

⚠️ No slide o `<script>` está **depois** do `</body>`. Funciona porque o navegador corrige, mas o lugar válido é o fim do `<body>` (ou o `<head>` com `defer`).

## 2. Objetos do DOM

```
window
├── history     sites visitados
├── navigator   informações do navegador
├── document    o documento HTML (acesso a todos os outros elementos)
│   ├── link, form, anchor
│   └── form → button, checkbox, radio, password, reset, submit...
├── location    a URL atual
└── screen      a tela do cliente
```

| Objeto | Contém |
|---|---|
| **Window** | A janela do navegador |
| **Navigator** | Informações sobre o navegador |
| **Screen** | Informações sobre a tela do cliente |
| **History** | Os sites visitados |
| **Location** | Informações sobre a URL atual |
| **Document** | O documento HTML; por ele se chega a Anchor, Area, Base, Body, Button, Event, Form, Frame, IFrame, Image, Input (Button, Checkbox, File, Hidden, Password, Radio, Reset, Submit, Text), Link, Meta, Object, Option, Select, Style, Table, TableCell, TableRow, Textarea |

## 3. Eventos

Tratar eventos com **listeners** no JavaScript separa HTML de JavaScript e deixa o código mais legível:

```html
<button id="btnHello">Hello</button>
<script>
    var elem = document.getElementById('btnHello');
    elem.addEventListener('click', function () {
        alert("Hello World!");
    });
</script>
```

Famílias de eventos: interface (UI), foco e blur, mouse, teclado, formulário, mutação e *observers*, HTML5 e CSS.

| Evento | Quando ocorre | Atributo |
|---|---|---|
| `click` | Clique no link ou elemento de formulário | `onclick` |
| `change` | Valor de texto, textarea ou seleção alterado | `onchange` |
| `focus` | Elemento de formulário recebe o foco | `onfocus` |
| `blur` | Elemento de formulário perde o foco | `onblur` |
| `mouseover` | Mouse entra no elemento | `onmouseover` |
| `mouseout` | Mouse sai do elemento | `onmouseout` |
| `select` | Campo de entrada selecionado | `onselect` |
| `submit` | Formulário submetido | `onsubmit` |
| `resize` | Janela redimensionada | `onresize` |
| `load` | Elemento carregado (window, body, frame, img, link) | `onload` |
| `unload` | Usuário sai da página | `onunload` |

- No atributo, o nome leva `on` (`onclick`); no `addEventListener`, vai sem (`'click'`).
- ⚠️ `unload` está obsoleto e pode nem disparar; use `pagehide` (ou `visibilitychange`).
- Faltou na tabela, mas é muito usado: `keydown` / `keyup` (teclado; a calculadora usa).

### Objeto evento

A função de tratamento recebe, por parâmetro, um objeto que representa o evento:

```js
document.getElementById("formX").addEventListener("submit", function (event) {
    event.preventDefault();   // não envia o form ao servidor: o tratamento é feito aqui
    // ...
});
```

| Propriedade / método | Descrição |
|---|---|
| `target` | O elemento que disparou o evento (num clique, o elemento clicado) |
| `type` | O tipo do evento (num clique, `"click"`) |
| `timeStamp` | Quando disparou, em milissegundos |
| `preventDefault()` | Cancela o comportamento padrão (ex.: o envio do form no `submit`) |

### Eventos inline e `this`

```html
<p onmouseover="this.style.color='red';"
   onmouseout="this.style.color='black';">
   Olá Mundo
</p>
```

- `this` é o próprio elemento onde o evento está.
- 🔗 Esse efeito específico hoje se faz só com CSS (`p:hover { color: red; }`). Use JS quando o CSS não resolve.

## 4. Estrutura do documento: tudo é nó

| Nó | O que é |
|---|---|
| Documento | O documento inteiro (*document node*) |
| Elemento | Cada tag (*element node*) |
| Texto | O texto dentro dos elementos (*text node*) |
| Atributo | Cada atributo (*attribute node*) |
| Comentário | Cada comentário (*comment node*) |

- A relação é uma **árvore** (🔗 a de AEDs II): nós têm pai (*parent*) e filhos (*child*); a **raiz** (o documento) não tem pai; as **folhas** não têm filhos; nós com o mesmo pai são **irmãos**.
- Cada nó, exceto a raiz, tem **exatamente um pai**; um nó pode ter qualquer número de filhos.
- O texto de um elemento é um **nó filho** dele, do tipo texto.
- Atributos também são nós, mas **não têm pai** e têm nome e valor.

```
<html>
├── <head>
│   └── <title> → texto "Meu título"
└── <body>
    ├── <h1> → texto "Minha página"
    └── <a href="..."> → texto "Meu link"
```

O XML usado nos exemplos:

```xml
<?xml version="1.0" encoding="iso-8859-1"?>
<livraria>
    <livro categoria="culinária" idioma="en">
        <título>Everyday Italian</título>
        <autor>Giada de Laurentis</autor>
        <ano>2005</ano>
        <preço>30.00</preço>
        <disponibilidade quantidade="3"/>
    </livro>
    <livro categoria="infantil" idioma="pt-br">
        <título>Harry Potter</título>
        <autor>J.K.Rowling</autor>
        <ano>2005</ano>
        <preço>29.99</preço>
        <disponibilidade quantidade="15"/>
    </livro>
</livraria>
```

(As figuras do slide mostram um terceiro título, "Internet & WWW", que não está no XML. Na página do site ele foi acrescentado.)

### Propriedades de navegação

| Propriedade | Devolve |
|---|---|
| `documentElement` | O nó raiz (`<livraria>`, `<html>`) |
| `parentNode` | O pai |
| `firstChild` / `lastChild` | Primeiro / último filho |
| `nextSibling` / `previousSibling` | Próximo / anterior irmão |
| `childNodes` | Lista dos filhos (como um vetor) |

### `nodeName`, `nodeValue`, `nodeType`

| Nó | `nodeName` | `nodeValue` | `nodeType` |
|---|---|---|---|
| Elemento `<título>` | `"título"` | `null` | 1 (`ELEMENT_NODE`) |
| Atributo `quantidade="15"` | `"quantidade"` | `"15"` | 2 (`ATTRIBUTE_NODE`) |
| Texto "Harry Potter" | `"#text"` | `"Harry Potter"` | 3 (`TEXT_NODE`) |
| Comentário | `"#comment"` | o texto | 8 (`COMMENT_NODE`) |
| Documento | `"#document"` | `null` | 9 (`DOCUMENT_NODE`) |

Outros `nodeType`: 4 CDATA, 5 entity reference, 6 entity, 7 processing instruction, 10 document type, 11 document fragment, 12 notation.

⚠️ Precisões:
- O slide diz que `nodeName` vem "em caixa alta". Isso vale para elementos **HTML** (`DIV`); em XML ele mantém como foi escrito (`título`).
- **Pegadinha dos espaços**: a quebra de linha e a indentação entre as tags também são nós de texto. O `firstChild` de `<livraria>` é esse texto, não o primeiro `<livro>`. Para pular os textos: `firstElementChild`, `lastElementChild`, `nextElementSibling`, `previousElementSibling` e `children`.
- `childNodes` e `getElementsByTagName` não devolvem vetores de verdade (são `NodeList` e `HTMLCollection`): têm `length` e índice, mas não têm `map` ou `filter`. `[...lista]` converte.

## 5. Navegação

```js
var x = xmlDoc.getElementsByTagName("livro");   // ignora a estrutura: todos os <livro>
for (var i = 0; i < x.length; i++) {
    // faz algo com cada <livro>
}

xmlDoc.getElementsByTagName("título")[0].childNodes[0].nodeValue;   // "Everyday Italian"
```

| Método | Devolve |
|---|---|
| `getElementsByTagName("nome")` | **Lista** de elementos com aquele nome |
| `getElementById("id")` | **Um** elemento (ex.: `<p id="grupo">`) |
| `getAttribute("nome")` | O valor de um atributo |

```js
xmlDoc = loadXMLDoc("livros.xml");
var x = xmlDoc.getElementsByTagName('livro');
for (i = 0; i < x.length; i++) {
    document.write(x[i].getAttribute('categoria'));   // culinária, infantil
    document.write("<br />");
}
```

⚠️ Correções:
- `loadXMLDoc()` **não existe** no navegador: era uma função auxiliar do W3Schools. Hoje: `fetch('livros.xml')` + `new DOMParser().parseFromString(texto, 'application/xml')`.
- `document.write()` deve ser evitado: chamado depois do carregamento, apaga a página. Use `textContent` ou `append`.
- No exemplo de títulos o slide busca `'title'`, mas a tag do XML é `<título>`: não acharia nada.
- Faltou no slide (e é o mais usado no HTML hoje): `querySelector('seletor CSS')` (o primeiro) e `querySelectorAll('seletor CSS')` (todos).

## 6. Manipulação

| Para | Método |
|---|---|
| **Criar** | `createElement(nome)`, `createTextNode(texto)`, `createAttribute(nome)` (o valor vai em `.value`), `createComment(texto)` |
| **Adicionar** | `appendChild(nó)` (no fim), `insertBefore(novo, especificado)`, `setAttribute(nome, valor)`, `setAttributeNode(atributo)`, `insertData(início, texto)` |
| **Remover** | `removeChild(nó)`, `removeAttribute(nome)`, `removeAttributeNode(nó)`, `deleteData(início, tamanho)` (só em nó texto; início a partir de 0) |
| **Substituir** | `replaceChild(novo, velho)`, `replaceData(início, tamanho, texto)` |
| **Copiar** | `cloneNode(modo)` |

```js
// adicionar um atributo em todos os livros
var x = xmlDoc.getElementsByTagName("livro");
for (i = 0; i < x.length; i++) {
    x.item(i).setAttribute("edição", "primeira");
}

// ou criando o nó atributo
for (i = 0; i < x.length; i++) {
    newatt = xmlDoc.createAttribute("edição");
    newatt.value = "primeira";
    x[i].setAttributeNode(newatt);
}
```

⚠️ Precisões:
- `cloneNode(true)` copia o nó **e os filhos**; `cloneNode(false)`, só o nó. Os **atributos vêm nos dois casos** (o slide dá a entender que só no `true`).
- Faltou no slide: `textContent` (lê/escreve o texto), `innerHTML` (lê/escreve como HTML) e `classList.add / remove / toggle` (mexe nas classes, deixando a aparência com o CSS).
- **Segurança**: com texto digitado pelo usuário, use `textContent`. Com `innerHTML`, alguém pode injetar HTML e código na página.

## 7. Exercícios do Módulo 3

O módulo só traz as duas imagens; o comportamento abaixo é o que elas mostram, completado com o funcionamento comum desses programas. As duas soluções estão no site.

### Calculadora (`calculadora.html` + `calculadora.js`)

```
[               visor: 0 ]   visor preto, número à direita
[ 7 ]  [ 8 ]  [ 9 ]  [ ÷ ]
[ 4 ]  [ 5 ]  [ 6 ]  [ × ]   dígitos brancos, operadores amarelos
[ 1 ]  [ 2 ]  [ 3 ]  [ − ]
[    0     ]  [ , ]  [ + ]   o 0 ocupa duas colunas
              [AC ]  [ = ]   AC cinza na coluna 3
```

- Cores tiradas da imagem: fundo `#9B4524`, visor `#000000`, dígitos `#F8F9FA`, operadores `#FFC12C`, AC `#6C757D`.
- **Layout**: `grid-template-columns: repeat(4, 1fr)`; o 0 com `grid-column: span 2`; o AC com `grid-column: 3` (o `=` cai na coluna 4 sozinho).
- **Estado** em quatro variáveis: número no visor (texto, com vírgula), número anterior, operador escolhido e se o próximo dígito começa um número novo.
- **Eventos**: um listener só no pai das teclas, com `event.target.closest('button')`; outro no `keydown` para o teclado.
- **Sem `eval`**: a conta é uma função com `switch` das quatro operações.
- **Ponto flutuante**: `0,1 + 0,2` daria `0,30000000000000004`; `toPrecision(12)` arredonda e o visor mostra `0,3`.
- **Divisão por zero** mostra "Erro" (em JS, `1/0` é `Infinity`).
- **Ordem**: da esquerda para a direita, como calculadora simples: `2 + 3 × 4 = 20`.

### Jogo da memória (`jogo-da-memoria.html` + `memoria.js`)

- **Tela**: cronômetro laranja no topo (`#FFA522`, formato `mm:ss`), tabuleiro 4 × 4 (16 cartas, 8 pares) e botão "Iniciar" azul (`#5AAAFC`).
- ⚠️ Na imagem o texto do botão é branco: sobre `#5AAAFC` o contraste é de só 2,4:1, abaixo do mínimo da WCAG (ver `04-ux-design-e-projeto-web.md`). No site ele ficou preto (8,6:1).
- **Cartas**: botões criados com `createElement`, cada um com duas imagens empilhadas (verso e frente). A classe `virada` aplica `rotateY(180deg)` e `backface-visibility: hidden` esconde a face de costas.
- **Jogada**: guarda a primeira carta; na segunda, se as figuras batem, as duas ficam viradas; senão o jogo trava por 900 ms (`setTimeout`) e desvira.
- **Cronômetro**: `setInterval` soma um segundo; `clearInterval` para no último par ou ao reiniciar.
- **Embaralhar**: Fisher-Yates, que dá a mesma chance a todas as ordens. `sort(() => Math.random() - 0.5)` não dá.
- Na imagem as cartas são fotos; no site são desenhos SVG em `img/memoria/` (para usar fotos, basta trocar os arquivos mantendo os nomes).
