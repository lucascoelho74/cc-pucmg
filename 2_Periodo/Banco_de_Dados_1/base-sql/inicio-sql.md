# DDL no MySQL — Guia de estudo

> Cenário de exemplo: **EDITORA 1:N LIVRO** (uma editora publica vários livros; cada livro tem uma editora).

---

## 1. Modelo conceitual → físico

```
EDITORA (1) ──── publica ──── (N) LIVRO
```

- Em relação **1:N**, a FK fica no lado **N** → `livro.ideditora` referencia `editora.ideditora`.

- EDITORA (**ideditora**, nome)
- LIVRO (**idlivro**, ideditora\*, titulo, ano_pub)

**negrito** = PK · `*` = FK

---

## 2. Script completo

```sql
-- 1) Criar o schema e torná-lo ativo
CREATE DATABASE biblioteca;
USE biblioteca;

-- 2) Tabela do lado 1
CREATE TABLE editora (
  ideditora INT NOT NULL AUTO_INCREMENT,
  nome      VARCHAR(30) NOT NULL,
  PRIMARY KEY (ideditora)
);

-- 3) Tabela do lado N (recebe a FK)
CREATE TABLE livro (
  idlivro   INT NOT NULL AUTO_INCREMENT,
  ideditora INT NOT NULL,                -- mesmo tipo da PK referenciada
  titulo    VARCHAR(40),
  ano_pub   INT,
  PRIMARY KEY (idlivro),
  FOREIGN KEY (ideditora) REFERENCES editora (ideditora)
    ON DELETE CASCADE ON UPDATE CASCADE
);

-- 4) Alterações de estrutura
ALTER TABLE editora RENAME COLUMN nome TO nomeEditora;  -- renomear coluna
ALTER TABLE livro ADD COLUMN edicao YEAR;               -- incluir coluna
ALTER TABLE livro DROP COLUMN ano_pub;                  -- excluir coluna

-- 5) Conferir
DESCRIBE livro;

-- 6) Apagar estrutura (só o comando — NÃO executar)
-- DROP TABLE livro;
-- DROP DATABASE biblioteca;
```

> **Ordem importa:** crie `editora` antes de `livro`, senão a FK aponta para uma tabela que não existe.

---

## 3. Cola rápida de comandos

| Objetivo                     | Comando                               |
| ---------------------------- | ------------------------------------- |
| Criar schema                 | `CREATE DATABASE nome;`               |
| Criar sem erro se já existir | `CREATE DATABASE IF NOT EXISTS nome;` |
| Ativar schema                | `USE nome;`                           |
| Criar tabela                 | `CREATE TABLE t ( ... );`             |
| Renomear coluna              | `ALTER TABLE t RENAME COLUMN a TO b;` |
| Incluir coluna               | `ALTER TABLE t ADD COLUMN c TIPO;`    |
| Excluir coluna               | `ALTER TABLE t DROP COLUMN c;`        |
| Ver estrutura                | `DESCRIBE t;`                         |
| Ver DDL gerada               | `SHOW CREATE TABLE t;`                |
| Apagar tabela                | `DROP TABLE t;`                       |
| Apagar schema inteiro        | `DROP DATABASE nome;`                 |

---

## 4. Resultado esperado do `DESCRIBE livro`

| Field     | Type        | Null | Key | Default | Extra          |
| --------- | ----------- | ---- | --- | ------- | -------------- |
| idlivro   | int         | NO   | PRI | NULL    | auto_increment |
| ideditora | int         | NO   | MUL | NULL    |                |
| titulo    | varchar(40) | YES  |     | NULL    |                |
| edicao    | year        | YES  |     | NULL    |                |

- `PRI` → chave primária
- `MUL` → índice não único (criado automaticamente pela FK)
- `ano_pub` sumiu (DROP) e `edicao` apareceu no fim (ADD)

---

## 5. O que o MySQL faz por baixo

- **DDL não passa pelo otimizador.** Grava metadados no dicionário de dados.
- **PK** → índice clusterizado (B+tree) no InnoDB: a tabela fica fisicamente ordenada pela PK.
- **FK** → o MySQL cria sozinho um índice na coluna (`MUL`), para checar/propagar CASCADE sem varrer a tabela.
- **RENAME / ADD / DROP COLUMN** → `ALGORITHM=INSTANT` no MySQL 8: só metadados, sem reescrever linhas.

---

## 6. Ponte com C/Java

| SQL                 | Equivalente                                                               |
| ------------------- | ------------------------------------------------------------------------- |
| `CREATE DATABASE`   | `package` em Java (namespace das tabelas)                                 |
| `CREATE TABLE`      | declarar uma `struct` / `class`                                           |
| FK                  | ponteiro que o SGBD nunca deixa ficar pendurado                           |
| `ON DELETE CASCADE` | dar `free` no pai e os filhos irem junto                                  |
| `AUTO_INCREMENT`    | contador `static`                                                         |
| `INT(3)`            | **não** é `char[3]`: só largura de exibição (obsoleto, gera warning 1681) |

---

## 7. Erros comuns

| Erro                                          | Causa                                                    |
| --------------------------------------------- | -------------------------------------------------------- |
| `ERROR 1007: database exists`                 | rodou `CREATE DATABASE` duas vezes → use `IF NOT EXISTS` |
| FK incompatível                               | tipo da FK ≠ tipo da PK (ex.: `INT` vs `BIGINT`)         |
| `ERROR 1830: cannot be NOT NULL ... SET NULL` | `ON DELETE SET NULL` em coluna `NOT NULL` (ou que é PK)  |
| Tabela no schema errado                       | esqueceu o `USE`                                         |

---

## 8. Perguntas de fixação (sem resposta)

1. Num relacionamento 1:N, por que a FK vai no lado N e não no lado 1?
2. O que acontece com os livros se você apagar uma editora com `ON DELETE CASCADE`? E com `ON DELETE RESTRICT`?
3. Por que `ON DELETE SET NULL` é impossível numa coluna que faz parte da PK?
4. Se `ideditora` em `livro` fosse `BIGINT`, o que aconteceria no `CREATE TABLE`?
5. Por que `DROP TABLE editora` falharia enquanto `livro` existir com a FK?

---

## 9. Se for usar PostgreSQL (Lista 8)

O script deste guia é de **MySQL**. A Lista 8 usa **PostgreSQL**, e estas partes mudam:

| O quê                    | MySQL                       | PostgreSQL                                         |
| ------------------------ | --------------------------- | -------------------------------------------------- |
| Entrar no banco          | `USE biblioteca;`           | `\c biblioteca` (no `psql`)                       |
| Escolher o schema        | não tem: schema = banco     | `SET search_path TO liga_pokemon;`                 |
| Número automático        | `INT AUTO_INCREMENT`        | `INTEGER GENERATED BY DEFAULT AS IDENTITY`         |
| Ver a estrutura          | `DESCRIBE livro;`           | `\d livro` (no `psql`)                            |
| Ano                      | `YEAR`                      | não existe: use `INTEGER`                          |
| Nome com espaço ou aspas | `` `nome` ``                | `"nome"`                                           |
| Índice na FK             | criado sozinho              | **não** é criado: use `CREATE INDEX`               |

Para montar o banco da Lista 8, rode os dois scripts nesta ordem:

```bash
createdb liga
psql -d liga -f "01_criacao_liga_pokemon.sql"
psql -d liga -f "02_carga_liga_pokemon.sql"
```
