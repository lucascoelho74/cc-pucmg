# Fundamentos da Web

> Fontes: DIW 110 (Introdução à Web), 130 (Arquitetura da Web), 131 (URI, URL e URN), 150 (Dinâmica da Web) e o slide "HTML – A base de tudo" do 120.

## 1. Conceito

- *Web* = "teia". A **World Wide Web** é um sistema de informação interligado por **hipertextos** (texto, imagem, vídeo, som etc.), acessado por software chamado **navegador (browser)**.
- A Web é a "teia mundial de informações". Ela roda **sobre** a Internet (a rede); não são a mesma coisa.

## 2. Evolução da Web

| Versão | Tecnologias | Características |
|---|---|---|
| **1.0** | HTML | READ (só leitura) |
| **2.0** | XML, PHP, RSS, ASP, JSON | SEARCH, TAG, COLLABORATE, READ–WRITE |
| **3.0** | RDF, XHTML, RDFS, OWL | PERSONALIZATION, KNOWLEDGE, READ–WRITE–UNDERSTAND (Web Semântica) |

### Web 2.0 segundo Tim O'Reilly (2005)

Princípios:
- Web como **plataforma** para negócios e aplicações
- Aproveitamento da **inteligência coletiva** (links entre aplicações, blogs, wikis, tags, compartilhamento)
- **Dados** como o próximo *"Intel Inside"*
- Fim do ciclo de liberação de software → **"beta eterno"**
- **Modelos leves de programação**: RSS, REST, JSON
- Software além de um único dispositivo
- **Experiência rica** para o usuário (tecnologias que suportam o AJAX)

Exemplos 1.0 → 2.0:

| Web 1.0 | Web 2.0 |
|---|---|
| DoubleClick | Google AdSense |
| Ofoto | Flickr |
| Akamai | BitTorrent |
| mp3.com | Napster |
| Britannica Online | Wikipedia |
| personal websites | blogging |
| evite | upcoming.org e EVDB |
| domain name speculation | search engine optimization |
| page views | cost per click |
| screen scraping | web services |
| publishing | participation |
| content management systems | wikis |
| directories (taxonomy) | tagging ("folksonomy") |
| stickiness | syndication |

## 3. W3C – World Wide Web Consortium

Comunidade internacional que **mantém e evolui os padrões da Web**:

| Área | Padrões |
|---|---|
| Design e Aplicações Web | HTML, CSS, SVG, Ajax, Acessibilidade |
| Arquitetura da Web | Protocolo HTTP, URI |
| Web Semântica (Linked Data) | RDF, OWL, SPARQL |
| Tecnologia XML | XML, XML Schema, XSLT |

## 4. Arquitetura da Web (modelo cliente-servidor)

```
[Ambiente Cliente]  --- requisição (URI) --->  [Ambiente Servidor]
 navegador/celular  <-------- resposta -------  servidor(es) web
        \_________ Protocolo HTTP, via Internet _________/
```

| Componente | O que é |
|---|---|
| **Cliente Web** | Programa, quase sempre um navegador, chamado **agente de usuário (*user-agent*)**. Envia requisições HTTP(S) ao Servidor Web pela rede. Ex.: Chrome, Firefox, Safari, Internet Explorer |
| **Servidor Web** | Programa que recebe requisições HTTP(S), **interpreta a URL** e responde ao cliente com o recurso pedido (HTML, CSS, JavaScript, imagens, vídeos). Ex.: Apache, NGINX, Microsoft IIS |
| **Internet** | Rede mundial baseada em **TCP/IP**. Cada computador conectado é um **host** e tem um **endereço IP** no padrão `A.B.C.D` (ex.: `200.20.15.22`). Nomes como `www.pucminas.br` são traduzidos para IP antes da comunicação (serviço DNS) |
| **URL** | Um tipo de URI: o texto da barra de endereço que indica qual recurso o usuário quer |
| **Protocolo HTTP** | Regras de comunicação entre cliente e servidor. **Requisição**: pacote enviado pelo cliente que identifica o recurso. **Resposta**: pacotes enviados pelo servidor com o recurso |

- Métodos de requisição citados: `GET`, `POST`, `HEAD`, …
- 🔗 Analogia: requisição/resposta HTTP funciona como uma chamada de função remota: o cliente passa "argumentos" (URL, método, dados) e recebe um "retorno" (o recurso).

### Lado servidor × lado cliente ("HTML – a base de tudo")

- **Servidor**: entrega **arquivos estáticos** ou gera conteúdo com linguagens de servidor: PHP, Java, Python, Ruby, ASP.NET.
- **Navegador**: recebe o **HTML**, que é a base e referencia os demais recursos: CSS, imagens, JavaScript e **RIA** (*Rich Internet Applications*: Applet Java, Adobe Flash, Adobe Air, Adobe Flex, Silverlight).
- ⚠️ As tecnologias RIA listadas estão descontinuadas (Flash encerrado em 2020, Applets removidos dos navegadores). Hoje esse papel é do próprio HTML5 + CSS + JS.

