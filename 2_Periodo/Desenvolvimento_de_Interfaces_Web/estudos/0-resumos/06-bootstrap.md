# Bootstrap

> Fonte: DIW 230. Conceitos de responsividade e breakpoints: ver `05-web-e-computacao-movel.md`.

## 1. O que é

- **Framework gratuito e de código aberto** para desenvolver **aplicações web responsivas**, com foco no cliente (**front-end**).
- Traz modelos prontos em HTML e CSS para tipografia, formulários, botões, tabelas, navegação, modais, carrosséis e muito mais, além de **plugins JavaScript opcionais**.
- Criado por **Mark Otto e Jacob Thornton** no **Twitter**; lançado como open source em **2011** no GitHub. Em **junho de 2014** foi o projeto nº 1 do GitHub.
- **Design responsivo**: se ajusta automaticamente aos dispositivos, de smartphones e tablets até grandes telas de desktop.

## 2. Instalação

Site oficial: getbootstrap.com

| Compiled CSS and JS | Código-fonte |
|---|---|
| Pacote **pronto para uso** | Arquivos-fonte para **customizar** |
| CSS e JavaScript já empacotados | **Requer ferramentas de compilação** |
| Sem documentação, fontes e dependências | Inclui fontes, documentação e exemplos |

### Via CDN (exemplo do slide)

```html
<!DOCTYPE html>
<html lang="en">
<head>
    <meta charset="UTF-8">
    <meta http-equiv="X-UA-Compatible" content="IE=edge">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>Exemplo Bootstrap</title>

    <!-- CSS do Bootstrap -->
    <link href="https://cdn.jsdelivr.net/npm/bootstrap@5.3.0-alpha1/dist/css/bootstrap.min.css"
          rel="stylesheet"
          integrity="sha384-GLhlTQ8iRABdZLl6O3oVMWSktQOp6b7In1Zl3/Jr59b6EGGoI1aFkw7cmDA6j6gD"
          crossorigin="anonymous">
</head>
<body>
    <p>Hello, Bootstrap</p>

    <!-- Javascript do Bootstrap -->
    <script src="https://cdn.jsdelivr.net/npm/bootstrap@5.3.0-alpha1/dist/js/bootstrap.bundle.min.js"
            integrity="sha384-w76AqPfDkMBDXo30jS1Sgez6pr3x5MlQ1ZAGC+nuZB+EYdgRZgiwxhTBTkF7CXvN"
            crossorigin="anonymous"></script>
</body>
</html>
```

- **CSS no `<head>`**, **JS no fim do `<body>`**.
- `meta viewport` é essencial para o layout responder no celular.
- `integrity`: hash SHA-384 que o navegador confere; se o arquivo baixado não bater, ele é bloqueado.
- ⚠️ `5.3.0-alpha1` é uma versão de **pré-lançamento**. Em projeto, copie do getbootstrap.com o link e o hash da versão **estável** atual.

## 3. Sistema de grid

O Bootstrap divide a largura da tela em **12 colunas**.

Hierarquia: **container → row → col**
1. Colunas (`.col`) ficam dentro de linhas (`.row`)
2. Linhas (`.row`) ficam dentro de containers (`.container`)
3. Containers têm largura **fixa** (`.container`) ou **fluida** (`.container-fluid`)

```html
<div class="container">
    <div class="row">
        <div class="col-md-6">.col-md-6</div>
        <div class="col-md-6">.col-md-6</div>
    </div>
</div>
```

### Breakpoints

Pontos de ajuste do layout conforme o tamanho da tela:

| Breakpoint | Largura da tela | `max-width` do `.container` | Prefixo da classe |
|---|---|---|---|
| **xs** | < 576px | Nenhum (auto) | `.col-` |
| **sm** | ≥ 576px | 540px | `.col-sm-` |
| **md** | ≥ 768px | 720px | `.col-md-` |
| **lg** | ≥ 992px | 960px | `.col-lg-` |
| **xl** | ≥ 1200px | 1140px | `.col-xl-` |
| **xxl** | ≥ 1400px | 1320px | `.col-xxl-` |

Regras de leitura:
- `col-{bp}-{n}` ocupa **n de 12** colunas **a partir** daquele breakpoint (≥) até uma classe de breakpoint maior sobrescrever.
- **Abaixo** do breakpoint, a coluna ocupa a largura toda (empilha). É o **mobile first** aplicado.

### Combinação de classes

Classes diferentes dão comportamentos diferentes por dispositivo:

```html
<div class="container-fluid">
    <div class="row">
        <div class="col-sm-6 col-md-3"></div>
        <div class="col-sm-6 col-md-3"></div>
        <div class="col-sm-6 col-md-3"></div>
        <div class="col-sm-6 col-md-3"></div>
    </div>
</div>
```

| Largura | Classe que vale | Resultado |
|---|---|---|
| < 576px | nenhuma | 1 coluna por linha (empilhado) |
| ≥ 576px (sm) | `col-sm-6` (6/12) | **2 colunas** |
| ≥ 768px (md) | `col-md-3` (3/12) | **4 colunas** |

⚠️ O slide diz "2 colunas acima de 768px e 4 acima de 992px". Pela própria tabela de breakpoints, `sm` começa em 576px e `md` em 768px; os valores do slide seriam os de `col-md-6 col-lg-3`.

## 4. Exercício proposto

Montar com o grid o layout da página "Shop Homepage" (Start Bootstrap):

- **Navbar** escura: marca "Start Bootstrap" à esquerda; links Home, About, Services, Contact à direita (no celular, viram menu ☰).
- **Coluna lateral** estreita: título "Shop Name" + lista de categorias (Category 1, 2, 3).
- **Coluna principal** larga: carrossel (900 × 350) e, abaixo, cards de produto (imagem 700 × 400, título, preço, descrição; avaliação em estrelas), **3 por linha** no desktop.
- No **celular**, tudo empilha em **uma coluna**: Shop Name → categorias → carrossel → cards.
