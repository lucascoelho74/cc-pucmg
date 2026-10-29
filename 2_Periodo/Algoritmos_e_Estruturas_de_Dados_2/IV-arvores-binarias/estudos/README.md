# Estudos — Unidade IV (Árvores Binárias)

A mesma árvore em Java, C e C++, na versão do professor. Os três inserem `3 5 1 8 2 4 7 6`.

```bash
java ArvoreBinaria.java
gcc arvore.c && ./a.out
g++ arvore.cc && ./a.out
```

## Ordem de estudo

| # | Arquivo | Tópico | O que mostra |
|---|---|---|---|
| 1 | [ArvoreBinaria.java](ArvoreBinaria.java) | 1, 2, 4 e 5 | `No`, inserir, pesquisar, os 3 caminhamentos, altura e remover |
| 2 | [arvore.c](arvore.c) | 3 | inserir em C com `No**` |
| 3 | [arvore.cc](arvore.cc) | 3 | inserir em C++ com `No* &` |

Estruturas híbridas (tópico 6) não têm arquivo aqui: são os esqueletos de exercício em [professor/hibridas/](../professor/hibridas/).

## Teoria em 1 minuto

**Árvore binária:** cada nó tem no máximo 2 filhos (`esq` e `dir`).
**Árvore binária de pesquisa (ABP):** à esquerda de um nó só tem menores, e à direita só maiores.

A árvore do exemplo:

```
        3
      /   \
     1     5
      \   / \
       2 4   8
            /
           7
          /
         6
```

- **Folha:** nó sem filhos (2, 4, 6).
- **Altura:** o maior caminho da raiz até uma folha, contando arestas. Aqui é 4 (3 → 5 → 8 → 7 → 6).

### Custo

| | Melhor / árvore balanceada | Pior / inserção em ordem |
|---|---|---|
| Pesquisar, inserir, remover | Θ(lg n) | Θ(n) |

Inserir `1, 2, 3, 4…` em ordem faz cada nó ter só filho na direita: a árvore vira uma lista. Por isso existem as árvores balanceadas (Unidade V).

### Caminhamentos

| | Ordem | Resultado no exemplo |
|---|---|---|
| Central | esq, nó, dir | `1 2 3 4 5 6 7 8` (sai **ordenado**) |
| Pré | nó, esq, dir | `3 1 2 5 4 8 7 6` |
| Pós | esq, dir, nó | `2 1 4 6 7 8 5 3` |

### Remover: 3 casos

1. **Folha:** só tira.
2. **1 filho:** o filho sobe para o lugar dele.
3. **2 filhos:** copia o **maior da esquerda** (vai para a esquerda uma vez e depois só para a direita) para o lugar dele, e remove esse maior lá embaixo.

### Java × C × C++: como o nó novo chega no pai

Em Java e em C o parâmetro é uma **cópia**. Fazer `i = new No(x)` lá dentro não muda o `esq`/`dir` de quem chamou. Cada linguagem resolve de um jeito:

| | Assinatura | Como liga o nó novo |
|---|---|---|
| Java | `No inserir(int x, No i)` | **devolve** o nó, e quem chamou grava: `i.esq = inserir(x, i.esq)` |
| C | `void inserir(int x, No** i)` | recebe o **endereço** do ponteiro: `inserir(x, &raiz)` e lá dentro `*i = novoNo(x)` |
| C++ | `void inserir(int x, No* &i)` | recebe o ponteiro **por referência**: `i = new No(x)` já muda o original |
