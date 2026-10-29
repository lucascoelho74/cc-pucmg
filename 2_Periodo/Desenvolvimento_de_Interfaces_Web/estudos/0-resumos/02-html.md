# HTML

> Fontes: DIW 120 (parte HTML), 161 (Elementos HTML), 162 (Elementos HTML – Formulários).
> Fluxo de requisições e árvore DOM: ver `01-fundamentos-da-web.md`. Aparência: ver `03-css.md`.

## 1. O que é

- **HTML** (*HyperText Markup Language*): **linguagem de marcação** baseada em **tags**, usada para produzir documentos/páginas Web no **formato de hipertexto**, interpretados pelos navegadores.
- **Hipertexto**: documento com **hiperlinks** para outros documentos relacionados → daí o nome Web ("teia").
- HTML descreve **estrutura e conteúdo**. Aparência fica com o CSS; comportamento, com o JavaScript.

## 2. Estrutura do documento

```html
<!DOCTYPE html>                                <!-- versão do HTML (HTML5) -->
<html>                                         <!-- documento -->
    <head>                                     <!-- cabeçalho: metadados -->
        <meta name="author" content="Rommel">
    </head>
    <body>                                     <!-- corpo: conteúdo exibido -->
        <h1> título </h1>
        <p> parágrafo </p>
    </body>
</html>
```

- **Elemento**: `<tag> [conteúdo] </tag>`
- **Atributo**: `nome="valor"`, sempre na tag de abertura

## 3. Tipos de elementos quanto à função

| # | Tipo | Para quê |
|---|---|---|
| 1 | **Metadados** | Informações sobre a página |
| 2 | **Textuais** | Conteúdo de texto |
| 3 | **Multimídia** | Imagens, áudio, vídeo |
| 4 | **Tabelas** | Dados tabulares |
| 5 | **Estrutura** | Separação e organização do conteúdo |
| 6 | **Formulários** | Entrada de dados pelo usuário |
| 7 | **Scripting** | Conteúdo dinâmico |
| 8 | **Integração** | Conteúdo externo ou multimídia avançada |

## 4. Metadados (dentro de `<head>`)

| Elemento | Função |
|---|---|
| `<title>` | Título do documento |
| `<style>` | Bloco de código CSS |
| `<link>` | Ligação com outros arquivos (CSS etc.) |
| `<meta>` | Informações sobre o documento: codificação, descrição, palavras-chave, autor… |

```html
<head>
  <title>Página de Exemplo</title>
  <meta name="description" content="PUC Minas Web site">
  <meta name="author" content="Rommel">
  <meta name="keywords" content="html, web, css">
  <link rel="stylesheet" href="style.css">
</head>
```

Os `<meta>` têm 3 formas: **`charset` | `http-equiv` | `name`**.

### `meta charset`

- Define a codificação de caracteres: `<meta charset="UTF-8">`
- Valores comuns: **UTF-8** (Unicode) ou antigos como Latin1 (Windows-1252 ou ISO-8859-1). ⚠️ O slide escreve "ISO 9959-1"; o correto é ISO-8859-1.
- Uma fonte cobre um *character set* (ou parte de um amplo como o Unicode). Caracteres que a fonte não trata aparecem "estranhos".

### `meta http-equiv`

Equivalem a **cabeçalhos da resposta HTTP** e orientam o navegador sobre como processar a página:

| Valor | Função | Exemplo |
|---|---|---|
| `content-type` | Tipo de conteúdo (MIME) do corpo | `<meta http-equiv="content-type" content="text/html; charset=UTF-8" />` |
| `expires` | Quando o documento expira | `<meta http-equiv="expires" content="Mon, 22 jul 2006 11:12:01 GMT" />` |
| `refresh` | Recarrega de tempos em tempos ou redireciona (segundos;url) | `<meta http-equiv="refresh" content="15;url=http://www.site.com" />` |
| `cache-control` | Controle de cache no cliente ou no proxy | `<meta http-equiv="cache-control" content="no-cache" />` |

Valores de `cache-control` segundo o slide:
- `public`: cache compartilhado (usado por diferentes usuários de um mesmo browser)
- `private`: cache para um usuário específico
- `no-cache`: página não é armazenada em cache
- `no-store`: cache temporário, a página não é arquivada

⚠️ Definição correta do HTTP: `no-cache` = **pode** guardar, mas precisa revalidar com o servidor antes de usar; `no-store` = **não guarda nada**. E navegadores atuais praticamente ignoram `cache-control`/`expires` via `<meta>`: o controle real vem do cabeçalho HTTP enviado pelo servidor.

### `meta name`

Palavras-chave e dados para **indexação** por máquinas de busca (Google, Bing):

```html
<meta name="copyright"   content="© 2016 PUC Minas" />
<meta name="author"      content="Rommel Carneiro" />
<meta name="description" content="Tecnologias Web" />
<meta name="keywords"    content="html, css, javascript" />
```

