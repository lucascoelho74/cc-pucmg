# JavaScript

> Fontes: Notas de aula 4.1 (Linguagem JavaScript — Introdução) e 4.2 (Noções Básicas).
> Página ao vivo, com os exemplos executáveis: `javascript.html`. DOM: `09-javascript-dom.md`. JSON: `10-json.md`.

## 1. O que é

| Camada | Papel |
|---|---|
| HTML | Estrutura do conteúdo |
| CSS | Formato de apresentação |
| **JavaScript** | **Interatividade** e aplicações ricas |

## 2. História e ECMAScript

- **1995**: criado por **Brendan Eich** na **Netscape** (JS 1.0).
- **1996**: transferido para a **ECMA International** padronizar; a primeira versão do ES sai em **1997**.
- O padrão se chama **ECMA-262**; em **1998** também foi aprovado como **ISO/IEC 16262**. (O slide diz que ele foi "batizado ECMA-262" em 1998; o nome já era esse desde 1997.)
- **2005**: o **AJAX** alavanca o uso do JavaScript.
- **2009**: sai o **ES5**; nasce o **CommonJS**, para levar o JS além do navegador.
- **2015**: sai o **ES6** (ES2015).
- O **TC39** (github.com/tc39) é o comitê que cuida da evolução.

| Versão | Novidades |
|---|---|
| JS 1.0 (1995) | Primeira versão |
| ES3 (1999) | Expressões regulares, métodos de String, try/catch |
| ES5 (2009) | Strict mode, suporte a JSON |
| ES6 (2015) | Classes, módulos, arrow functions, `let` e `const`, template literals, Promises |
| ES7 (2016) | `Array.includes`, operador `**` |
| ES8 (2017) | Funções async, memória compartilhada, Atomics |
| ES9 (2018) | Mudanças em regex, `Promise.finally`, iteração assíncrona |

Desde 2015 sai uma versão por ano, chamada pelo ano (ES2016, ES2017…). ⚠️ O slide diz que o ES5 é a versão com maior compatibilidade e que o ES6 está "em adoção": isso é de anos atrás. Hoje todos os navegadores atuais suportam o ES6 e as versões seguintes.

### Motores

| Navegador | Motor web | Motor JavaScript |
|---|---|---|
| Firefox | Gecko | SpiderMonkey |
| Chrome | Blink | V8 |
| Safari | WebKit | JavaScriptCore |
| Internet Explorer | Trident | Chakra |
| Edge | EdgeHTML | Chakra |
| Opera | Presto → Blink | V8 (desde a troca para Blink) |

O slide também cita o **Rhino**, motor de JavaScript escrito em Java (da Mozilla), usado fora do navegador.

⚠️ Desatualizado no slide: desde 2020 o **Edge usa Blink e V8** (a mesma base do Chrome), e o **Internet Explorer foi aposentado em 2022**.

## 3. JavaScript × Java

| | JavaScript | Java |
|---|---|---|
| Sintaxe | Parecida | Parecida |
| Modelo | Baseado em **objetos** (protótipos) | Baseado em **classes** |
| Tipagem | **Dinâmica**: o tipo não é declarado | Estática |
| Execução | Interpretada (no navegador) | Compilada (roda na JVM) |
| Dependência | Depende da página Web | Aplicação independente |

⚠️ Precisões: desde o ES6 existe `class` em JS, mas é açúcar sobre protótipos. E os motores atuais (V8, SpiderMonkey) compilam o JS na hora (JIT); "interpretada" é uma simplificação. O JS também roda fora do navegador (Node.js).

## 4. Formas de utilização

As mesmas três do CSS:

```html
<head>
  <script type="text/javascript" src="script.js"></script>   <!-- arquivo externo -->
  <script type="text/javascript">
    /* bloco interno */
    alert('Passei por aqui!');
  </script>
</head>
<body>
  <p onClick="alert('Voce clicou no parágrafo');">...</p>   <!-- inline -->
</body>
```

