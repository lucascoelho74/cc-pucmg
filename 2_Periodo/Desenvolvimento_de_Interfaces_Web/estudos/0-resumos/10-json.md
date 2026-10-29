# JSON

> Fonte: Nota de aula 4.4 (Linguagem JavaScript — JSON).
> Página ao vivo: `json.html`. Objetos em JavaScript: `08-javascript.md`.

## 1. Por que estruturar dados

Uma página de notícias (o slide usa o Google News e a Folha) é, por trás, uma lista de itens com os mesmos campos: título, resumo, data, autor, fonte, texto. O **JSON** (*JavaScript Object Notation*) é um formato de **texto** para guardar e trocar esses dados estruturados:

```json
{
  "noticias": [
    {
      "titulo": "Órgão do Ministério Público demite procurador da Lava Jato por outdoor em Curitiba",
      "resumo": "Procuradores fazem investida na reta final contra PEC do CNMP",
      "data": "18.out.2021 às 20h20",
      "autor": "Italo Nogueira",
      "fonte": "FOLHAJUS",
      "texto": "O CNMP (Conselho Nacional do Ministério Público) decidiu..."
    }
  ]
}
```

### Tipos de dados (como o slide divide)

- **Numéricos**: inteiro, real (`"id": 45`, `"curtidas": 258`)
- **Textuais**: caracteres, strings (`"autor": "Italo Nogueira"`)
- **Booleanos**: `true` e `false` (`"publicado": true`)
- **Compostos**: datas, arrays, objetos…

⚠️ **JSON não tem tipo data.** Data vai como **string**, de preferência em ISO 8601 (`"2021-10-18T20:20:00-03:00"`), que qualquer linguagem consegue ler, ordenar e comparar. O `"18.out.2021 às 20h20"` do slide é só texto para humanos.

## 2. Estrutura do formato (json.org)

Um **valor** JSON é exatamente um destes:

| Valor | Forma |
|---|---|
| **object** | `{ "chave": valor, "chave": valor }`: chaves sempre **strings entre aspas duplas** |
| **array** | `[ valor, valor ]` |
| **string** | `"texto"` entre **aspas duplas** |
| **number** | `12`, `-3.5`, `1e10` |
| `true` / `false` | booleanos |
| `null` | vazio |

- Espaços em branco (*whitespace*) entre os elementos são livres.
- Na string, qualquer caractere menos `"`, `\` e caracteres de controle. Escapes: `\"` `\\` `\/` `\b` `\f` `\n` `\r` `\t` `\uXXXX` (4 dígitos hexadecimais).

⚠️ Regras que pegam quem vem do JavaScript, e que o JSON **não aceita**:
- aspas simples (`'nome'`);
- chave sem aspas (`{ nome: "x" }`);
- **vírgula depois do último item** (`[1, 2,]`, `{ "a": 1, }`);
- comentários;
- `undefined`, funções, `NaN` e `Infinity`.

## 3. JSON no JavaScript (não está nos slides, mas é como se usa)

```js
const noticia = JSON.parse('{"titulo": "Notícia", "curtidas": 258}');   // texto → objeto
noticia.curtidas + 1;                                                    // 259

JSON.stringify(noticia);            // objeto → texto: '{"titulo":"Notícia","curtidas":258}'
JSON.stringify(noticia, null, 2);   // com indentação de 2 espaços

JSON.stringify({ quando: new Date(), funcao() {}, nada: undefined });
// a data vira string (ISO, em UTC); a função e o undefined somem

JSON.parse("{'nome': 'João'}");     // SyntaxError: aspas simples não são JSON
```

🔗 `JSON.parse` é um *parser*: lê texto e monta a estrutura em memória, como um `scanf` muito mais esperto. `stringify` é o caminho inverso (serialização).

## 4. JSON × tabelas

Uma **lista de objetos com as mesmas chaves** é uma tabela: cada objeto é uma linha, cada chave uma coluna.

```json
{
  "contatos": [
    { "id": 1, "nome": "Leanne Graham", "cidade": "Belo Horizonte", "categoria": "amigos",
      "email": "Sincere@april.biz", "telefone": "1-770-736-8031", "website": "hildegard.org" },
    { "id": 2, "nome": "Ervin Howell", "cidade": "Betim", "categoria": "familia",
      "email": "Shanna@melissa.tv", "telefone": "010-692-6593", "website": "anastasia.net" }
  ]
}
```

| id | nome | cidade | categoria | email | telefone | website |
|---|---|---|---|---|---|---|
| 1 | Leanne Graham | Belo Horizonte | amigos | Sincere@april.biz | 1-770-736-8031 | hildegard.org |
| 2 | Ervin Howell | Betim | familia | Shanna@melissa.tv | 010-692-6593 | anastasia.net |

⚠️ No slide, a chave `“contatos"` abre com aspas curvas (“), o que torna o JSON inválido. Acontece ao copiar do PowerPoint.

Quando há **objeto ou array dentro do objeto**, ele não cabe numa célula. No exemplo da IBM (`JSON_TABLE`), uma pessoa com dois telefones vira **duas linhas**, repetindo os dados dela:

```json
{
  "id": 901,
  "name": { "first": "John", "middle": "K", "last": "Doe" },
  "phones": [
    { "type": "home", "number": "555-3762" },
    { "type": "work", "number": "555-7242" }
  ],
  "lazy": false,
  "married": null
}
```

| ID | FIRSTNAME | LASTNAME | PHONE_TYPE | PHONE_NUMBER |
|---|---|---|---|---|
| 901 | John | Doe | home | 555-3762 |
| 901 | John | Doe | work | 555-7242 |

🔗 É a mesma ideia de normalizar um relacionamento 1:N num banco: os telefones poderiam virar uma tabela separada ligada pelo `id`.

## 5. JSON Schema

**JSON Schema** (json-schema.org) é um vocabulário para **descrever, referenciar e validar** documentos JSON.

- **Benefícios**: descreve formatos de dados, documenta de forma legível para humanos, permite validação.
- **Aplicações**: automação de testes; garantir a qualidade de dados enviados por clientes.

Um JSON sozinho deixa dúvidas:

```json
{
  "productId": 1,
  "productName": "A green door",
  "price": 12.50,
  "tags": [ "home", "green" ]
}
```

Esses dados se referem a quê? O que é `productId`? O preço pode ser zero? Todas as tags são string? `productName` é obrigatório? O esquema responde:

```json
{
  "$schema": "https://json-schema.org/draft/2020-12/schema",
  "$id": "https://example.com/product.schema.json",
  "title": "Produto",
  "description": "Um produto do catálogo",
  "type": "object",
  "properties": {
    "productId":   { "description": "Identificador único", "type": "integer" },
    "productName": { "description": "Nome do produto", "type": "string" },
    "price":       { "description": "Preço do produto", "type": "number", "exclusiveMinimum": 0 },
    "tags": {
      "description": "Rótulos para o produto",
      "type": "array",
      "items": { "type": "string" },
      "minItems": 1,
      "uniqueItems": true
    }
  },
  "required": [ "productId", "productName" ]
}
```

| Parte | Função |
|---|---|
| `$schema`, `$id`, `title`, `description`, `type` | Versão do esquema, URI do esquema, anotações e tipo do dado |
| `properties` | As propriedades do objeto e o tipo/regras de cada uma |
| `required` | As propriedades obrigatórias |

⚠️ No slide do "código completo" sobra uma **vírgula depois de `tags`**, o último item de `properties`: a linha de `tags` termina em `},` e logo depois vem o `}` que fecha `properties`. Isso é JSON inválido; o esquema acima já está corrigido.

Testado no validador Ajv (JSON Schema 2020-12):

| Dado | Resultado |
|---|---|
| O exemplo acima | ✅ válido |
| `"price": 0` | ❌ `exclusiveMinimum: 0` exige maior que zero |
| `"tags": ["home", "home"]` | ❌ `uniqueItems` |
| `"tags": []` | ❌ `minItems: 1` |
| sem `productName` | ❌ está em `required` |
| sem `price` | ✅ `price` não está em `required` |
| `"productId": 1.5` | ❌ `type: integer` |

### Palavras reservadas

| Palavra | Significado |
|---|---|
| `$schema` | O dialeto (versão) usado para descrever o esquema; uma URI com o endereço do dialeto |
| `$id` | A URI base deste esquema na Internet (sem fragmento) |
| `$ref` | Referencia um esquema definido em outro lugar |
| `$defs` | Lugar para subesquemas reutilizáveis dentro de um esquema maior |

O caractere `#` referencia a **raiz do próprio documento**, para apontar partes dele: `#/$defs/subesquema`.

**`$ref`** para outro esquema:

```json
{
  "$id": "https://example.com/schemas/address",
  "type": "object",
  "properties": {
    "street_address": { "type": "string" },
    "city": { "type": "string" },
    "state": { "type": "string" }
  },
  "required": ["street_address", "city", "state"]
}
```

```json
{
  "$id": "https://example.com/schemas/customer",
  "type": "object",
  "properties": {
    "first_name": { "type": "string" },
    "last_name": { "type": "string" },
    "shipping_address": { "$ref": "/schemas/address" },
    "billing_address": { "$ref": "/schemas/address" }
  },
  "required": ["first_name", "last_name"]
}
```

**`$defs`** para um subesquema local:

```json
{
  "$id": "https://example.com/schemas/customer",
  "type": "object",
  "properties": {
    "first_name": { "$ref": "#/$defs/name" },
    "last_name": { "$ref": "#/$defs/name" },
    "shipping_address": { "$ref": "/schemas/address" },
    "billing_address": { "$ref": "/schemas/address" }
  },
  "required": ["first_name", "last_name", "shipping_address", "billing_address"],
  "$defs": {
    "name": { "type": "string" }
  }
}
```

- `/schemas/address` é resolvido a partir do `$id` (`https://example.com`), então aponta para o primeiro esquema.

### Ferramentas

- **Validação**: JSON Schema Validator; JSON Schema Validator da Newtonsoft.
- **Geração de esquema** a partir de um JSON de exemplo: JSON to JSON Schema Converter; JSON Schema Tool; Free Online JSON to JSON Schema Converter.
