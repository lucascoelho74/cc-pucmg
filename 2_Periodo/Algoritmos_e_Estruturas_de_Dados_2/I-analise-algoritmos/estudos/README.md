# Estudos — Unidade I (Análise de Algoritmos)

Um arquivo por assunto, na versão do slide. Cada um roda sozinho e imprime o passo a passo.

```bash
java Bolha.java        # roda direto, sem compilar
javac *.java           # ou compila a pasta toda
```

## Ordem de estudo

| # | Arquivo | O que mostra |
|---|---|---|
| 1 | [Complexidade.java](Complexidade.java) | conta quantas vezes cada tipo de laço roda (n, n², n(n−1)/2, lg n) |
| 2 | [MaxMin.java](MaxMin.java) | melhor caso × pior caso contando comparações |
| 3 | [PesquisaSequencial.java](PesquisaSequencial.java) | olha um por um |
| 4 | [PesquisaBinaria.java](PesquisaBinaria.java) | corta o vetor ao meio a cada passo (iterativa e recursiva) |
| 5 | [Selecao.java](Selecao.java) | acha o menor e põe na frente |
| 6 | [Insercao.java](Insercao.java) | insere cada um na parte já ordenada |
| 7 | [Bolha.java](Bolha.java) | troca vizinhos, o menor sobe |
| 8 | [Shellsort.java](Shellsort.java) | Inserção com saltos de h casas |
| 9 | [Countingsort.java](Countingsort.java) | conta em vez de comparar |

## Teoria em 1 minuto

**Contar operações.** Escolha a operação que importa (comparação entre elementos, movimentação) e conte em função de n.

**Θ, O e Ω.** Pegue o termo que mais cresce e jogue fora as constantes: `3n² + 2n + 7` é Θ(n²).
- **O** = no máximo (teto).
- **Ω** = no mínimo (piso).
- **Θ** = os dois juntos (exato).

**Melhor e pior caso.** O mesmo algoritmo pode custar diferente dependendo da entrada. No `MaxMin`, o vetor crescente faz 1 + (n−2) comparações e o decrescente faz 1 + 2(n−2).

**Laços.**

| Laço | Roda | Ordem |
|---|---|---|
| `for (i = 0; i < n; i++)` | n | Θ(n) |
| dois `for` até n, um dentro do outro | n² | Θ(n²) |
| `for (j = i + 1; j < n; j++)` dentro de outro | n(n−1)/2 | Θ(n²) |
| `for (i = n; i > 0; i /= 2)` | ⌊lg n⌋ + 1 | Θ(lg n) |

## Pesquisa

| | Precisa ordenar? | Melhor | Pior |
|---|---|---|---|
| Sequencial | não | 1 | n → Θ(n) |
| Binária | **sim** | 1 | ⌊lg n⌋ + 1 → Θ(lg n) |

## Ordenação

| | Ideia | Comparações | Movimentações | Estável? |
|---|---|---|---|---|
| Seleção | acha o menor de `vet[i..n-1]` e troca com `vet[i]` | Θ(n²) sempre | Θ(n): 3(n−1) | não |
| Inserção | pega `vet[i]` e empurra os maiores para a direita | melhor Θ(n), pior Θ(n²) | melhor Θ(n), pior Θ(n²) | sim |
| Bolha | compara vizinhos, de trás para frente | Θ(n²) sempre | melhor 0, pior Θ(n²) | sim |
| Shellsort | Inserção com salto h = …, 13, 4, 1 (Knuth: h = 3h + 1) | médio ≈ Θ(n^1,25) | — | não |
| Countingsort | conta quantos tem de cada valor | não compara | Θ(n + k), k = maior + 1 | sim |

- **Estável** = elementos iguais continuam na mesma ordem em que estavam.
- **Melhor caso da Inserção** = vetor já ordenado (o `while` nem entra). **Pior** = vetor decrescente.
- **Limite inferior:** quem ordena **comparando** precisa de Ω(n lg n) comparações no pior caso. O Countingsort escapa disso porque usa o valor como índice, mas só serve para inteiros ≥ 0 num intervalo pequeno.