- Prefira o **arquivo externo**, como no CSS. Inline mistura conteúdo e comportamento.
- `type="text/javascript"` é opcional no HTML5 (já é o padrão).

## 5. Capacidades do JavaScript

1. **Manipular a página e tratar eventos**: DOM (*Document Object Model*)
2. **Comunicar com o servidor** e usar APIs via **AJAX** (`XMLHttpRequest`; hoje também `fetch`)
3. **Guardar dados no navegador**: IndexedDB e LocalStorage
4. **APIs do HTML5**: Canvas, Media, File, Drag and Drop, Geolocation, Web Workers, History

## 6. Console do navegador

- Abre nas ferramentas do desenvolvedor: **Windows `Ctrl` + `Shift` + `I`** (ou `F12`); **Mac `Cmd` + `Option` + `I`** (o slide mostra o símbolo truncado).
- Mostra informações da página (erros, avisos) e tem uma linha de comando para testar expressões JavaScript.

## 7. Polyfills

- Polyfill: código que implementa uma função moderna em navegadores antigos. Um "tapa-buracos".
- Exemplos: sessionStorage no IE7; **HTML5Shiv** (tags semânticas no IE 6, 7 e 8); **Respond.js** (media queries `min/max-width` no IE 6, 7 e 8).
- Recursos citados: **Polyfill.io** e **Babel Polyfill**.

⚠️ **Não use o polyfill.io**: em 2024 o domínio foi vendido e passou a injetar código malicioso nos sites que o carregavam. E o Babel é um **transpilador** (reescreve JS novo em ES5); o "Babel Polyfill" foi substituído pelo **core-js**.

## 8. Case e comentários

- JavaScript é **case sensitive** e usa **Unicode**: `Nome` ≠ `nome` ≠ `NOME`.

```js
// uma linha de comentário
/*
   comentário de
   várias linhas
*/
```

## 9. Variáveis e constantes

| Declaração | Escopo | Pode reatribuir? |
|---|---|---|
| `var a = 0;` | **Global** ou **de função** (ignora as chaves de bloco) | Sim |
| `let a = 0;` | **Bloco** (local) | Sim |
| `const A = 0;` | **Bloco**, como o `let` | **Não** |

```js
var a = 1;
{
  let c = 5;
}
console.log(a);   // 1
console.log(c);   // Uncaught ReferenceError: c is not defined
```

```js
var z = 'original Z';
{
  let x = 'original X';
  var y = 'original Y';
  console.log(`x: ${x} -- y: ${y} -- z: ${z} -- `);   // x: original X -- y: original Y -- z: original Z
  {
    const x = "novo---- X";                            // novo escopo ==> novo x
    console.log(`x: ${x} -- y: ${y} -- z: ${z} -- `);  // x: novo---- X ...
  }
  console.log(`x: ${x} -- y: ${y} -- z: ${z} -- `);    // de volta: original X
}
console.log(`z: ${z}`);   // z é global
console.log(`y: ${y}`);   // y também: var não respeita o bloco
console.log(`x: ${x}`);   // ReferenceError: x é local
```

🔗 `let` e `const` se comportam como variáveis locais de C e Java. O `var` é o diferente.

## 10. Tipos e estruturas de dados

**Tipagem dinâmica**: a variável não tem tipo; o valor tem.

```js
var a = 1;          console.log(a);   // 1
var a = 2.5;        console.log(a);   // 2.5
var a = "abc";      console.log(a);   // abc
var a = true;       console.log(a);   // true
var a = ["a", "e", "i", "o", "u"];  console.log(a);   // ["a", "e", "i", "o", "u"]
```

| Categoria | Tipos (no slide) |
|---|---|
| Primitivos | `undefined`, `boolean`, `number`, `string` |
| Objetos | `Date`, `Array`, `Function` |

⚠️ Faltam três primitivos no slide: **`null`**, **`bigint`** e **`symbol`**. E `typeof null` devolve `"object"`, um erro histórico da linguagem mantido por compatibilidade.

### Boolean e operadores lógicos

