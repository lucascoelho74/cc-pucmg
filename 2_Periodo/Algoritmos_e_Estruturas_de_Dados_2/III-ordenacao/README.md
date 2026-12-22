# Unidade III — Algoritmos de Ordenação Sequenciais e Paralelos

> Quicksort, Mergesort, Heapsort, ordenação parcial (k menores), paralelismo com OpenMP e avaliação experimental.
> Slides novos (2026) em [slides/](slides/). O código do professor desta unidade **não está na árvore atual**: foi apagado no commit `75ea3d0` (v2.1) e dá para recuperar (nota ¹).

## Ordem de estudo

| # | Tópico | Slide | Código do professor | Estudos | Pratique |
|---|---|---|---|---|---|
| T1 | Quicksort | [PDF](<slides/Tópico 1 - Quicksort.pdf>) | apagado ¹ (`Quicksort.java`, `quicksort.c`) | [Quicksort.java](estudos/Quicksort.java) | [lab05](../VII-atividades/labs/lab05/lab05.pdf) · [Oficina 4](../VII-atividades/oficinas/Rodada1/Oficina4/Lista4_OficinaAEDs2.pdf) ex. 1 · [TP3](../VII-atividades/tps/tp3/enunciado.pdf) Q2 (C), Q5 (lista dupla, Java) e Q6 (mediana de três, C) |
| T2 | Mergesort | [PDF](<slides/Tópico 2 - Mergesort.pdf>) | apagado ¹ (`Mergesort.java`, `mergesort.c`) | [Mergesort.java](estudos/Mergesort.java) | [TP3](../VII-atividades/tps/tp3/enunciado.pdf) Q1 · beecrowd [1088](<../VII-atividades/beecrowd/1088 Bolhas e Baldes/enunciado.txt>) |
| T3 | Heapsort | [PDF](<slides/Tópico 3 - Heapsort.pdf>) | apagado ¹ (`Heapsort.java`, `heapsort.c`) | [Heapsort.java](estudos/Heapsort.java) | [Oficina 4](../VII-atividades/oficinas/Rodada1/Oficina4/Lista4_OficinaAEDs2.pdf) ex. 2 · [Oficina 5](../VII-atividades/oficinas/Rodada1/Oficina5/Lista5_OficinaAEDs2_2025_2.pdf) (min-heap) · [TP3](../VII-atividades/tps/tp3/enunciado.pdf) Q3 |
| T4 | Ordenação Parcial: seleção dos k menores | [PDF](<slides/Tópico 4 - Ordenação Parcial.pdf>) | — | — | [TP4](../VII-atividades/tps/tp4/enunciado.pdf) Q1–Q4 |
| T5 | Fundamentos do Paralelismo (OpenMP) | [PDF](<slides/Tópico 5 - Fundamentos de Paralelismo.pdf>) | — | [paralelo.c](estudos/paralelo.c) | — |
| T6 | Algoritmos Paralelos de Ordenação | [PDF](<slides/Tópico 6 - Algoritmos Paralelos de Ordenação.pdf>) | — | [mergesort_paralelo.c](estudos/mergesort_paralelo.c) | — |
| T99 | Avaliação Experimental de Algoritmos de Ordenação | [PDF](<slides/Tópico 99 - Avaliação Experimental de Algoritmos de Ordenação.pdf>) | apagado ¹ (programa de teste do professor: `Geracao`/`Principal`, gera vetores, ordena e mede) | — | a atividade descrita no próprio slide · [lab05](../VII-atividades/labs/lab05/lab05.pdf) itens 3–4 |

