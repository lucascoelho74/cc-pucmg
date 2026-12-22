# Unidade 0 — Nivelamento (EAD)

> Revisão de C e Java para AEDs II: E/S, arquivos, OO, recursividade, exceções, ponteiros/referências, argumentos do `main` e o processo `pub.in`/`pub.out`.
> **Não tem PDF no repositório.** O texto dos slides antigos (unidade00a…00o) só está no `AEDS2-MATERIAL.md` da pasta da disciplina (ver [Texto dos slides](#texto-dos-slides)). O código do professor está em `professor/` e o seu em `estudos/`.

## Ordem de estudo

| # | Tópico (Plano de Ensino) | Slide (seção do texto) | Código do professor | Estudos | Pratique |
|---|---|---|---|---|---|
| 1 | Revisão de AEDs I | 00b, 00g | — | [EntradaSaida.java](estudos/EntradaSaida.java) | [beecrowd da Unidade 0](../VII-atividades/README.md#beecrowd) (linhas "0 · …") |
| 2 | Introdução ao Linux (vídeo) | 00o | — (cola em [como rodar › Terminal](../README.md#-como-rodar)) | — | — |
| 3 | Introdução às linguagens C, C++ e Java | 00g (Java), 00m (C) | [c/](professor/c/) raiz, [registro/](professor/c/registro/), [makefile/](professor/c/makefile/) · [java/entradaSaida/](professor/java/entradaSaida/) | [EntradaSaida.java](estudos/EntradaSaida.java) | [lab02](../VII-atividades/labs/lab02/lab02.pdf) |
| 4 | Arquivos em C, C++ e Java | 00f (Java), 00m (C) | [c/arquivo/](professor/c/arquivo/) · [java/arquivo/](professor/java/arquivo/) | — | — |
| 5 | Introdução à Orientação por Objetos | 00l | [java/classeObjeto/](professor/java/classeObjeto/) | [Referencias.java](estudos/Referencias.java) | — |
| 6 | Recursividade | 00h | [c/recursividade/](professor/c/recursividade/) · [java/recursividade/](professor/java/recursividade/) | [Recursividade.java](estudos/Recursividade.java) | [lab01](../VII-atividades/labs/lab01/lab01.pdf) · [TP1](../VII-atividades/tps/tp1/enunciado.pdf) (questões recursivas) · [beecrowd 1029](<../VII-atividades/beecrowd/1029 Fibonacci, Quantas Chamadas/>) |
| 7 | Tratamento de exceção | 00k | [java/tratamentoExcecao/](professor/java/tratamentoExcecao/) | [Referencias.java](estudos/Referencias.java) (`throw`) | — |
| 8 | Ponteiros e referência | 00i (Java), 00m (C) | [c/ponteiro/](professor/c/ponteiro/) · [java/ponteiro/](professor/java/ponteiro/) → [trilha](#trilha-de-ponteiros) | [Referencias.java](estudos/Referencias.java) (`c2 = c1`) | — |
| 9 | Argumento do método main | sem seção própria | [c/argumentos_main.c](professor/c/argumentos_main.c) · [java/argumentoMain/](professor/java/argumentoMain/) | — | — |
| 10 | Encoding | 00j | — (cola em [como rodar › Encoding](../README.md#-como-rodar)) | — | [TP1](../VII-atividades/tps/tp1/enunciado.pdf) (regra 15: charset) |
| 11 | Redirecionamento de entrada e saída | 00d (MyIO), 00e, 00n | [java/entradaSaida/](professor/java/entradaSaida/) + `entrada.txt` | [EntradaSaida.java](estudos/EntradaSaida.java) (comandos no topo) | [lab01](../VII-atividades/labs/lab01/lab01.pdf) · [lab02](../VII-atividades/labs/lab02/lab02.pdf) |
| 12 | Processo AEDs II de Exercícios (vídeo) | 00o, 00c | — (cola em [como rodar › Testar](../README.md#-como-rodar)) | — | [lab01](../VII-atividades/labs/lab01/lab01.pdf) (`pub.in`/`pub.out` + `diff`) |

> ⚠️ Labs, TPs, oficinas e provas são avaliativos: aqui só há link, sem solução nem dica. Regra de IA e declaração de uso: [README raiz](../README.md#-uso-de-ia-regra-da-disciplina).

## O que tem em cada pasta

Compilações e saídas citadas nesta página: conferidas com IA em 28/09/2026 (Mac, JDK 25, Apple clang).

**[professor/c/](professor/c/)**: os 42 `.c` e o `.cc` passam no `gcc`/`g++ -fsyntax-only`. Para rodar: `gcc -Wall arquivo.c && ./a.out` (mais em [como rodar › C](../README.md#-como-rodar)).
- raiz: `meuprimeiroprograma.c`, `leituraescrita.c` (scanf/printf), `sizeof.c`, `string.c` (strcpy/strlen/strcmp/strcat e o `\0`) e `argumentos_main.c` (argc/argv).
- `registro/` 01–04: `struct`, `typedef` e vetor de structs.
- `makefile/`: `.h` + `.c` compilados separadamente. `make && ./printy`, depois `make clean` (o `printy` não é ignorado pelo git).
- `arquivo/`: `arq01`–`02` fopen/fclose, `03` fgetc (arquivo em `argv[1]`), `04` fgets, `05` fputc, `06` fputs, `07` cópia com getc/putc/feof, `08`–`09` fwrite/fread, `10` structs em binário, `11` rewind, `12` fseek/ftell. `arquivos.c` compara texto (fprintf/fscanf) com binário.
- `recursividade/`: 6 programas (chamandometodo, contarmaiuscula, fatorial, fibonacci, multiplicacao, printrecursivo), todos com `n` fixo.
- `ponteiro/`: veja a [trilha](#trilha-de-ponteiros).

**[professor/java/](professor/java/)**: rode de dentro da pasta, com `javac *.java && java Classe` (mais em [como rodar › Java](../README.md#-como-rodar)).
- `entradaSaida/`: Scanner, BufferedReader e MyIO, mais `entrada.txt` para usar com `<`.
- `arquivo/`: classe `Arq` (`ExemploArq01`–`03`) e `RandomAccessFile` (`ExemploRAF01`–`03`, com `seek`).
- `classeObjeto/`: `ExemploOO` (Aluno com get/set e vetor de objetos). As subpastas `primeiraClasse` (construtores), `visibilidade` (public/private), `estatico` (static), `classeRetangulo` (sobrecarga) e `classeMatriz` (matriz **estática** `int[][]` como classe) têm cada uma um `Lixao.java`, que é o `main` de teste.
- `tratamentoExcecao/` 01–05: exceção não tratada, try/catch/finally, vários catch, `throws`, `throw`.
- `recursividade/`: as mesmas 6 do C (três delas leem `n` de `args[0]`; ver ⚠️ abaixo).
- `argumentoMain/`: imprime `args[0]` e `args.length`. `ponteiro/`: veja a [trilha](#trilha-de-ponteiros).

**[estudos/](estudos/)**: seus arquivos (eram `Teste01..03`). Compilam juntos, com `javac *.java`.
- `EntradaSaida.java`: Scanner (`nextInt`, `next`), `println` × `printf`, `charAt`/`length`, concatenação × soma (com `x = 7`: `"" + x + x` dá `77` e `"" + (x + x)` dá `14`), vetor lido em laço. No topo tem os comandos `javac`/`java`/`< pub.in`/`diff`.
- `Referencias.java`: classe `Cliente` com construtor, aliasing (`c2 = c1`) e `throw new Exception` no setter. O `set(-1)` encerra o programa com exceção, e é esse o comportamento esperado.
- `Recursividade.java`: soma dos dígitos recursiva, inclusive para negativo (`-123` → `6`).

### Java que precisa de MyIO/Arq

12 arquivos do professor usam as bibliotecas `MyIO`/`Arq`, que **não estão mais no repositório**: `ExemploMyIO` (entradaSaida), `TratamentoExcecao01`–`05`, `ExemploArq01`/`02`/`02b`/`03` (arquivo), `Retangulo` e `Principal` (classeRetangulo). Por isso eles não compilam aqui.

## Trilha de ponteiros

Siga do "`c2 = c1` em Java" até a matriz encadeada. **Antes** de rodar cada arquivo, escreva a saída que você espera.

**Parte A: referências em Java** ([java/ponteiro/](professor/java/ponteiro/)). `javac *.java && java Ponteiro04Objeto` etc. A classe `Cliente`, com `clone()`, é uma só: [Cliente.java](professor/java/ponteiro/Cliente.java).

| Passo | Arquivo | O que ensina |
|---|---|---|
| 1 | [Ponteiro01Array](professor/java/ponteiro/Ponteiro01Array.java) | vetor é referência: depois de outro `new`, o endereço impresso (`[I@…`) muda |
| 2 | [Ponteiro02PassagemTipoPrimitivo](professor/java/ponteiro/Ponteiro02PassagemTipoPrimitivo.java) | primitivo é passado por valor: `a = 10` no método não muda `x` |
| 3 | [Ponteiro03PassagemArray](professor/java/ponteiro/Ponteiro03PassagemArray.java) | o método altera `y` via `b[i] *= 5`, mas o `b = new int[5]` não afeta `y` |
| 4 | [Ponteiro04Objeto](professor/java/ponteiro/Ponteiro04Objeto.java) | `c2 = c1` é aliasing: `c2.setCodigo(3)` muda `c1` também |
| 5 | [Ponteiro05PassagemObjeto](professor/java/ponteiro/Ponteiro05PassagemObjeto.java) | objeto passa o **endereço por valor**: o método altera o objeto, mas `x = new Cliente(…)` não troca `c1` |
| 6 | [Ponteiro06PassagemObjetoClone](professor/java/ponteiro/Ponteiro06PassagemObjetoClone.java) | o 5 com `c2 = c1.clone()`: agora `c2` é um objeto independente |
| 7 | [Ponteiro07ObjetoClone](professor/java/ponteiro/Ponteiro07ObjetoClone.java) | o 4 com `clone()`: só `c2` muda (`c1(1 / aa)`, `c2(3 / aa)`) |
| 8 | [Ponteiro08Objeto](professor/java/ponteiro/Ponteiro08Objeto.java) | vetor de referências preenchido com `clone()`: 5 objetos, 5 endereços |

**Parte B: ponteiros em C** ([c/ponteiro/](professor/c/ponteiro/)). `gcc ponteiro01.c && ./a.out`.

| Passo | Arquivo | O que ensina |
|---|---|---|
| 9 | [ponteiro01.c](professor/c/ponteiro/ponteiro01.c) | `&x`, `*y` e o endereço do próprio ponteiro (`&y`) |
| 10 | [ponteiro02.c](professor/c/ponteiro/ponteiro02.c) | ler e escrever através de `p` (imprime `cont:33 11 0 0`) |
| 11 | [ponteiro03.c](professor/c/ponteiro/ponteiro03.c) ⚠️ | `malloc` de um `int` e o erro de usar `*x3` com `x3` não inicializado |
| 12 | [ponteiro07.c](professor/c/ponteiro/ponteiro07.c) ⚠️ | ponteiro para variável, `NULL`, dois ponteiros na mesma área e **uso após `free`** |
| 13 | [ponteiro08.c](professor/c/ponteiro/ponteiro08.c) | nome de vetor como ponteiro (`b = a; b[5]` muda `a[5]`); `a = b` não compila |
| 14 | [ponteiro04.c](professor/c/ponteiro/ponteiro04.c) | matriz `M[3][3]` zerada por um único ponteiro `p++`: a memória é contígua (não imprime nada) |
| 15 | [ponteiro05.c](professor/c/ponteiro/ponteiro05.c) + [.cc](professor/c/ponteiro/ponteiro05emCMaisMais.cc) | `malloc`/`free` de tipos, struct e vetores; a versão C++ usa `new`/`delete`/`delete[]` |
| 16 | [ponteiro06.c](professor/c/ponteiro/ponteiro06.c) | `registro.codigo` × `ponteiro->codigo` |
| 17 | [ponteiro10.c](professor/c/ponteiro/ponteiro10.c) | struct local, struct com `malloc` e ponteiro para a local (`p2 = &c`) (não imprime nada) |
| 18 | [ponteiro12.c](professor/c/ponteiro/ponteiro12.c) ⚠️ | `Elemento`, `Elemento*` (vetor dinâmico), `Elemento[3]` e `Elemento**` (vetor de ponteiros) |
| 19 | [ponteiro11.c](professor/c/ponteiro/ponteiro11.c) | `Celula { elemento; *prox }` + `novaCelula()`: a célula que vira lista, pilha e fila na Unidade II |
| extra | [ponteiro09.c](professor/c/ponteiro/ponteiro09.c) ⚠️ | o 03 de novo (mesmo erro) mais operadores de bits `&`, `\|`, `>>` e `<<` |

> ⚠️ **Erros de propósito ou copiados do slide, sem comentário avisando:** `ponteiro03` e `ponteiro09` usam `*x3` com `x3` não inicializado (no Mac, *bus error* sem imprimir nada; conferido com IA em 28/09/2026). `ponteiro07` lê `*q` depois de `free(p)`, e o valor que sai é lixo. `ponteiro12` faz `malloc(sizeof(Elemento*))` onde deveria ser `sizeof(Elemento)` e imprime `e4[2]->valor` sem ter inicializado. Estude o erro, mas não copie o padrão.

**Próximo passo:** o [ponteiros.c](../II-estruturas-lineares/estudos/ponteiros.c) da Unidade II (`&`, `*`, `malloc`/`free`, `->` e células ligadas) e depois a [MatrizEncadeada.java](../II-estruturas-lineares/estudos/MatrizEncadeada.java): a mesma `Celula`, só que com 4 ponteiros (`sup`, `inf`, `esq`, `dir`).

## ⚠️ Não compila / cuidado

- **`classeObjeto/classeRetangulo/Lixao.java` não compila**: são 6 erros, porque `b`, `h` e `nome` são `private` em `Retangulo`. Nessa pasta, compile só o `Principal.java` (tabela acima), nunca `*.java`.
- **Dependência de MyIO/Arq**: esses 12 arquivos não compilam, porque as bibliotecas foram removidas ([veja](#java-que-precisa-de-myioarq)).
- **`args[0]`**: `ArgumentoMain`, `FatorialRecursivo`, `FibonacciRecursivo` e `PrintRecursivo` precisam de argumento (`java PrintRecursivo 3`). Sem ele, dão `ArrayIndexOutOfBoundsException`. Nos `TratamentoExcecao01`–`04` isso é de propósito: sem argumento, o 01 quebra, o 02 e o 03 capturam a exceção, e o 04 captura uma e deixa a outra escapar.
- **Entrada redirecionada**: `entrada.txt` funciona com `ExemploMyIO` e `ExemploBufferedReader`. Com `ExemploScanner < entrada.txt` o programa quebra (`InputMismatchException`), porque ele lê o char antes do int. `ExemploOO` quebra com entrada redirecionada (`NoSuchElementException`), porque cada `Aluno` cria o próprio `Scanner`.
- **Avisos**: `new Integer(String)` nos `TratamentoExcecao*` é obsoleto e só gera aviso no javac 25. `void main` em `registro01`–`04` e `arq10`. `arquivos.c` faz `fscanf("%99…")` num buffer de 12 posições (overflow).
- **`arq10.c`**: usa `strcat` num `nome` não inicializado, quando deveria ser `strcpy` (o bug já vem do slide). O modo `"ab"` acumula registros a cada execução.
- **Arquivos gerados**: os exemplos de arquivo criam `teste.txt`, `copia.txt`, `exemplo.txt` e `arquivo.txt`/`.bin` na pasta em que você roda. O git **não** ignora esses nomes: rode numa pasta temporária ou apague depois. `arq01`, `02` e `04` leem `teste.txt`, então rode `arq05`/`06` antes.

## Texto dos slides

Está no `AEDS2-MATERIAL.md`, na parte **u00 Nivelamento**. Procure pelo nome da seção:

- `unidade00a_nivelamento_gitHub` (Git/GitHub) · `unidade00b_exercicios` (revisão) · `unidade00c_roteiroLab` (primeiras semanas de lab)
- `unidade00d_nivelamento_MyIO` · `unidade00e_nivelamento_redirecionamento` · `unidade00n_conceitosCLASSPATH`
- `unidade00f_nivelamento_arquivo` (Arq e RandomAccessFile) · `unidade00g_nivelamento_IntroduçãoAoJava` (variáveis, operadores, if/while/for, arrays, strings)
- `unidade00h_conceitosBasicos_recursividade` · `unidade00i_conceitosBasicos_ponteiros` (Ponteiro01–08 com os quadros de memória)
- `unidade00j_conceitosBasicos_formatacao` (encoding: `file --mime-encoding` e `iconv`) · `unidade00k_nivelamento_tratamentoExcecao` · `unidade00l_nivelamento_introducaoOO`
- `unidade00m_linguagemCparaProgramadoresJava` (C: E/S, strings, registros, ponteiros, arquivos, passagem de parâmetro)
- `unidade00o_processoAEDsIIExercício` (Linux, VIM, `diff`, redirecionamento, Verde)

## O que ainda falta

- **PDFs da unidade e vídeos** (Linux e Processo AEDs II): não estão no repositório.
- **Arquivos em C++**: não há slide nem código (nenhum `fstream`). **Encoding**: o slide 00j só traz dois comandos, sem exemplo. **Argumento do main**: não tem slide próprio, só o código.
- **Ponteiros** **(Etapa 4)**: passagem por valor com ponteiro em C e referência `int&` em C++ (2 exemplos), da seção "Passagem de Parâmetro" do 00m. Também: os "Exercícios Gráficos" em Java e C++ (versões do `ponteiro12`), as classes `Hora` (`==`) e `Animal` (aliasing) dos Exercícios Resolvidos 9 e 10 do 00i, e os quadros de memória (nenhum arquivo traz endereços nem a saída esperada em comentário).
- **Recursividade** **(Etapa 4)**: mostrar iterativo × recursivo, maior elemento, palíndromo e multiplicação decrementando `b` (00h).
- **Revisão/Java** **(Etapa 4)**: `ExemploEscrever1`–`6` e os trechos de operadores (`i--` × `--i`, bits, overflow) do 00b/00g. `ExemploIf`, `ExemploWhile01/02`, `ExemploFor`, `ExemploArray` e `ExemploString` são citados no 00g, mas nem o slide traz o código.
- **Arquivos Java** **(Etapa 4)**: variações do `ExemploArq03` (`readString`/`readLine`/`readAll`) do 00f.
- **Processo (00o)**: `matriz.c`, `matriz.cc`, `exemploc.c` e `exemplocpp.c` são citados, mas não existem no repositório.