| Operador | Descrição | `x op y` é true quando… |
|---|---|---|
| `==` | Igual | x e y são iguais (**convertendo** tipos) |
| `===` | Igual e mesmo tipo | x e y são iguais **e** do mesmo tipo |
| `!==` | Não igual | x e y são diferentes |
| `>` `<` `>=` `<=` | Comparação | — |
| `!` | Negação | `!x` é true se x é false |
| `&&` | E | x e y são true |
| `\|\|` | Ou | pelo menos um é true |

⚠️ O slide chama o `&&` de "**E exclusivo**". Exclusivo é o **XOR** (um ou outro, não os dois); o `&&` é o E lógico comum de C e Java. Faltou também o `!=` (diferente, convertendo tipos).
⚠️ Prefira `===`: `5 == '5'` é `true` e `0 == ''` também, por conversão.

### Number

- Todos os números são **ponto flutuante de 64 bits** (🔗 o `double` de C e Java).
- `Math` tem as funções matemáticas avançadas.
- `NaN`: resultado de operação que não dá número válido.
- Infinitos: `Number.POSITIVE_INFINITY` e `Number.NEGATIVE_INFINITY`.

```js
console.log(Math.PI);                                 // 3.141592653589793
console.log(Math.round(5.8), Math.trunc(5.8), 0/0);   // 6 5 NaN
console.log(0.1 + 0.2);                               // 0.30000000000000004 (o mesmo do double)
```

### String

- Aspas `"abc"`, apóstrofos `'abc'` ou crases `` `abc` ``; sequência de caracteres Unicode.
- `+` concatena.
- Mesmo sendo primitivas, têm propriedades e métodos: `length`, `charAt()`, `toUpperCase()`, `toLowerCase()`.

| Escape | Saída |
|---|---|
| `\0` | NULL |
| `\'` / `\"` | Aspas simples / duplas |
| `\\` | Barra invertida |
| `\n` | Nova linha |
| `\r` | Retorno de carro |
| `\v` / `\t` | Tabulação vertical / tabulação |
| `\b` | Backspace |
| `\f` | Form feed |
| `\uXXXX` | Caractere Unicode |
| `\xXX` | Caractere Latin-1 |

```js
var a = "Exemplo\nOlá \'Mundo\'";
console.log(a);    // Exemplo
                   // Olá 'Mundo'
```

**Template literals** (crases): várias linhas e expressões com `${ expr }`.

```js
var name = "Bob", time = "today";
let s3 = `Hello ${name}, how are you ${time}?`;   // Hello Bob, how are you today?
```

### Conversões

```js
parseInt("256");      // 256
parseInt("2.56");     // 2 (para no ponto)
parseFloat("2.56");   // 2.56
"valor: " + 2.56;     // "valor: 2.56" (número → texto é automático)
```

⚠️ Pegadinhas: `'5' + 1` dá `"51"` (junta texto), mas `'5' - 1` dá `4` (converte). E `Number('12,5')` é `NaN`: vírgula não é separador decimal em JS.

### Objetos

- Coleção de pares **nome e valor**; o nome é string, o valor pode ser qualquer coisa, inclusive outro objeto.
- São **dinâmicos**: ganham propriedades e métodos a qualquer momento.

```js
var o = new Object();
o.name = "João";
o["age"] = 16;
console.log(o.name + "-" + o.age);   // João-16

var email = { mensagem: "Olá Pamela", detalhes: { para: "Pamela", de: "João" } };
console.log(email.mensagem);         // Olá Pamela
```

⚠️ O slide diz que JSON é "a forma como se descrevem os objetos em JavaScript". A notação literal de objetos (chaves) é do JS; o **JSON** é um formato de texto derivado dela, mais restrito (ver `10-json.md`).

### Date

- Construtores: `Date()`, `Date(milissegundos)`, `Date(string)`, `Date(ano, mês, dia, hora, minuto, segundo, ms)`.
- **Janeiro é 0, dezembro é 11.**

```js
new Date(2016, 0, 31).toLocaleString();   // 31/01/2016 00:00:00
```

### Array