> ⚠️ Labs, TPs, oficinas e provas são avaliativos: aqui só há link, sem solução nem dica. Regra de IA e declaração de uso: [README raiz](../README.md#-uso-de-ia-regra-da-disciplina).

¹ Apagado no commit `75ea3d0` (v2.1). Veja [O que ainda falta](#o-que-ainda-falta).

Ordenação sem tópico fixo (também listados na [Unidade I](../I-analise-algoritmos/README.md)):
[lab03 — Sort! Sort!! e Sort!!!](../VII-atividades/labs/lab03/lab03.pdf) ([pub.in/out](<../VII-atividades/labs/lab03/LAB03Q01 - Sort sort sort/>)) ·
[lab04 — Grid de Largada](../VII-atividades/labs/lab04/lab04.pdf) ([pub.in/out](<../VII-atividades/labs/lab04/LAB04 - Grid de Largada/>)) ·
[Oficina 3 — Ordenação](../VII-atividades/oficinas/Rodada1/Oficina3/Lista3_OficinaAEDs2.pdf) (3 exercícios, [pub.in/out](../VII-atividades/oficinas/Rodada1/Oficina3/entradas_e_saidas/)).

## O que tem em cada pasta

- **[slides/](slides/)**: os 7 PDFs (T1–T6 e T99).
- **[estudos/](estudos/README.md)**: Quicksort, Mergesort e Heapsort na versão do slide (Mergesort com sentinela, Heapsort com índice a partir de 1), mais 2 exemplos de OpenMP. Cada um imprime o vetor a cada etapa. A tabela de complexidade e as diretivas do OpenMP estão no [README de lá](estudos/README.md).
  Seus `MergeSort.java` (sem sentinela) e `HeapSort.java` (estilo Cormen, índice 0) foram trocados pela versão do slide em 23/10/2026. Eles continuam no histórico do git e em `~/Documents/aeds2-estudos-antigos/`.
- Ainda **não existe** `professor/` nesta unidade.

Compilar e rodar: [Java](../README.md#-como-rodar) · [C](../README.md#-como-rodar) · [testar com `pub.in`/`pub.out`](../README.md#-como-rodar).

## ⚠️ Não compila / cuidado

- **`estudos/`** compila sem avisos (`javac -Xlint:all`, `clang -Wall -Wextra`) e ordena certo (conferido em 23/10/2026).
- **C do professor no macOS e OpenMP (T5, T6)**: `mergesort.c`/`principal.c` batem de nome com funções do `<stdlib.h>` do Mac (`heapsort`, `mergesort`, `radixsort`), e o clang da Apple recusa o `-fopenmp` do slide. Com `brew install libomp`, o comando para Mac está no [README de estudos](estudos/README.md#openmp). O `makefile` original não tem a correção.
- **Vazamento**: o `intercalar` do `mergesort.c` (e o do slide) faz `malloc` dos dois subvetores e nunca dá `free`.
- **Bugs nos slides: não copie literalmente**
  - Intercalar (T2, repetido no T6): `vetEsq[iEsq++] = vet[esq+iEsq]`. União de Heaps (T3, Exercício Resolvido 7): `resp[i++] = heap1[i]`. Em C é comportamento indefinido (o clang avisa `-Wunsequenced`). Em Java copia deslocado de uma posição (teste feito com IA: de `{10,20,30,40}` sai `20 30 40`). Use laços separados, como no `Mergesort.java`/`mergesort.c` do professor.
  - Quicksort Parcial (T4): declara `quicksort(int esq, int dir, int k)`, mas as chamadas recursivas usam 2 argumentos (o comentário diz que k é variável da classe).
  - Mergesort Paralelo (T6): a função se chama `mergesort`, mas as chamadas (inclusive no `single`) são para `mergesortParalelo`.

## Texto dos slides

No `AEDS2-MATERIAL.md`:

- **Unidade III - Algoritmos de Ordenação Sequenciais e Paralelos**: "Tópico 1 - Quicksort" até "Tópico 99 - Avaliação Experimental de Algoritmos de Ordenação". No T99: "Contagem de Operações", "Arquivo Principal.java e principal.c" e "Criar Arquivo para Script Bash".
- **labs** → `lab03`, `lab04`, `lab05`. **oficinas** → `Lista3_OficinaAEDs2`, `Lista4_OficinaAEDs2`, `Lista5_OficinaAEDs2_2025_2`. **tps** → `tp3` e `tp4`.

## O que ainda falta

- **Código do professor apagado (`fonte/u03`)**: Quicksort, Mergesort, Heapsort e o programa de teste do professor (`Geracao`/`Principal`: gera vetores, ordena e mede) são descritos e restaurados só na [Unidade I › Framework do professor](../I-analise-algoritmos/README.md#framework) (depende da sua aprovação).
- **T3**: os exercícios resolvidos 5 (Ancestrais), 6 (Inserir o (k+1)-ésimo) e 7 (União de Heaps, sem o bug) **(Etapa 4)**. O Heapsort com `hasFilho`/`getMaiorFilho` já está em [estudos/Heapsort.java](estudos/Heapsort.java).
- **T4**: fora da Etapa 4 até a entrega do TP4 (as Q1–Q4 pedem exatamente estes 4 algoritmos). O código está no PDF do Tópico 4; o aviso sobre o `quicksort(esq, dir, k)` fica na seção de cuidados.
- **T5**: os exemplos OpenMP que o slide já nomeia (`01recebenum.c` … `07a/07b/07cdiretivaop.c`) e os de `critical` e `sections`/`barrier`/`master` **(Etapa 4)**. `parallel`, `parallel for` e `reduction` estão em [estudos/paralelo.c](estudos/paralelo.c).
- **T6**: Odd-Even (sequencial e paralelo), Quicksort paralelo e a versão com `if(... > LIMITE)` **(Etapa 4)**. O Mergesort paralelo com `task`, com o nome da função corrigido, está em [estudos/mergesort_paralelo.c](estudos/mergesort_paralelo.c).
- **T99**: fora da Etapa 4. Contadores, as 33 execuções, o script e os gráficos são a atividade avaliativa: ficam com você.
