# Estudos — Unidade II (Estruturas Lineares)

Um arquivo por estrutura, na versão do professor/slide, com um `main` que testa.

```bash
javac *.java && java PilhaEncadeada    # o Celula.java precisa compilar junto
gcc ponteiros.c && ./a.out
```

## Ordem de estudo

| # | Arquivo | Tópico | O que mostra |
|---|---|---|---|
| 1 | [ListaSequencial.java](ListaSequencial.java) | T1 | lista num array: inserir/remover no início, no fim e numa posição |
| 2 | [FilaCircular.java](FilaCircular.java) | T1 | fila num array que dá a volta com `%` |
| 3 | [ponteiros.c](ponteiros.c) | T2 | `&`, `*`, `malloc`/`free`, `->` e células ligadas em C |
| 4 | [Celula.java](Celula.java) | T2 | a célula que aponta para outra célula (base de tudo daqui pra frente) |
| 5 | [PilhaEncadeada.java](PilhaEncadeada.java) | T3 | empilha e desempilha pelo `topo` |
| 6 | [FilaEncadeada.java](FilaEncadeada.java) | T4 | insere no `ultimo`, remove do `primeiro` |
| 7 | [ListaEncadeada.java](ListaEncadeada.java) | T5 | lista simples com célula-cabeça |
| 8 | [ListaDupla.java](ListaDupla.java) | T5 | célula com `ant` e `prox`: anda nos dois sentidos |
| 9 | [MatrizEncadeada.java](MatrizEncadeada.java) | T99 | célula com 4 vizinhas (`sup`, `inf`, `esq`, `dir`) |

## Teoria em 1 minuto

**Pilha (LIFO):** o último que entra é o primeiro que sai. Ex.: Ctrl+Z.
**Fila (FIFO):** o primeiro que entra é o primeiro que sai. Ex.: fila do banco.
**Lista:** insere e remove em qualquer posição.

### Sequencial (array) × Encadeada (células)

| | Sequencial | Encadeada |
|---|---|---|
| Tamanho | fixo, definido no `new int[tamanho]` | cresce célula por célula |
| Acesso ao i-ésimo | direto, `array[i]` | precisa andar `i` células |
| Inserir/remover no início | Θ(n): desloca todo mundo | Θ(1): só mexe em ponteiros |
| Gasto extra | nenhum | um ponteiro (`prox`) por elemento |

### Custo de cada operação

| Estrutura | Inserir | Remover |
|---|---|---|
| Pilha encadeada | Θ(1) no topo | Θ(1) no topo |
| Fila circular / encadeada | Θ(1) no fim | Θ(1) no início |
| Lista encadeada | Θ(1) no início ou fim | início Θ(1); **fim Θ(n)** (anda até a penúltima) |
| Lista dupla | Θ(1) no início ou fim | Θ(1) nos dois (volta pelo `ant`) |

### Detalhes que caem

- **Fila circular:** `ultimo = (ultimo + 1) % array.length` faz o índice voltar para 0. O array tem **uma casa a mais** que sempre fica vazia, para diferenciar cheia (`(ultimo + 1) % length == primeiro`) de vazia (`primeiro == ultimo`).
- **Célula-cabeça:** a Fila e as Listas começam com uma célula que não guarda dado (`primeiro = new Celula()`). O 1º elemento de verdade é `primeiro.prox`, e a lista está vazia quando `primeiro == ultimo`. A Pilha **não** tem cabeça (`topo = null`).
- **Ordem dos ponteiros:** ao inserir no meio, primeiro a nova aponta para frente (`tmp.prox = i.prox`) e só depois a de trás aponta para a nova (`i.prox = tmp`). Na ordem inversa, você perde o resto da lista.
- **Java × C:** em Java o coletor de lixo apaga a célula que ninguém aponta. Em C você precisa dar `free` em cada uma.
- **Pilha sequencial:** é a lista sequencial usando só `inserirFim` e `removerFim`.

## Indução (T6)

Serve para **provar** que um código funciona para todo n, não só para os casos que você testou.

1. **Afirmação:** o que você quer provar. Ex.: "`tamanho()` devolve n para uma lista de n células".
2. **Base:** prove para o menor caso (lista vazia, n = 0).
3. **Hipótese:** suponha que vale para k.
4. **Passo:** mostre que, se vale para k, vale para k + 1 (uma célula a mais faz o contador subir 1).

- **Forte:** a hipótese vale para todos de 0 até k. Use quando a recursão pula casos (ex.: `l.prox.prox`).
- **Estrutural:** a base é a lista vazia, e o passo é "colocar uma célula na frente de uma lista".