- Arrays também são objetos; criados com `new Array()` ou com literal `[...]`; têm `length`.

```js
var a = new Array(); a[0] = "vermelho"; a[1] = "preto";   // ["vermelho", "preto"]
var b = new Array("rosa", "azul");                        // ["rosa", "azul"]
var c = ["amarelo", "verde"];  c.length;                  // 2
```

| Método | Descrição |
|---|---|
| `concat()` | Junta vetores e devolve uma cópia |
| `fill()` | Preenche com um valor fixo |
| `find()` / `findIndex()` | Primeiro elemento / índice que atende ao filtro |
| `forEach()` | Chama uma função para cada elemento |
| `indexOf()` / `lastIndexOf()` | Posição do elemento, do início / do fim |
| `Array.isArray()` | Verifica se é vetor |
| `join()` | Junta tudo numa string |
| `pop()` / `push()` | Remove do fim e devolve / adiciona no fim e devolve o novo tamanho |
| `reverse()` | Inverte a ordem |
| `slice()` | Copia um pedaço |
| `sort()` | Ordena |
| `splice()` | Adiciona/remove elementos |
| `toString()` / `valueOf()` | Converte em string / valor primitivo |

⚠️ `sort()` sem comparador ordena **como texto**: `[3, 10, 1].sort()` dá `[1, 10, 3]`. Para números: `sort((a, b) => a - b)` (🔗 a mesma ideia do comparador do `qsort` em C).

## 11. Controle de fluxo

Igual a C e Java:

```js
if (nota > 60) {
    alert('O aluno foi aprovado.');
} else {
    alert('O aluno foi reprovado.');
}

switch (fruta) {
    case 'abacaxi': alert('Abacaxi'); break;
    case 'banana':  alert('Banana');  break;
    default:        alert('Outras frutas'); break;
}

let i = 3;
while (i > 0) {             // algo dentro precisa mudar a condição, senão vira loop infinito
    alert('Contagem: ' + i);
    i--;
}

let aFrutas = ['banana', 'pera', 'uva'];
for (let i = 0; i < aFrutas.length; i++) {   // inicialização; expressão; finalização
    console.log(aFrutas[i]);
}
```

- `if`: a expressão booleana dá `true` ou `false` e escolhe o bloco.
- `switch`: o `break` faz o programa sair da estrutura depois do caso encontrado.
- ⚠️ No slide, `'uva’]` fecha com apóstrofo curvo (’), que não é aspas para o JS: dá erro de sintaxe. Acontece ao copiar do PowerPoint.

## 12. Funções

- Funções são **objetos**; aceitam qualquer número de parâmetros (nenhum é obrigatório, e podem vir mais que o declarado); devolvem um valor ou `undefined`.

```js
function soma(x, y) {
    var total = x + y;
    return total;
}
soma();       // NaN (undefined + undefined)
soma(2, 3);   // 5
```

**`arguments`**: variável local, parecida com array, com todos os valores recebidos.

```js
function media() {
    var soma = 0;
    for (var i = 0, j = arguments.length; i < j; i++) {
        soma += arguments[i];
    }
    return soma / arguments.length;
}
media(2, 3, 4, 5);                  // 3.5
media.apply(null, [2, 3, 4, 5]);    // 3.5
```

**Arrow functions**: sintaxe curta para funções anônimas.

```js
soma = function (a, b) { return a + b };   // tradicional
soma = (a, b) => { return a + b };         // arrow
soma = (a, b) => a + b;                    // arrow sem chaves: retorna a expressão
```

- O `this` numa arrow function é o do **bloco onde ela foi escrita** (*lexical this*), diferente das funções normais:

```js
var bob = {
    _name: "Bob",
    _friends: [],
    printFriends() {
        this._friends.forEach(f => console.log(this._name + " knows " + f));   // this ainda é o bob
    }
};
```

