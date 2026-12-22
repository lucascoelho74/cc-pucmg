# Unidade I — Fundamentos da Análise de Algoritmos

> Contar operações, usar Θ/O/Ω, fazer pesquisa sequencial e binária e estudar as ordenações quadráticas, o Shellsort e as lineares. Os slides estão em PDF em [slides/](slides/). Em [estudos/](estudos/README.md) há um arquivo simples por assunto, na versão do slide, com a teoria resumida no README de lá (feito com IA: declaração no [README raiz](../README.md#-uso-de-ia-regra-da-disciplina)).

## Ordem de estudo

| # | Tópico | Slide | Código do professor | Estudos | Pratique |
|---|---|---|---|---|---|
| T1 | Fundamentos da Complexidade | [PDF](<slides/Tópico 1 - Fundamentos da Complexidade de Algoritmos.pdf>) | [Log.java](professor/java/Log.java) · [AND_OR.java](professor/java/AND_OR.java) | [Complexidade.java](estudos/Complexidade.java) | [lista01](../VII-atividades/listas/lista01.pdf) q. 8–13 |
| T2 | Aspectos da Análise | [PDF](<slides/Tópico 2 - Aspectos da Análise de Algoritmos.pdf>) | — | [MaxMin.java](estudos/MaxMin.java) | lista01 q. 5–7 · [lab04](../VII-atividades/labs/lab04/lab04.pdf) (pede a análise em comentário) |
| T3 | Pesquisa Sequencial e Binária | [PDF](<slides/Tópico 3 - Pesquisa Sequencial e Binária.pdf>) | [Pesquisa.java](professor/java/Pesquisa.java) | [PesquisaSequencial.java](estudos/PesquisaSequencial.java) · [PesquisaBinaria.java](estudos/PesquisaBinaria.java) | [TP2](../VII-atividades/tps/tp2/enunciado.pdf) Q01–Q02 (sequencial) e Q08 (binária) · [beecrowd 1025](<../VII-atividades/beecrowd/1025 Onde está o Mármore/enunciado.txt>) |
| T4 | Algoritmos Quadráticos (Seleção, Inserção, Bolha) | [PDF](<slides/Tópico 4 - Algoritmos Quadráticos de Ordenação.pdf>) | — (framework apagado, [veja abaixo](#framework)) | [Selecao.java](estudos/Selecao.java) · [Insercao.java](estudos/Insercao.java) · [Bolha.java](estudos/Bolha.java) | TP2 Q03 (seleção, C) e Q04 (inserção, Java) · [lab03](../VII-atividades/labs/lab03/lab03.pdf) · [Oficina 3](../VII-atividades/oficinas/Rodada1/Oficina3/Lista3_OficinaAEDs2.pdf) · beecrowd [1042](<../VII-atividades/beecrowd/1042 Sort Simples/enunciado.txt>) e [1244](<../VII-atividades/beecrowd/1244 Ordenação por Tamanho/enunciado.txt>) |
| T5 | Shellsort | [PDF](<slides/Tópico 5 - Shellsort.pdf>) | — (framework) | [Shellsort.java](estudos/Shellsort.java) | — |
| T6 | Limite Inferior e Ordenação Linear | [PDF](<slides/Tópico 6 - Limite Inferior da Ordenação e Ordenação Linear.pdf>) | — (framework) | [Countingsort.java](estudos/Countingsort.java) | TP2 Q05 (counting), Q06 (radix) e Q07 (bucket) |
| T99 | Estudos de Caso (PDF: "Aplicação Prática") | [PDF](<slides/Tópico 99 - Aplicação Prática.pdf>) | — | — (fica com você, [veja abaixo](#o-que-ainda-falta)) | lista01 q. 1–4 · [Oficina 1 da Rodada 1](../VII-atividades/oficinas/Rodada1/Oficina1/Lista1_OficinaAEDs2.pdf) (somatórios e indução) |

> ⚠️ Labs, TPs, oficinas e provas são avaliativos: aqui só há link, sem solução nem dica. Regra de IA e declaração de uso: [README raiz](../README.md#-uso-de-ia-regra-da-disciplina).

- Suas entregas do TP2 estão em [../VII-atividades/tps/tp2/](../VII-atividades/tps/tp2/). As questões Q01 a Q08 são desta unidade, e as Q09 a Q13, da Unidade II. **Os arquivos de `estudos/` trabalham só com `int[]`, como o slide, e não devem ser adaptados para a entrega.**
- **Beecrowd desta unidade:** 1023, 1025, 1042, 1162, 1244, 1245, 1258, 1259 e 1548 (links no [painel de atividades](../VII-atividades/README.md)).
- A lista01 ("Fundamentos de Análise de Complexidade") tem as respostas nas duas últimas páginas.
- Quicksort, Mergesort e Heapsort ficam na [Unidade III](../III-ordenacao/README.md).

## O que tem em cada pasta

- **[slides/](slides/)**: os 7 PDFs da unidade (Tópicos 1 a 6 e 99).
- **[professor/java/](professor/java/)**: `Pesquisa`, `Log` e `AND_OR`, restaurados do git (commit `75ea3d0^`) **sem nenhuma alteração**. `javac *.java && java Pesquisa` (ou `Log`, `AND_OR`).
- **[estudos/](estudos/README.md)**: 9 arquivos soltos, um por assunto, na versão do slide. Cada um roda sozinho com `java Arquivo.java` e imprime o passo a passo. A ordem de estudo e a teoria resumida (Θ/O/Ω, tabela das ordenações) estão no [README de lá](estudos/README.md).
- Redirecionar a entrada (`< pub.in`) e comparar com o `pub.out`: [como rodar › Testar como o Verde](../README.md#-como-rodar).

> Seus arquivos antigos (`BubbleSort`, `SelectionSort`, `InsertionSort`, `ShellSort`, `CountingSort`) foram trocados pela versão do slide em 23/10/2026. Eles continuam no histórico do git e em `~/Documents/aeds2-estudos-antigos/`, junto com os guias longos feitos com IA.

## Texto dos slides

Seções do `AEDS2-MATERIAL.md` (o que é esse arquivo: [README raiz](../README.md)):

- **Unidade I - Fundamentos da Análise de Algoritmos**: subseções "Tópico 1 - Fundamentos da Complexidade de Algoritmos" até "Tópico 99 - Aplicação Prática".
- **listas** → `lista01` · **oficinas** → `Lista1_OficinaAEDs2`, `Lista1_OficinaAEDs2_solucoes` e `Lista3_OficinaAEDs2` · **labs** → `lab03` e `lab04`.

## O que ainda falta

A Etapa 4 desta unidade está feita. O que continua sem arquivo, **de propósito**:

- **Contadores de comparações, movimentações e trocas** dentro das ordenações, e o **T99** (medir C(n)/M(n) e comparar às fórmulas). Os motivos:
  - contar comparações e movimentações é o Exercício Extra 3 e parte da atividade avaliativa do T99 da Unidade III;
  - contar trocas é o lab04 (Grid de Largada) e o beecrowd 1162.
- **Exercícios sem resposta no slide:** os Exercícios (k) do T1 e do T2 e os Exercícios Extra 1 a 6 do T99. Itens que coincidem com a lista01 e a Oficina 1 também ficam de fora.
- **Radixsort e Bucketsort:** o slide não tem código deles, e o TP2 Q06/Q07 pede os dois.
- **Propriedades de somatórios** (P1, P2/perturbação): não há slide sobre isso aqui. O resumo está no começo do PDF da Oficina 1.

<a id="framework"></a>
### Framework do professor apagado no commit `75ea3d0` (restaurar só com a sua aprovação)

É o `fonte/u03` que o slide do T4 chama de **"Estrutura do nosso código"**:
- `Geracao` e `Principal` geram o vetor, ordenam, medem o tempo e conferem com `isOrdenado`;
- `Bolha`, `Selecao`, `Insercao`, `Shellsort`, `Countingsort` e `Radixsort` completam o conjunto;
- `Quicksort`, `Mergesort` e `Heapsort` também estão lá, e são da Unidade III;
- há ainda a versão em C e o `makefile` (o do Exercício Resolvido 1 do T4).

**Estado** (conferido com IA em 28/09/2026 numa cópia):
- O Java precisa do `MyIO` (biblioteca do professor, que não está no repositório).
- O C **não compila no macOS** sem ajuste: `heapsort`/`mergesort`/`radixsort` batem com o `<stdlib.h>` ([como rodar › C](../README.md#-como-rodar)).
- `bolha.c` não reduz o laço interno, e `entradaPadrao` perde o vetor.

**Status:** ele **não foi restaurado**, porque depende do seu "sim". Para ver sem restaurar, rode na pasta `Algoritmos_e_Estruturas_de_Dados_2/`:

```bash
git ls-tree -r --name-only 75ea3d0^ -- "./fonte/u03 Ordenação em memória principal"
```