- **Dublin Core**: padrão de indexação muito usado (tags como author, description, keywords). Referência: dublincore.org
- ⚠️ O Google ignora `keywords` há anos; `description` ainda é usada no trecho exibido nos resultados.

### Open Graph protocol (ogp.me)

Define como a página aparece quando compartilhada (redes sociais):

```html
<html prefix="og: https://ogp.me/ns#">
<head>
  <title>The Rock (1996)</title>
  <meta property="og:title" content="The Rock" />
  <meta property="og:type"  content="video.movie" />
  <meta property="og:url"   content="https://www.imdb.com/title/tt0117500/" />
  <meta property="og:image" content="https://ia.media-imdb.com/images/rock.jpg" />
</head>
```

## 5. Tipos de elementos quanto ao fluxo

| Inline | Block |
|---|---|
| Dispostos **em linha**, seguindo o fluxo | **Iniciam nova linha**; não ficam à frente do que os precede |
| `<img>`, `<span>`, `<a>`, `<button>`, `<input>`, `<label>` | `<div>`, `<h1>`..`<h6>`, `<p>`, `<form>`, `<canvas>`, `<table>`, `<section>` |

O CSS pode mudar isso com `display` (ver `03-css.md`).

## 6. Elementos textuais

### Títulos, parágrafos, quebras e comentários

```html
<h1> Título 1 </h1>
<p> Este é um simples parágrafo de texto </p>
<h2> Título 2 </h2>
<!-- Quebra de linha -->
<p> Este é um simples parágrafo de texto <br /> com duas linhas </p>
```

### Elementos semânticos de texto (W3C HTML5)

| Elemento | Propósito | Exemplo |
|---|---|---|
| `a` | Hiperlink | `<a href="refs.html">referências</a>` |
| `em` | Ênfase (estresse) | `eu <em>adoro</em> limonada` |
| `strong` | Importância | `<strong>muito quente</strong>` |
| `small` | Comentário lateral | `<small>O álcool é viciante.</small>` |
| `cite` | Citação de obra | `<cite>Hugo v. Danielle</cite>` |
| `abbr` | Abreviatura | `<abbr title="Instituto Brasileiro de Geografia e Estatística">IBGE</abbr>` |
| `data` | Dado interpretado por computador | `<data value="978-0987467423">Aprendendo HTML</data>` |
| `time` | Data/hora interpretada por computador | `<time datetime="2011-11-12">12 de novembro</time>` |
| `code` | Código de computador | `<code>fruitdb</code>` |
| `i` | Voz alternativa | `<i>Citrus limon</i>` |
| `b` | Palavras-chave | `<b>limão</b>` |
| `br` | Quebra de linha | `PUC Minas <br> Belo Horizonte` |

### Listas

| Tag | Tipo | Itens |
|---|---|---|
| `<ol>` | Ordenada | `<li>` |
| `<ul>` | Não ordenada | `<li>` |
| `<dl>` | Definições | `<dt>` termo + `<dd>` definição |

```html
<ol> <li>primeiro item</li> <li>segundo item</li> </ol>
<ul> <li>primeiro item</li> <li>segundo item</li> </ul>
<dl> <dt>termo 01</dt> <dd>definição 01</dd> </dl>
```

### Links (`<a>`)

Referenciam outro conteúdo (mesmo site ou outro); ao clicar, o usuário vai até ele.

```html
<a href="http://pucminas.br" target="_blank">PUC Minas Web Site</a>
```

Valores de `target`:
- `_blank`: nova janela/aba
- `_self`: mesma janela (**padrão**)
- `_parent`: frame pai
- `_top`: janela atual inteira
- `nome_do_frame`: frame específico

## 7. Multimídia – imagens

```html
<img width="200" height="180" src="fish.jpg" alt="Peixe palhaço">
```

- Formatos mais aceitos: **GIF, JPG, PNG**
- `alt`: texto exibido quando a imagem não carrega. Recomendado: aumenta a **acessibilidade** (leitores de tela).

## 8. Tabelas

```html
<table border="1">
    <caption>Título da Tabela</caption>
    <thead>
        <tr> <th>Cabeçalho 1</th> <th>Cabeçalho 2</th> </tr>
    </thead>
    <tbody>
        <tr> <td>Lin 1 Col 1</td> <td>Lin 1 Col 2</td> </tr>
        <tr> <td>Lin 2 Col 1</td> <td>Lin 2 Col 2</td> </tr>
    </tbody>
</table>
```

`table` → `caption` (título) / `thead` (cabeçalho) / `tbody` (corpo) → `tr` (linha) → `th` (célula de cabeçalho) ou `td` (célula de dado).

## 9. Estrutura (layout)

Elementos: `div`, `header`, `nav`, `section`, `article`, `aside`, `footer`.

