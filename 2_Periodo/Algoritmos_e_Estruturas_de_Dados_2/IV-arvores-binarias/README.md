# Unidade IV — Árvores Binárias

> Árvore binária de pesquisa (ABP): definição, inserção, pesquisa, caminhamentos, remoção e estruturas híbridas. A mesma árvore aparece em Java, C e C++.
> Os 6 slides de 2026 estão em PDF em [slides/](slides/). O texto dos slides **antigos** está no capítulo `u05` do `AEDS2-MATERIAL.md` (seções em [Texto dos slides](#texto-dos-slides)).

Pré-requisito: ponteiros ([trilha do Nivelamento](../0-nivelamento/README.md#trilha-de-ponteiros)) e a [matriz encadeada da Unidade II](../II-estruturas-lineares/estudos/MatrizEncadeada.java), sobretudo para o tópico 3 (C/C++). Comece pelos [estudos/](estudos/README.md) desta unidade.

## Ordem de estudo

| # | Tópico (Plano) | Slide | Código do professor | Estudos | Pratique |
|---|---|---|---|---|---|
| 1 | Definição, Propriedades e Representação | [PDF](<slides/Tópico 1 - Definição, Propriedades e Representação.pdf>) | [No.java](professor/arvoreBinaria/java/No.java) e o início de [ArvoreBinaria.java](professor/arvoreBinaria/java/ArvoreBinaria.java) | [ArvoreBinaria.java](estudos/ArvoreBinaria.java) (`No`) | — |
| 2 | Inserção em Java | [PDF](<slides/Tópico 2 - Inserção em Java.pdf>) | `inserir` (devolve o nó) e `inserirPai` em [ArvoreBinaria.java](professor/arvoreBinaria/java/ArvoreBinaria.java); [Principal.java](professor/arvoreBinaria/java/Principal.java) | [ArvoreBinaria.java](estudos/ArvoreBinaria.java) (`inserir`) | [TP4](../VII-atividades/tps/tp4/enunciado.pdf) Q5 |
| 3 | Inserção em C/C++ | [PDF](<slides/Tópico 3 - Inserção em C e C++.pdf>) | [c/](professor/arvoreBinaria/c/) (`No**`) e [cc/](professor/arvoreBinaria/cc/) (`No* &`) ⚠️ | [arvore.c](estudos/arvore.c) · [arvore.cc](estudos/arvore.cc) | [TP4](../VII-atividades/tps/tp4/enunciado.pdf) Q6 |
| 4 | Pesquisa e Caminhamento | [PDF](<slides/Tópico 4 - Pesquisa e Caminhamento.pdf>) | `pesquisar`, `caminharCentral/Pre/Pos`, `getAltura`, `soma`, `quantidadePares`, `hasDiv11`, `igual`; [Principal2.java](professor/arvoreBinaria/java/Principal2.java), [TreeSort.java](professor/arvoreBinaria/java/TreeSort.java) | [ArvoreBinaria.java](estudos/ArvoreBinaria.java) (`pesquisar`, caminhamentos, `getAltura`) | [TP4](../VII-atividades/tps/tp4/enunciado.pdf) Q5 e Q6 |
| 5 | Remoção | [PDF](<slides/Tópico 5 - Remoção.pdf>) | `remover` + `maiorEsq`, `getMaior`, `getMenor`, `remover2` ⚠️; [Principal3.java](professor/arvoreBinaria/java/Principal3.java) | [ArvoreBinaria.java](estudos/ArvoreBinaria.java) (`remover`, `maiorEsq`) | — |
| 6 | Estruturas Híbridas | [PDF](<slides/Tópico 6 - Estruturas Híbridas.pdf>) | [hibridas/](professor/hibridas/): esqueletos de exercício ⚠️ | — | — |
| 7 | Matriz de Árvores em C | — | — | — | — |

> ⚠️ Labs, TPs, oficinas e provas são avaliativos: aqui só há link, sem solução nem dica. Regra de IA e declaração de uso: [README raiz](../README.md#-uso-de-ia-regra-da-disciplina).

Não existe lab de árvore binária em `../VII-atividades/labs/`. Os labs de árvore (AVL, Bicolor, Trie) são das Unidades V e VI.

## O que tem em cada pasta

- **[slides/](slides/)**: os 6 PDFs (Tópicos 1 a 6). O tópico 7 do Plano não tem slide.

Receitas de compilação: [Java](../README.md#-como-rodar), [C e C++](../README.md#-como-rodar), [gdb](../README.md#-como-rodar). Nada aqui usa `MyIO`.

- **[estudos/](estudos/README.md)** tem a mesma ABP simplificada em Java (`ArvoreBinaria.java`, com inserir, pesquisar, caminhamentos, altura e remover), em C (`arvore.c`, `No**`) e em C++ (`arvore.cc`, `No* &`). Os três compilam sem avisos e imprimem `1 2 3 4 5 6 7 8` (conferido em 23/10/2026). A teoria resumida (casos da remoção, custo, Java × C × C++) está no [README de lá](estudos/README.md).

- **[professor/arvoreBinaria/java/](professor/arvoreBinaria/java/)** tem a ABP de `int` completa e 4 programas com `main`:
  ```bash
  cd professor/arvoreBinaria/java && javac *.java && java Principal   # ou Principal2, Principal3, TreeSort
  ```
  | Programa | O que faz (saída conferida com IA em 28/09/2026) |
  |---|---|
  | `Principal` | insere 1..29 **em ordem** e compara a altura com log2(n). A altura chega a 28: a árvore vira uma lista. |
  | `Principal2` | 100.000 inserções aleatórias (seed 0). Imprime n, 1,39·lg(n) e a altura. No fim: 23,1 contra h = 39. |
  | `Principal3` | insere e remove nas duas árvores e testa `igual`. Leva uns 20 s e **não imprime nada** se tudo estiver certo. |
  | `TreeSort` | ordena 100 números aleatórios inserindo numa ABP e lendo em ordem central. |
- **[professor/arvoreBinaria/c/](professor/arvoreBinaria/c/)** é a mesma ABP em C: raiz global, `No**`, `malloc`/`free`.
  ```bash
  cd professor/arvoreBinaria/c && make && ./exec; make clean
  ```
  Insere 3, 5, 1, 8, 2, 4, 7, 6 e mostra os 3 caminhamentos depois de remover o 2, o 1 e o 3. O `main` retorna 1 (não é erro), por isso o `;` antes do `make clean`, que apaga o `exec`.
- **[professor/arvoreBinaria/cc/](professor/arvoreBinaria/cc/)** é a mesma ABP em C++ (classe, `new`, `No* &i`). O `make && ./exec` **falha hoje** (ver ⚠️).
- **[professor/hibridas/](professor/hibridas/)** tem 3 esqueletos, sem `main`, dos exercícios da `unidade05g`:
  - [arvoreBinariaDeLista/](professor/hibridas/arvoreBinariaDeLista/): Agenda, uma ABP de letras em que cada nó tem uma lista de `Contato` (Ex. 1).
  - [arvoreArvore/](professor/hibridas/arvoreArvore/): ABP de `char` em que cada nó aponta para outra ABP de `String` (Ex. 2 a 4).
  - [matrizDeLista/](professor/hibridas/matrizDeLista/): matriz encadeada (`CelulaMat` com `sup/inf/esq/dir`) com uma lista em cada célula (Ex. 5).

### Java × C × C++: o mesmo `inserir`, três jeitos de alterar o ponteiro do pai

| | Assinatura | Como o nó novo entra na árvore |
|---|---|---|
| Java | `No inserir(int x, No i)` | devolve o nó, e quem chamou grava: `i.esq = inserir(x, i.esq);` |
| C | `void inserirRec(int x, No** i)` | recebe o **endereço** do ponteiro: `inserirRec(x, &raiz);` e lá dentro `*i = novoNo(x);` |
| C++ | `void inserir(int x, No* &i)` | recebe o ponteiro **por referência**: `i = new No(x);` |

Por que três jeitos? Em Java e em C o parâmetro é uma **cópia**. Mudar `i` dentro da função não muda o `esq`/`dir` de quem chamou. O Java contorna isso devolvendo o nó, o C passa o endereço (`No**`) e o C++ usa referência (`&`). O bug do `remover2` (abaixo) é justamente esquecer isso.

**Ligação com a matriz encadeada:** a matriz usa `Celula*` e `->`; a árvore em C dá o passo seguinte, que é o `No**` (ponteiro para ponteiro). E o `hibridas/matrizDeLista` é a própria matriz encadeada com uma lista em cada célula.

## ⚠️ Não compila / cuidado

Conferido com IA em 28/09/2026, compilando numa pasta temporária (`javac -d`, `make` numa cópia).

- **`cc/arvorebinaria.cc` não compila.** As linhas 9–11 definem `ArvoreBinaria::soma`, que não está declarado em `arvorebinaria.h`, e o `make` para com erro. Numa cópia temporária, tirar essas 3 linhas fez compilar, e a saída ficou igual à do C.
- **Bug no `remover2` do `java/ArvoreBinaria.java`** (linhas 346 e 348). `pai = i.esq;` e `pai = i.dir;` só trocam a variável local. Por isso, remover com `remover2` um nó com 0 ou 1 filho que não seja a raiz **não remove nada**. Conferido com IA em 28/09/2026: depois de `remover2(2)` e de `remover2(8)`, `pesquisar` continua devolvendo `true`. O `remover` normal funciona. A cópia em [avl-por-heranca/ArvoreBinaria.java](../V-arvores-balanceadas/professor/avl-por-heranca/ArvoreBinaria.java) (material do professor na Unidade V: a AVL feita por herança da ABP) tem o mesmo bug (linhas 347 e 349).
- **Os 3 esqueletos de `hibridas/` não compilam** (esqueletos de exercício; completar, inclusive fazer compilar, é o exercício).
- **C:** o `make` (Apple clang) dá 13 avisos, todos `-Wstrict-prototypes` (funções declaradas com `()` em vez de `(void)`), mas compila e roda.

## Texto dos slides

Capítulo **`u05 Árvores binárias`** do `AEDS2-MATERIAL.md`, com os slides **antigos** (os de 2026 estão em [slides/](slides/)). Os tópicos do Plano estão no [Plano de Ensino.pdf](<../IX-extras/Plano de Ensino.pdf>).

| Seção | O que tem | Tópico |
|---|---|---|
| `unidade05a_árvoreBinaria_introdução` | árvore, binária, ABP, completa, balanceada, nível/altura, classe Nó | 1 |
| `unidade05b_árvoreBinaria_inserção` | inserção com retorno de referência e com passagem de pai, complexidade | 2 |
| `unidade05c_árvoreBinaria_pesquisa e caminhamento` | pesquisa, caminhamentos, Ex. Resolvidos 1–8 (altura, soma, pares, igual, div. por 11, TreeSort, `toAB`) | 4 |
| `unidade05d_árvoreBinaria_remoção` | os 3 casos, `maiorEsq`, `getMaior`/`getMenor`, `remover2`, `remover3` | 5 |
| `unidade05e_árvoreBinaria_em_C` | ponteiros (`*`, `&`, `**`), exercícios gráficos, makefile, 2 opções de inserir em C | 3 |
| `unidade05f_árvoreBinaria_em_C++` | passagem por valor, ponteiro e referência (C++ e C#), classe Nó em C++ | 3 |
| `unidade05g_árvoreBinaria_Estruturas Híbridas` | enunciados dos Ex. 1–5 (agenda, árvore de árvores, matriz de listas) | 6 |

## O que ainda falta

- **Matriz de Árvores em C** (tópico 7 do Plano): não tem slide nem código.
- **Código de slide sem arquivo (Etapa 4):**
  - `unidade05e`: Ex. Resolvido (2) ponteiro de ponteiro, (5) vetor de ponteiros em C++, (6) passagem por valor com ponteiro, e as "Primeira/Segunda Opção para o Inserir em C/Java" (inserir em C devolvendo `No*` e inserir com pai em C).
  - `unidade05f`: Exemplos (1) e (2) de passagem por referência em C++ e a classe Nó nas 3 formas (só a forma `.h` + `.cc` existe).
  - `unidade05c`: Ex. Resolvido (8), `toAB(Celula, CelulaDupla)`.
  - `unidade05d`: Ex. Resolvido (3), o `remover2` **correto** (o do repositório tem o bug acima).
- **Correção do `cc/arvorebinaria.cc`** (o `soma` sobrando): pendente **(Etapa 4)**.
- **Exercícios sem resposta, de propósito (não entram na Etapa 4):** `remover3` (`unidade05d` Ex. 1) e os 5 da `unidade05g`, que são os esqueletos de `hibridas/`.
