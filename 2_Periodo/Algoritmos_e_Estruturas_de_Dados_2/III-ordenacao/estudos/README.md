# Estudos — Unidade III (Ordenação)

Um arquivo por algoritmo, na versão do slide. Cada um imprime o vetor a cada etapa.

```bash
java Quicksort.java     # roda direto, sem compilar
```

## Ordem de estudo

| # | Arquivo | Tópico | O que mostra |
|---|---|---|---|
| 1 | [Quicksort.java](Quicksort.java) | T1 | escolhe um pivô, joga os menores para a esquerda e os maiores para a direita, repete em cada lado |
| 2 | [Mergesort.java](Mergesort.java) | T2 | divide ao meio até sobrar 1, depois intercala as metades já ordenadas |
| 3 | [Heapsort.java](Heapsort.java) | T3 | monta um heap e tira o maior (a raiz) um por vez |
| 4 | [paralelo.c](paralelo.c) | T5 | OpenMP: `parallel`, `parallel for` e `reduction` |
| 5 | [mergesort_paralelo.c](mergesort_paralelo.c) | T6 | o Mergesort com cada metade numa `task` |

T4 (ordenação parcial) e T99 (avaliação experimental) não têm arquivo aqui: são atividade avaliativa (TP4 Q1–Q4 e o experimento do T99).

## Os três lado a lado

| | Melhor | Médio | Pior | Memória extra | Estável? |
|---|---|---|---|---|---|
| Quicksort | Θ(n lg n) | Θ(n lg n) | **Θ(n²)** | Θ(lg n) (pilha da recursão) | não |
| Mergesort | Θ(n lg n) | Θ(n lg n) | Θ(n lg n) | **Θ(n)** (vetores auxiliares) | sim |
| Heapsort | Θ(n lg n) | Θ(n lg n) | Θ(n lg n) | Θ(1) | não |

- **Pior caso do Quicksort:** quando o pivô é sempre o menor ou o maior, e um dos lados fica vazio. Pegar o pivô do meio torna isso raro.
- **Por que n lg n:** o vetor é dividido ao meio lg n vezes, e cada nível faz Θ(n) trabalho. Pelo Teorema Mestre: C(n) = 2·C(n/2) + Θ(n) = Θ(n lg n).
- **Sentinela do Mergesort:** `0x7FFFFFFF` é o maior `int`. Colocado no fim de cada metade, ele nunca ganha a comparação, então o laço não precisa testar se uma metade acabou.

## Heap

- **Heap máximo:** todo pai é maior ou igual aos filhos, então o maior está na raiz.
- **Índice começando em 1:** pai de `i` = `i/2`, filhos de `i` = `2i` e `2i+1`. Por isso a posição 0 do vetor não é usada.
- **construir:** o elemento novo sobe trocando com o pai enquanto for maior.
- **reconstruir:** depois de mandar a raiz para o fim, o novo topo desce trocando com o **maior** filho.

## OpenMP

```bash
gcc -fopenmp paralelo.c && ./a.out                     # Linux / lab
clang -Xpreprocessor -fopenmp -I/opt/homebrew/opt/libomp/include \
      -L/opt/homebrew/opt/libomp/lib -lomp paralelo.c && ./a.out   # Mac (brew install libomp)
```

| Diretiva | O que faz |
|---|---|
| `#pragma omp parallel` | todas as threads rodam o bloco |
| `#pragma omp parallel for` | as voltas do `for` são divididas entre as threads |
| `reduction(+:soma)` | cada thread soma a sua parte e no fim junta tudo, sem uma atrapalhar a outra |
| `#pragma omp task` / `taskwait` | cria uma tarefa para qualquer thread pegar / espera as tarefas terminarem |
| `#pragma omp single` | só uma thread roda o bloco (usado para começar a recursão uma vez só) |

A ordem dos `printf` muda a cada execução: as threads rodam ao mesmo tempo.