```js
evens = [0, 2, 4, 6, 8, 10, 12, 14, 16];
var odds  = evens.map(v => v + 1);                     // [1, 3, 5, ...]
var nums  = evens.map((v, i) => v + i);                // [0, 3, 6, ...]
var pairs = evens.map(v => ({ even: v, odd: v + 1 })); // objeto literal entre parênteses
```

⚠️ `soma = function…` e `evens = […]` sem `let`/`const`/`var` criam variável global sem querer; em strict mode e em módulos isso dá erro.

**Parâmetros default:**

```js
function foo(index = 0, testing = true) { console.log(`index: ${index} | testing: ${testing}`); }
foo();          // index: 0 | testing: true
foo(5);         // index: 5 | testing: true
foo(8, false);  // index: 8 | testing: false
```

## 13. Classes

- No slide, "classes" são **funções construtoras**: inicializam objetos; `this` é o objeto atual; `new` chama a construtora (como em C++).

```js
function Pessoa(primeiro, ultimo) {
    this.primeiro = primeiro;
    this.ultimo = ultimo;
    this.nomeCompleto = function () { return this.primeiro + ' ' + this.ultimo; };
}
var chefe = new Pessoa("João", "Paiva");
```

- Esse formato **duplica os métodos** em cada objeto. O slide sugere definir as funções fora e só atribuir a referência.
- ⚠️ No segundo slide há um erro de digitação: `nomeiInvertidoDePessoa` (com "i" a mais). A função não existe e o `new Pessoa()` dá `ReferenceError`.
- Desde o ES6 existe `class`, mais perto do Java, com os métodos no **protótipo** (uma cópia para todos os objetos):

```js
class Pessoa {
    constructor(primeiro, ultimo) { this.primeiro = primeiro; this.ultimo = ultimo; }
    nomeCompleto() { return this.primeiro + ' ' + this.ultimo; }
}
```

## 14. Módulos

Um arquivo exporta, outro importa:

```js
// lib/math.js
export function sum(x, y) { return x + y; }
export const pi = 3.141593;

// app.js
import * as math from "lib/math";
alert("2π = " + math.sum(math.pi, math.pi));

// otherApp.js
import { sum, pi } from "lib/math";
alert("2π = " + sum(pi, pi));
```

| Exportação | Uso |
|---|---|
| **Named exports** | Vários por módulo: `export const sqrt = Math.sqrt;` `export function square(x) {…}` |
| **Default export** | Um só por módulo: `export default function () {…}` ou `export default class {…}` |

```js
import theDefault, { named1, named2 } from 'src/mylib';
import theDefault from 'src/mylib';
import { named1, named2 } from 'src/mylib';
import { named1 as myNamed1, named2 } from 'src/mylib';   // renomeando
import * as mylib from 'src/mylib';                       // tudo num objeto
import 'src/mylib';                                       // só carrega, sem importar nada
```

- Implementações anteriores: **CommonJS** (carregamento síncrono, foco em servidores) e **AMD** (*Asynchronous Module Definition*, assíncrono, foco em navegadores).
- ⚠️ No navegador, na prática: o script principal precisa de `<script type="module" src="app.js">`; o caminho do import precisa ser relativo e com extensão (`"./lib/math.js"`, não `"lib/math"`); e módulos **não carregam por `file://`**, só por um servidor (ex.: Live Server).

## 15. Destructuring

Associa elementos por casamento de padrões:

```js
var [a, b, c] = [1, 'orange', true];   // a: 1 | b: orange | c: true

function g({ name }) { console.log(`name: ${name}`); }
g({ name: 5 });                        // name: 5 (também na posição de parâmetro)

var [a] = [];                          // a: undefined (fail-soft: não dá erro)
var [a, b = 1] = [2];                  // a: 2 | b: 1 (valor padrão)
```

## 16. Referências do slide

- ECMAScript 2015 Language Specification: ecma-international.org/ecma-262/6.0
- The ES6 Guide: flaviocopes.com/es6
- ECMAScript 6 New Features: es6-features.org
- Exploring ES6: exploringjs.com/es6
- ECMAScript 6, de Luke Hoban: github.com/lukehoban/es6features (fonte de parte dos exemplos)