| Elemento | Papel |
|---|---|
| `div` | Contêiner **genérico**, sem significado |
| `header` | Cabeçalho |
| `nav` | Navegação |
| `section` | Seção temática |
| `article` | Conteúdo autônomo |
| `aside` | Conteúdo lateral/complementar |
| `footer` | Rodapé |

- Layout só com `<div>` não diferencia um conteúdo de outro.
- Layout com **elementos semânticos** dá significado a cada parte e pode ser processado por algoritmos, não só por humanos → **recomendado**.

## 10. Formulários

### Dinâmica

1. Navegador requisita a página com o form (`http://site.com/index.php`)
2. Servidor retorna a página com o form
3. Usuário preenche
4. Ao submeter, o navegador faz uma requisição para a URL de processamento (`http://site.com/login.php`) com os dados
5. Servidor processa o formulário
6. Servidor retorna a página com o resultado ("Login efetuado!")

### Exemplo base

```html
<form name="form_login" action="do_login.html" method="POST">
    Usuário: <input type="text" name="usuario" value=""><br />
    Senha: <input type="password" name="senha" value=""><br />
    <input type="submit" value="Ok">
</form>
```

**`<form>`** delimita o formulário:
- `name` / `id`: identificam o form na página
- `action`: URL disparada para processar
- `method`: como submeter via HTTP: **`POST`** ou **`GET`**
  - `GET` → os dados vão na **query** da URL (`?usuario=x&senha=y`); `POST` → vão no corpo da requisição

**`<input>`** define cada campo:
- `type`: tipo do campo (`text`, `password`, `submit`…)
- `name`: identifica o campo (é a chave enviada: `name=valor`)
- `value`: valor contido no campo

### Tipos de campo e atributos

| Tipo / atributo | Comportamento |
|---|---|
| `text` | Uma linha de texto livre (o mais comum) |
| `maxlength="14"` | Limita a quantidade de caracteres |
| `required` | Validação automática: impede submeter com o campo vazio |
| `password` | Texto mascarado |
| `email` | Valida se o e-mail é correto (com `@` e o nome do servidor) antes de submeter |
| `date` | Controla a edição e oferece um calendário |
| `radio` | Mesmo `name` → escolha de **uma** opção |
| `checkbox` | Mesmo `name` → escolha de **uma ou mais** opções |
| `submit` | Submete o form. Pode haver vários, mas todos executam a mesma ação |
| `reset` | Limpa todo o formulário |
| `hidden` | Repassa dados "ocultos" sem interação do usuário (ex.: token; passar dados entre formulários de vários passos) |

### Agrupadores, texto livre e lista de valores

- **`<fieldset>`** organiza os campos; a filha **`<legend>`** é o título do grupo.
- **`<textarea>`**: texto livre de várias linhas; `rows` e `cols` definem linhas e colunas exibidas. O conteúdo entre as tags é o texto inicial.
- **`<datalist>`**: conjunto de opções sugeridas para outro `<input>`, ligado pelo atributo `list` = `id` do datalist.

```html
<form>
  <fieldset>
    <legend>Informações Pessoais: </legend>
    Nome: <input type="text" name="nome" required><br>
    Email: <input type="email" name="email"><br>
    Data de nascimento: <input type="date" name="dt"><br>
    Sexo: <br>
    <input type="radio" name="sex" value="male">Masculino<br>
    <input type="radio" name="sex" value="female">Feminino<br>
  </fieldset>
  <fieldset>
    <legend>Quero:</legend>
    <input type="checkbox" name="acao" value="vel"> Ver teste de velocidade<br>
    <input type="checkbox" name="acao" value="ga"> Verificar google analytics<br>
  </fieldset>
  <input type="submit" value="Enviar">
</form>

<textarea name="texto" rows="10" cols="50">Preencha com algum texto</textarea>

<input type="hidden" name="token" value="KD23SDF10@42SDFdfSDfsd">

<input list="browsers" name="browser">
<datalist id="browsers">
  <option value="Internet Explorer">
  <option value="Firefox">
  <option value="Chrome">
  <option value="Opera">
  <option value="Safari">
</datalist>
```

⚠️ O slide usa `<input type="options" list="browsers">`. `options` não é um tipo válido; o navegador cai no padrão `text`, por isso funciona. O correto é omitir o `type` (ou usar `text`).

## 11. Scripting

```html
<!-- Referencia um arquivo externo -->
<script src="arquivo.js"></script>

<!-- Inclui código de script na própria página -->
<script>
    alert('Seja bem vindo ao nosso site');
</script>
```

Scripts tornam a página dinâmica e podem estar em arquivo externo ou na própria página.

## 12. Integração

`<iframe>` anexa conteúdo de outros sites (YouTube, Google Maps…):

```html
<iframe width="560" height="315" src="https://www.youtube.com/embed/rdcuOytxjKY"
  allow="accelerometer; autoplay; encrypted-media; gyroscope; picture-in-picture"
  frameborder="0" allowfullscreen>
</iframe>
```

`<embed>` e `<object>` também servem para isso.