## 5. URI, URL e URN

**URI ⊇ URL e URN** (os dois conjuntos podem se sobrepor).

| Sigla | Nome | Função |
|---|---|---|
| **URI** | Uniform Resource Identifier | Padrão de endereçamento de recursos na rede; **engloba URL e URN** |
| **URL** | Uniform Resource Locator | Identifica o recurso **e sua localização** (normalmente na Internet) |
| **URN** | Uniform Resource Name | Identifica o recurso **pelo nome** (NSS) dentro de um *namespace* (NID), sem dizer onde está |

### Estrutura da URL

```
esquema://user:pass@host:porta/caminho?query#fragmento

abc://user:pass@example.com:123/path/data?key=value&key2=value2#fragid1
```

- **autoridade** = `user:pass@example.com:123` (user info + hostname + porta)
- **parte hierárquica** = autoridade + caminho (`/path/data`)

| Parte | Significado |
|---|---|
| **Esquema** | Forma de interação cliente↔servidor: `http`, `https`, `ftp`, … |
| **User:pass** | Informações de usuário |
| **Host** | Nome ou IP onde está a aplicação servidor |
| **Porta** | Porta TCP/IP do servidor. A padrão do HTTP (**80**) pode ser omitida |
| **Caminho** | Local exato do recurso |
| **Query** | Dados não hierárquicos da consulta, em pares `nome=valor` separados por `&` (🔗 como um `Map<String, String>`) |
| **Fragmento** | Identifica uma seção dentro do recurso |

Exemplo (pesquisa no Google):

| Parte | Valor |
|---|---|
| Esquema | `https` |
| Separador | `://` |
| Domínio | `www.google.com` |
| Caminho | `/search` |
| Separador | `?` |
| Query | `q=pucminas` & `newwindow=1` & `sxsrf=…` & `source=hp` & `ei=…` |

Outros exemplos de URL:
- `http://localhost:80/admin/index.php?z1=w1&z2=w2`
- `ftp://user:pass@server.net:21/documentos/arquivo.zip`
- `news://pl.com.os.linux`
- `telnet://192.168.1.1`

### Estrutura da URN

```
esquema:namespace_identifier:namespace_specific_string
urn:example:mammal:monotreme:echidna
urn:isbn:978-1-491-91866-1
```

- **NID** (*Namespace Identifier*): o namespace (ex.: `isbn`, `example`)
- **NSS** (*Namespace Specific String*): o nome do recurso dentro do namespace

Comparação lado a lado (slide 131):

```
ftp://example.com:8042/over/there?name=ferret#nose   → URL: scheme, authority, path, query, fragment
urn:example:animal:ferret:nose                       → URN: scheme + path (sem autoridade)
```

## 6. Dinâmica de carga de uma página

Página de exemplo:

```html
<!DOCTYPE html>
<html lang="en">
<head>
    <meta charset="UTF-8">
    <title>Página Exemplo</title>
    <link rel="stylesheet" href="style.css">
    <script src="app.js"></script>
</head>
<body>
    <img src="logo.jpg" alt="Logotipo">
    <p>Hello World</p>
</body>
</html>
```

Passo a passo:
1. Usuário informa a URL no navegador (`http://servidor/index.html`)
2. Navegador solicita `index.html` ao servidor (`GET /index.html`)
3. Servidor envia `index.html`; o navegador o interpreta
4. Navegador acha o link para `style.css` e o solicita (`GET /style.css`)
5. Servidor envia `style.css`
6. Navegador acha `app.js` e o solicita (`GET /app.js`)
7. Servidor envia `app.js`
8. Navegador acha `logo.jpg` e o solicita (`GET /logo.jpg`)
9. Servidor envia `logo.jpg`
10. Navegador apresenta a página ao usuário

**Ponto-chave:** cada recurso referenciado no HTML gera **uma requisição HTTP separada**. (Na prática o navegador faz várias em paralelo; o slide mostra em sequência para fins didáticos.)

### Processamento HTML + CSS no navegador (MDN)

```
Load HTML → Parse HTML → Create DOM tree → Display
                │               ↑
                ↓               │ attach style to DOM nodes
            Load CSS  →  Parse CSS
```

- Ao fazer o *parse* do HTML, o navegador monta a **árvore DOM**; ao encontrar o CSS, carrega, interpreta e **associa os estilos aos nós do DOM**; então exibe.
- 🔗 O DOM é uma árvore n-ária (como as de AEDs II): cada elemento é um nó e os elementos aninhados são seus filhos.
