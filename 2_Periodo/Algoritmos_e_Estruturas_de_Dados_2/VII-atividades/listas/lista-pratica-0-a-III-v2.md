# Lista de Prática v2 — Unidades 0 a III (C e Java)

46 questões, do mais fácil ao mais difícil. Cada nível usa só o que foi dado até aquela unidade.

| Nível | Unidade | Questões | Tempo estimado |
|---|---|---|---|
| 0 | Nivelamento (E/S, strings, recursão, struct, ponteiros, OO, exceção, arquivos) | Q01–Q11 | ~4 h |
| 1 | Análise de Algoritmos (contagem, notações, somatórios, pesquisa, ordenações simples e lineares) | Q12–Q24 | ~6 h |
| 2 | Estruturas Lineares (sequenciais, encadeadas, dupla, indução, matriz) | Q25–Q35 | ~9 h |
| 3 | Ordenação (Quick, Merge, Heap, parcial, OpenMP, recorrências) | Q36–Q46 | ~9 h |

**Progresso:**
Nível 0: ☐01 ☐02 ☐03 ☐04 ☐05 ☐06 ☐07 ☐08 ☐09 ☐10 ☐11
Nível 1: ☐12 ☐13 ☐14 ☐15 ☐16 ☐17 ☐18 ☐19 ☐20 ☐21 ☐22 ☐23 ☐24
Nível 2: ☐25 ☐26 ☐27 ☐28 ☐29 ☐30 ☐31 ☐32 ☐33 ☐34 ☐35
Nível 3: ☐36 ☐37 ☐38 ☐39 ☐40 ☐41 ☐42 ☐43 ☐44 ☐45 ☐46

(Marque cada quadrado quando terminar.)

---

## Regras (baseadas nos TPs)

1. **Java:** tipos primitivos, `Scanner`, `String` (só `charAt`, `length` e `compareTo`), `Exception` (`throw`, `try/catch`) e `System.out.printf`. O `RandomAccessFile` vale só na Q10. Nada de `ArrayList`, `Stack`, `Arrays.sort`, `StringBuilder` etc.
2. **C:** `stdio.h`, `stdlib.h` e o `strcmp` do `string.h`. O `omp.h` vale só nas Q41 a Q43.
3. **Recursão (Q04, Q05, Q06 e Q28):** sem laço dentro da função recursiva, sem variável global e sem passar a resposta como parâmetro. Nos algoritmos do slide (Quicksort, Mergesort) vale o código do slide, com os laços dele.
4. **Estruturas:** implemente as suas, no modelo do professor: `Celula`, célula-cabeça na fila e na lista, `topo` sem cabeça na pilha, heap a partir do índice 1.
5. **Questões 📝 e itens "No papel":** faça à mão antes de programar ou de olhar o gabarito. É o treino para a prova teórica.

### Convenções de entrada e saída

- A entrada termina em `FIM` quando a linha é **exatamente** `FIM`.
- As palavras e os nomes não têm acento nem espaço. As linhas têm no máximo 100 caracteres.
- Quando a primeira linha tem N, vale 1 ≤ N ≤ 1000, salvo aviso.
- As posições começam em **0**.
- Uma estrutura vazia é mostrada como `[ ]`.

### Como testar

```bash
javac Main.java && java Main < pub.in > saida.out && diff saida.out pub.out
```

```bash
gcc -Wall -o main main.c && ./main < pub.in > saida.out && diff saida.out pub.out
```

> As respostas das questões 📝, dos itens "No papel" e das perguntas "Em comentário" estão no gabarito, no fim.

---

## Nível 0 — Nivelamento

### Q01 — Contagem de Dígitos (Java)

Crie um método iterativo que recebe uma string e retorna quantos caracteres dela são dígitos (`'0'` a `'9'`). Leia linhas até FIM e, para cada uma, escreva um inteiro.

| Entrada | Saída |
|---|---|
| `abc123` | `3` |
| `AEDS 2 2026` | `5` |
| `sem numero` | `0` |
| `FIM` | |

### Q02 — Comparação de Strings (C)

Crie a função `int comparar(char a[], char b[])`, **sem usar** `strcmp`. Ela devolve um negativo se `a` vem antes de `b` na ordem da tabela ASCII, zero se são iguais e um positivo se vem depois. Cada linha tem duas palavras, e a entrada termina com a linha `FIM FIM`. Para cada linha, escreva `<`, `=` ou `>`.

| Entrada | Saída |
|---|---|
| `casa carro` | `>` |
| `abc abc` | `=` |
| `ab abc` | `<` |
| `Zebra abelha` | `<` |
| `FIM FIM` | |

Em comentário: por que `Zebra` vem antes de `abelha`?

### Q03 — Palíndromo (C)

Crie uma função iterativa que recebe uma string e retorna 1 se ela é palíndromo e 0 caso contrário. Maiúscula e minúscula são diferentes, e o espaço conta como caractere. Leia a linha inteira (com espaços), tire o `'\n'` do fim e, para cada linha até FIM, escreva SIM ou NAO.

| Entrada | Saída |
|---|---|
| `arara` | `SIM` |
| `Arara` | `NAO` |
| `ab ba` | `SIM` |
| `a` | `SIM` |
| `aeds` | `NAO` |
| `FIM` | |

### Q04 — Palíndromo Recursivo (Java)

Refaça a Q03 em Java, de forma **recursiva** (método "casca" + método recursivo com os índices). Mesma entrada e mesma saída.

### Q05 — Multiplicação por Somas (Java)

Crie um método recursivo `int multiplicar(int a, int b)` que calcula `a * b` só com somas, decrementando `b` (`b >= 0`; `a` pode ser negativo). A primeira linha tem N. Cada uma das N linhas seguintes tem `a` e `b`.

| Entrada | Saída |
|---|---|
| `4` | |
| `3 4` | `12` |
| `7 0` | `0` |
| `5 1` | `5` |
| `-2 3` | `-6` |

Em comentário: quantas chamadas o método faz em função de `b`? Qual é a ordem de complexidade?

### Q06 — Maior Elemento Recursivo (C)

Crie uma função recursiva `int maior(int v[], int n)` que retorna o maior elemento do vetor, sem laço (aqui não precisa de função "casca": o `n` já serve de contador). Cada caso de teste tem uma linha com N e outra com N inteiros. A entrada termina com N = 0.

| Entrada | Saída |
|---|---|
| `5` | |
| `3 9 -2 7 9` | `9` |
| `3` | |
| `-5 -1 -8` | `-1` |
| `1` | |
| `4` | `4` |
| `0` | |

### Q07 — Qual é a Saída? 📝

Sem rodar, escreva a saída de cada trecho. Depois rode para conferir.

**(a) Java**

```java
class Ponto {
    int x;
    Ponto (int x){ this.x = x; }
    Ponto copia (){ return new Ponto (x); }
}

static void mudar (Ponto p){
    p.x = 10;
    p = new Ponto (20);
    p.x = 30;
}

// no main
Ponto a = new Ponto (1);
Ponto b = a;
Ponto c = a.copia ();
b.x = 2;
mudar (c);
System.out.println (a.x + " " + b.x + " " + c.x);
```

**(b) C**

```c
int x = 5, y = 8;
int *p = &x, *q = &y;
*p = *q + 1;
p = q;
*p = 20;
printf ("%d %d %d %d\n", x, y, *p, *q);
```

### Q08 — Registro de Produtos (C)

Crie um `struct Produto` com `nome` (vetor de 51 `char`) e `preco` (`double`). Leia N e depois N linhas `nome preco`. Guarde tudo num vetor alocado com `malloc`. Mostre o produto mais caro (no empate, o primeiro lido) com o preço com 2 casas, e a média dos preços com 2 casas. Dê `free` no fim.

| Entrada | Saída |
|---|---|
| `4` | `Mais caro: Mouse 90.00` |
| `Cabo 15.50` | `Media: 54.00` |
| `Mouse 90.00` | |
| `Pilha 20.50` | |
| `Fone 90.00` | |

### Q09 — Aluno com Exceção (Java)

Crie a classe `Aluno` com atributos `private` `nome` e `nota` (int), construtor, gets e sets. O `setNota` lança `Exception` se a nota estiver fora do intervalo de 0 a 10 (0 e 10 são válidas), e o construtor usa o `setNota`. No `main`, leia linhas `nome nota` até FIM e guarde os alunos válidos num vetor de objetos (no máximo 100 linhas). Para cada linha, mostre o aluno ou, no `catch`, a mensagem `ERRO: nota invalida (x)`. No fim, mostre quantos alunos válidos foram lidos.

| Entrada | Saída |
|---|---|
| `Ana 7` | `Ana 7` |
| `Bruno 12` | `ERRO: nota invalida (12)` |
| `Carla -1` | `ERRO: nota invalida (-1)` |
| `Davi 10` | `Davi 10` |
| `Eva 0` | `Eva 0` |
| `FIM` | `Validos: 3` |

### Q10 — Arquivo de Trás pra Frente (Java)

Leia N e depois N números reais. Grave cada um num arquivo com `RandomAccessFile` (`writeDouble`) e feche o arquivo. Reabra o arquivo e, usando `seek`, leia os números **do último para o primeiro**, mostrando cada um com 2 casas decimais. Não guarde os números em vetor.

| Entrada | Saída |
|---|---|
| `4` | `10.00` |
| `1.5` | `3.25` |
| `2` | `2.00` |
| `3.25` | `1.50` |
| `10` | |

> Dois cuidados:
> - Abrir com `"rw"` **não apaga** o arquivo antigo. Chame `setLength(0)` antes de gravar.
> - Em sistema em português, o `Scanner` espera `1,5` e quebra ao ler `1.5`, e a saída sai com vírgula. Rode com `java -Duser.language=en -Duser.country=US Main < pub.in`.

### Q11 — Acesso Direto em Arquivo Binário (C)

Leia N e depois N números reais e grave-os num arquivo binário (`"wb"`, `fwrite`). Feche e reabra o arquivo (`"rb"`). Depois leia M e M posições. Para cada posição `p`, vá **direto** ao p-ésimo número com `fseek`, leia só ele com `fread` e mostre com 2 casas. Posição inválida escreve `ERRO`. Não guarde os números em vetor.

| Entrada | Saída |
|---|---|
| `4` | |
| `1.5 2 3.25 10` | |
| `4` | |
| `2` | `3.25` |
| `0` | `1.50` |
| `3` | `10.00` |
| `4` | `ERRO` |

---

## Nível 1 — Análise de Algoritmos

### Q12 — Contando Operações 📝

Para cada trecho, dê a fórmula do número de subtrações (`a--`) em função de n, a ordem de complexidade (Θ) e os valores para n = 8 e n = 10.

```c
// (a)
for (int i = 0; i < n; i++)
    for (int j = i + 1; j < n; j++)
        a--;

// (b)
for (int i = n; i > 1; i /= 2)
    a--;

// (c)
for (int i = 1; i <= n; i *= 2)
    a--;

// (d)
for (int i = 3; i < n - 1; i++)
    a--;

// (e)
for (int i = 0; i < n; i++)
    for (int j = 1; j < n; j *= 2)
        a--;

// (f)
for (int i = 0; i < n; i++){
    if (i % 2 == 0){
        a--;
    } else {
        for (int j = 0; j < n; j++)
            a--;
    }
}
```

### Q13 — Notações O, Ω e Θ 📝

1. Seja f(n) = 3n² + 5n + 1. Diga se é verdadeiro ou falso: f(n) é (a) O(n); (b) O(n²); (c) O(n³); (d) Ω(n); (e) Ω(n³); (f) Θ(n²).
2. Mostre pela definição que f(n) é O(n²): ache uma constante c e um m tais que f(n) ≤ c·n² para todo n ≥ m.
3. Ordene da que cresce mais devagar para a que cresce mais rápido: n lg n, 2ⁿ, 1, n², lg n, n!, n, √n, n³.

### Q14 — Somatórios e Indução 📝

1. Escreva como somatório o número de comparações entre elementos que a Seleção faz num vetor de n elementos. Resolva o somatório até chegar na fórmula fechada.
2. Prove por indução que 1 + 2 + … + n = n(n + 1)/2 para todo n ≥ 1.

### Q15 — Melhor e Pior Caso 📝

```c
max = min = v[0];
for (int i = 1; i < n; i++){
    if (v[i] > max){
        max = v[i];
    } else if (v[i] < min){
        min = v[i];
    }
}
```

1. Quantas comparações entre elementos no melhor caso? Dê um vetor de 5 elementos que gera esse caso.
2. E no pior caso? Dê um vetor de 5 elementos que gera esse caso.
3. Se trocarmos o `else if` por um `if` separado, quantas comparações acontecem em todos os casos?

### Q16 — Pesquisa Sequencial com Contador (Java)

A primeira linha tem N, a segunda tem N inteiros (fora de ordem), a terceira tem M, e cada uma das M linhas seguintes tem uma chave. Para cada chave, faça a pesquisa sequencial (parando quando achar) e escreva SIM ou NAO seguido do número de comparações entre a chave e os elementos do vetor.

| Entrada | Saída |
|---|---|
| `5` | |
| `8 3 5 1 9` | |
| `3` | |
| `5` | `SIM 3` |
| `7` | `NAO 5` |
| `8` | `SIM 1` |

### Q17 — Pesquisa Binária com Contador (C)

Mesmo formato da Q16, mas o vetor vem **ordenado** e a pesquisa é a binária iterativa do slide. Escreva SIM ou NAO seguido do número de voltas do laço (uma volta = um `meio` calculado).

| Entrada | Saída |
|---|---|
| `7` | |
| `1 3 5 7 9 11 13` | |
| `4` | |
| `7` | `SIM 1` |
| `1` | `SIM 3` |
| `8` | `NAO 3` |
| `13` | `SIM 3` |

Em comentário: qual é o número máximo de voltas para n = 7? E para n = 1.000.000?

### Q18 — Seleção Passo a Passo (Java)

**No papel:** escreva o vetor `29 10 14 37 13` depois de cada iteração do laço de fora da Seleção.

**Programa:** implemente a Seleção do slide. Cada caso de teste tem N e depois N inteiros, e a entrada termina com N = 0. Mostre o vetor depois de cada iteração do laço de fora e uma linha `--` no fim de cada caso.

| Entrada | Saída |
|---|---|
| `5` | `8 15 72 40 55` |
| `40 15 72 8 55` | `8 15 72 40 55` |
| `3` | `8 15 40 72 55` |
| `3 1 2` | `8 15 40 55 72` |
| `0` | `--` |
| | `1 3 2` |
| | `1 2 3` |
| | `--` |

Em comentário: (1) por que a 2ª linha da saída é igual à 1ª? (2) Contando cada troca como 3 movimentações, quantas movimentações a Seleção faz para n elementos?

### Q19 — Inserção de Palavras (C)

Leia palavras em letras minúsculas (uma por linha, até FIM, no máximo 100 palavras de até 50 letras). Ordene com a **Inserção**: primeiro pelo tamanho (menor antes) e, no empate, pela ordem do `strcmp`. Mostre uma palavra por linha.

| Entrada | Saída |
|---|---|
| `banana` | `uva` |
| `uva` | `figo` |
| `kiwi` | `kiwi` |
| `abacaxi` | `pera` |
| `pera` | `banana` |
| `figo` | `abacaxi` |
| `FIM` | |

### Q20 — Bolha com Parada Antecipada (Java)

Use a Bolha do slide: o laço de fora é `for (i = 0; i < n - 1; i++)`, o `j` vem do fim e o menor sobe. Modifique-a para **sair do laço de fora** logo depois de uma passada que não fez nenhuma troca. Mesma entrada da Q18. Para cada caso, mostre o vetor ordenado e quantas passadas foram executadas (a passada sem troca conta).

| Entrada | Saída |
|---|---|
| `5` | `1 2 3 4 5` |
| `1 2 3 4 5` | `passadas: 1` |
| `5` | `1 2 3 4 5` |
| `5 4 3 2 1` | `passadas: 4` |
| `6` | `1 2 3 4 5 6` |
| `2 3 4 5 6 1` | `passadas: 2` |
| `6` | `1 2 3 4 5 6` |
| `6 1 2 3 4 5` | `passadas: 5` |
| `0` | |

Em comentário: (1) quantas comparações no melhor caso, com e sem a parada? (2) Por que `2 3 4 5 6 1` precisa de 2 passadas e `6 1 2 3 4 5` precisa de 5?

### Q21 — Shellsort Passo a Passo (C)

Implemente o Shellsort do slide (sequência 1, 4, 13, 40…). Leia N e N inteiros e mostre o vetor depois de cada valor de `h`.

| Entrada | Saída |
|---|---|
| `10` | `h=4: 14 19 27 10 26 31 42 44 35 33` |
| `35 33 42 10 14 19 27 44 26 31` | `h=1: 10 14 19 26 27 31 33 35 42 44` |

### Q22 — Countingsort Passo a Passo (Java)

Implemente o Countingsort do slide. Leia N e N inteiros (todos `>= 0`). Mostre três linhas: o vetor de contagem, o vetor de contagem acumulado e o vetor ordenado.

| Entrada | Saída |
|---|---|
| `7` | `0 2 2 0 1 1 0 1` |
| `1 4 1 2 7 5 2` | `0 2 4 4 5 6 6 7` |
| | `1 1 2 2 4 5 7` |

Em comentário: o último laço (o que monta o vetor ordenado) percorre a entrada de trás para frente. Que propriedade isso garante, e quando ela faz diferença?

### Q23 — Radixsort no Papel 📝

Ordene `329 457 657 839 436 720 355` com o Radixsort, começando pelo dígito menos significativo. Escreva o vetor depois de cada uma das três passadas. Depois responda: por que a ordenação usada em cada passada precisa ser estável?

### Q24 — Limite Inferior 📝

1. Quantas folhas tem a árvore de decisão de um algoritmo de ordenação por comparação para n = 3? E para n = 4?
2. Qual é a altura mínima dessa árvore em cada caso? O que essa altura representa?
3. Qual é a complexidade do Countingsort em função de n e do maior valor k? Por que ele pode ser linear sem contradizer o limite Ω(n lg n)?

---

## Nível 2 — Estruturas Lineares

> **Formato A (Q25, Q30 e Q31).** A primeira linha tem N, e cada uma das N linhas seguintes tem um comando:
> `II x` insere no início · `IF x` insere no fim · `I* p x` insere `x` na posição `p` (válido para 0 ≤ p ≤ n) · `RI` remove do início · `RF` remove do fim · `R* p` remove da posição `p` (válido para 0 ≤ p < n).
> Toda remoção escreve `(R) x`. Operação inválida (posição fora do intervalo, estrutura cheia ou vazia) escreve `ERRO` e não muda nada. No fim, mostre a lista: `[ 1 2 3 ]`.
>
> **Formato B (Q26, Q32 e Q39).** A primeira linha tem N, e cada uma das N linhas seguintes tem um comando de inserção ou `R`/`A` de remoção, descritos na questão.
>
> **Sobre os TPs:** a Q29 e a Q35 usam estruturas parecidas com as do TP3 (fila flexível e matriz). Se o TP3 ainda estiver aberto, entregue-o antes de fazer essas duas.

### Q25 — Lista Sequencial (Java)

Implemente a lista com alocação sequencial do slide (vetor + `n`) com capacidade **5**, no Formato A. Os métodos lançam `Exception`, e o `main` captura e escreve `ERRO`.

| Entrada | Saída |
|---|---|
| `16` | |
| `IF 10` | |
| `IF 20` | |
| `II 5` | |
| `I* 1 7` | |
| `I* 9 1` | `ERRO` |
| `IF 30` | |
| `IF 40` | `ERRO` |
| `RF` | `(R) 30` |
| `R* 0` | `(R) 5` |
| `R* 4` | `ERRO` |
| `RI` | `(R) 7` |
| `RI` | `(R) 10` |
| `RI` | `(R) 20` |
| `RI` | `ERRO` |
| `RF` | `ERRO` |
| `II 1` | `[ 1 ]` |

### Q26 — Fila Circular (C)

Implemente a fila circular do slide com capacidade 3 (vetor de 4 posições: uma fica sempre livre), no Formato B. Comandos: `I x` insere, `R` remove (escreve `(R) x`) e `M` mostra a fila. Inserir na fila cheia escreve `CHEIA`, e remover da fila vazia escreve `VAZIA`.

| Entrada | Saída |
|---|---|
| `12` | |
| `I 1` | |
| `I 2` | |
| `I 3` | |
| `I 4` | `CHEIA` |
| `R` | `(R) 1` |
| `I 5` | |
| `M` | `[ 2 3 5 ]` |
| `R` | `(R) 2` |
| `R` | `(R) 3` |
| `R` | `(R) 5` |
| `R` | `VAZIA` |
| `M` | `[ ]` |

Em comentário: por que uma posição do vetor fica sempre livre?

### Q27 — Expressões Balanceadas com Pilha Encadeada (Java)

Implemente uma pilha encadeada de `char` (com `Celula`, sem `Stack`). Para cada linha até FIM, diga se os parênteses `()`, colchetes `[]` e chaves `{}` estão balanceados. Os outros caracteres são ignorados. Use uma pilha nova (ou esvazie a pilha) a cada linha.

| Entrada | Saída |
|---|---|
| `([]{})` | `correta` |
| `([)]` | `incorreta` |
| `((a+b)*[c-d])` | `correta` |
| `{[}` | `incorreta` |
| `)(` | `incorreta` |
| `(()` | `incorreta` |
| `())` | `incorreta` |
| `abc` | `correta` |
| `FIM` | |

### Q28 — Pilha Encadeada com Métodos Recursivos (C)

Implemente a pilha encadeada do slide em C (`malloc`/`free`). A primeira linha tem N, e cada linha seguinte tem um comando:

- `E x` empilha;
- `D` desempilha e escreve `(R) x` (pilha vazia: `ERRO`);
- `SOMA` escreve a soma dos elementos (pilha vazia: `0`);
- `MAIOR` escreve o maior elemento (pilha vazia: `ERRO`);
- `MOSTRA` escreve os elementos **na ordem em que foram inseridos**.

`SOMA`, `MAIOR` e `MOSTRA` devem ser **recursivos**, sem laço e sem estrutura auxiliar. O ponteiro `topo` pode ser global, como no código do professor; o que não pode ficar em variável global é a resposta (a soma e o maior). Cada função recursiva recebe a célula atual como parâmetro, e uma função "casca" chama com `topo`.

| Entrada | Saída |
|---|---|
| `10` | |
| `MOSTRA` | `[ ]` |
| `E 3` | |
| `E 9` | |
| `E 4` | |
| `SOMA` | `16` |
| `MAIOR` | `9` |
| `MOSTRA` | `[ 3 9 4 ]` |
| `D` | `(R) 4` |
| `MOSTRA` | `[ 3 9 ]` |
| `SOMA` | `12` |

### Q29 — Roda de Eliminação com Fila Encadeada (C)

N pessoas, numeradas de 1 a N, estão numa fila encadeada (com célula-cabeça, `malloc`/`free`). Repita até a fila esvaziar: tire as primeiras K−1 pessoas e coloque-as de volta no fim, e então remova a próxima, que é eliminada. Cada linha da entrada tem N e K (N ≥ 1, K ≥ 1), e a entrada termina com `0 0`. Para cada caso, mostre a ordem de eliminação.

| Entrada | Saída |
|---|---|
| `5 2` | `2 4 1 5 3` |
| `7 3` | `3 6 2 7 5 1 4` |
| `4 1` | `1 2 3 4` |
| `0 0` | |

### Q30 — Lista Encadeada com Inversão (Java)

Implemente a lista simples do slide (célula-cabeça, `primeiro` e `ultimo`) no Formato A, mais o comando `INV`, que inverte a lista **sem criar células novas** (só mudando os `prox`). Lista com 0 ou 1 elemento não muda.

| Entrada | Saída |
|---|---|
| `9` | |
| `IF 1` | |
| `IF 2` | |
| `IF 3` | |
| `II 0` | |
| `INV` | |
| `RF` | `(R) 0` |
| `R* 1` | `(R) 2` |
| `IF 9` | |
| `I* 3 7` | `[ 3 1 9 7 ]` |

> O `RF` e o `IF` depois do `INV` só funcionam se o `INV` atualizar o `ultimo`.

### Q31 — Lista Dupla (C)

Implemente a lista dupla do slide (`CelulaDupla` com `ant` e `prox`) no Formato A. No fim, mostre a lista do início para o fim e depois do fim para o início (andando pelo `ant`, a partir do `ultimo`).

| Entrada | Saída |
|---|---|
| `9` | |
| `IF 4` | |
| `IF 6` | |
| `II 2` | |
| `I* 2 5` | |
| `RI` | `(R) 2` |
| `IF 8` | |
| `R* 2` | `(R) 6` |
| `RF` | `(R) 8` |
| `IF 9` | `[ 4 5 9 ]` |
| | `[ 9 5 4 ]` |

Em comentário: qual é o custo do `RF` na lista dupla? E na lista simples? Por quê?

### Q32 — Fila com Duas Pilhas (Java)

Implemente uma fila usando **apenas duas pilhas encadeadas** de `int` (as suas), no Formato B: uma pilha de entrada e uma de saída. O `I x` sempre empilha na de entrada. O `R` desempilha da de saída e, **só quando ela está vazia**, passa antes todos os elementos da entrada para a saída. `R` escreve `(R) x`, ou `VAZIA`.

| Entrada | Saída |
|---|---|
| `9` | |
| `I 1` | |
| `I 2` | |
| `I 3` | |
| `R` | `(R) 1` |
| `I 4` | |
| `R` | `(R) 2` |
| `R` | `(R) 3` |
| `R` | `(R) 4` |
| `R` | `VAZIA` |

Em comentário: qual é o custo de um `R` no pior caso? Quando ele acontece?

### Q33 — Desenhe a Lista 📝

Em cada item, desenhe as células antes e depois do trecho e responda.

**(a)** Lista simples com célula-cabeça contendo `[ 1 2 3 ]`. O que o `mostrar()` imprime depois?

```java
Celula tmp = new Celula (9);
tmp.prox = primeiro.prox.prox;
primeiro.prox.prox = tmp;
```

**(b)** Mesma lista `[ 1 2 3 ]`. O que o `mostrar()` imprime? O que acontece com as células que saíram, em Java e em C?

```java
Celula i = primeiro.prox;
primeiro.prox = i.prox.prox;
```

**(c)** Lista dupla com célula-cabeça contendo `[ 1 2 3 ]`. O que imprimem o `mostrar()` e o `mostrarInverso()`? Que linha está faltando?

```java
CelulaDupla i = primeiro.prox.prox;
i.ant.prox = i.prox;
```

### Q34 — Indução na Lista 📝

```java
int tamanho (){
    return tamanho (primeiro.prox);
}
int tamanho (Celula i){
    return (i == null) ? 0 : 1 + tamanho (i.prox);
}
```

Prove por indução que `tamanho()` retorna n para uma lista (com célula-cabeça) de n elementos. Escreva a afirmação, a base, a hipótese e o passo.

### Q35 — Matriz Encadeada: Transposta e Contorno (Java) ⭐ desafio

Implemente a matriz encadeada do slide (`Celula` com `sup`, `inf`, `esq` e `dir`; `inicio` é a posição `[0][0]`). Leia L e C (ambos ≥ 2) e depois L linhas com C inteiros. Usando **só os ponteiros** (sem vetor auxiliar), mostre:

1. a matriz transposta (desça por cada coluna com `inf`);
2. numa última linha, o contorno no sentido horário, começando em `[0][0]`.

| Entrada | Saída |
|---|---|
| `3 4` | `1 5 9` |
| `1 2 3 4` | `2 6 10` |
| `5 6 7 8` | `3 7 11` |
| `9 10 11 12` | `4 8 12` |
| | `1 2 3 4 8 12 11 10 9 5` |

---

## Nível 3 — Ordenação

### Q36 — Quicksort Passo a Passo (Java)

Implemente o Quicksort do slide (pivô = elemento do meio). Leia N e N inteiros. No fim de cada partição, mostre `esq`, `dir`, o **valor** do pivô e o vetor.

| Entrada | Saída |
|---|---|
| `7` | `esq=0 dir=6 pivo=3: 3 27 43 38 9 82 10` |
| `38 27 43 3 9 82 10` | `esq=1 dir=6 pivo=38: 3 27 10 9 38 82 43` |
| | `esq=1 dir=3 pivo=10: 3 9 10 27 38 82 43` |
| | `esq=4 dir=6 pivo=82: 3 9 10 27 38 43 82` |
| | `esq=4 dir=5 pivo=38: 3 9 10 27 38 43 82` |

Em comentário: se o pivô fosse sempre o **primeiro** elemento, que vetor de entrada cairia no pior caso? Qual seria a complexidade?

### Q37 — Mergesort Estável com Registros (C)

Crie um `struct Jogador` com `nome` (vetor de 51 `char`) e `pontos` (int ≥ 0). Leia N e N linhas `nome pontos`. Ordene com o **Mergesort** pelos pontos, em ordem **decrescente**. Jogadores com os mesmos pontos devem ficar na ordem em que foram lidos.

| Entrada | Saída |
|---|---|
| `6` | `Davi 10` |
| `Carla 8` | `Carla 8` |
| `Ana 7` | `Bruno 8` |
| `Bruno 8` | `Fabio 8` |
| `Davi 10` | `Ana 7` |
| `Eva 7` | `Eva 7` |
| `Fabio 8` | |

> Três cuidados no intercalar:
> - Como a ordem é decrescente, no empate pegue o elemento da **esquerda** (`>=`). É isso que mantém a ordem de leitura.
> - A sentinela `0x7FFFFFFF` do slide serve para ordem crescente. Aqui, use uma sentinela menor que todos (`pontos = -1`) ou controle os índices.
> - Copie os subvetores com laços `for` normais (não use `vetEsq[iEsq++] = vet[esq+iEsq]`) e dê `free` neles.

Em comentário: por que trocar o Mergesort pelo Quicksort pode mudar esta saída?

### Q38 — Heapsort Passo a Passo (Java)

Implemente o Heapsort do slide (heap a partir do índice 1, com `construir`, `reconstruir`, `hasFilho` e `getMaiorFilho`). Leia N e N inteiros. Mostre o heap depois da construção e o vetor a cada valor de `tam` na fase de ordenação.

| Entrada | Saída |
|---|---|
| `6` | `heap: 30 25 17 4 8 12` |
| `12 4 25 8 30 17` | `tam=5: 25 12 17 4 8 30` |
| | `tam=4: 17 12 8 4 25 30` |
| | `tam=3: 12 4 8 17 25 30` |
| | `tam=2: 8 4 12 17 25 30` |
| | `tam=1: 4 8 12 17 25 30` |

### Q39 — Fila de Prioridade de Atendimento (C)

Uma clínica atende sempre o paciente de **maior prioridade**. Implemente um heap de máximo (índice 1, capacidade 100) de registros `Paciente` (`nome` e `prioridade`), no Formato B. Comandos: `C nome p` (o paciente chega: entra no heap e sobe) e `A` (atende: escreve o nome de quem está na raiz e o remove; o último vai para a raiz e desce). `A` com o heap vazio escreve `VAZIA`. As prioridades são todas diferentes, e nunca há mais de 100 pacientes esperando ao mesmo tempo.

| Entrada | Saída |
|---|---|
| `9` | |
| `C Ana 3` | |
| `C Bruno 7` | |
| `C Carla 5` | |
| `A` | `Bruno` |
| `C Davi 9` | |
| `A` | `Davi` |
| `A` | `Carla` |
| `A` | `Ana` |
| `A` | `VAZIA` |

Em comentário: qual é o custo de cada `C` e de cada `A`? Quanto custaria cada um se usássemos um vetor sem ordem?

### Q40 — Os K Menores (C)

Leia N e K (1 ≤ K ≤ N) e depois N inteiros. Aplique o **Quicksort parcial** do slide (a chamada da direita só acontece se `i < k`). Mostre os K menores em ordem crescente e, na linha seguinte, o vetor inteiro como ficou.

| Entrada | Saída |
|---|---|
| `8 3` | `1 3 7` |
| `42 7 19 3 88 25 1 64` | `1 3 7 19 42 25 64 88` |

Em comentário: por que o `42 25` ficou fora de ordem? O que isso economiza?

### Q41 — Odd-Even Sequencial e Paralelo (C + OpenMP)

**(a)** Implemente o Odd-Even do slide. Leia N e N inteiros e mostre o vetor depois de cada fase `i`.

| Entrada | Saída |
|---|---|
| `6` | `fase 0: 4 9 1 7 2 8` |
| `9 4 7 1 8 2` | `fase 1: 4 1 9 2 7 8` |
| | `fase 2: 1 4 2 9 7 8` |
| | `fase 3: 1 2 4 7 9 8` |
| | `fase 4: 1 2 4 7 8 9` |
| | `fase 5: 1 2 4 7 8 9` |

**(b)** Faça uma segunda versão, paralelizando o laço das comparações de cada fase com `#pragma omp parallel for`. A saída tem que ser igual à do item (a).

Em comentário: (1) por que as comparações de uma mesma fase podem rodar ao mesmo tempo? (2) Por que uma fase só pode começar depois que a anterior terminou?

> Compilar com OpenMP. No Linux: `gcc -fopenmp arq.c -o main`. No Mac, o `gcc` é o clang da Apple e precisa do `libomp` (`brew install libomp`); o comando completo está no README de `III-ordenacao/estudos`.

### Q42 — Soma Paralela: Corrida, critical e reduction (C + OpenMP)

Preencha um vetor com os números de 1 a 1.000.000 e some todos numa variável `long long`, em três versões com `#pragma omp parallel for`:

1. sem nenhuma proteção na variável `soma`;
2. com `#pragma omp critical` na linha da soma;
3. com `reduction(+:soma)`.

Mostre os três resultados. O valor certo é `500000500000`.

Em comentário: (1) rode várias vezes: por que a versão 1 pode dar um valor errado e diferente a cada execução? (2) Por que a versão 3 é mais rápida que a 2?

### Q43 — Mergesort Paralelo com Corte (C + OpenMP) ⭐ desafio

Gere um vetor de 10.000.000 de inteiros com `srand(0)` e `rand()`. Ordene com um Mergesort paralelo usando `task` e `taskwait`. Só crie tarefas quando o trecho for maior que `LIMITE`; senão, chame a versão sequencial. A primeira chamada fica dentro de `#pragma omp parallel` + `#pragma omp single`. Confira com uma função `isOrdenado` e escreva `ORDENADO` ou `ERRO`.

No intercalar, controle os índices em vez de usar a sentinela `0x7FFFFFFF`: o `rand()` pode sortear exatamente esse valor.

Rode com 4 threads e meça com o comando `time`. Use o tempo de relógio: é o `real` no bash (Linux) e o `total` no zsh (Mac).

```bash
time OMP_NUM_THREADS=4 ./main
```

Meça a versão sequencial e a paralela com LIMITE = 1.000 e LIMITE = 100.000, três vezes cada, e use a média. Em comentário, anote os tempos, o speedup (tempo sequencial / tempo paralelo) e a eficiência (speedup / 4). Explique por que um LIMITE muito pequeno piora o tempo.

### Q44 — Recorrências e Teorema Mestre 📝

Teorema Mestre (versão do slide): se T(n) = a·T(n/b) + c·n^d, então T(n) é O(n^d) se a < b^d; O(n^d lg n) se a = b^d; e O(n^(log_b a)) se a > b^d.

1. Escreva a recorrência das comparações do Mergesort. Identifique a, b e d e aplique o teorema.
2. Faça o mesmo para a pesquisa binária.
3. O pior caso do Quicksort tem a recorrência C(n) = C(n − 1) + n, com C(1) = 0. O teorema não se aplica (por quê?). Resolva expandindo a recorrência.

### Q45 — Execute à Mão 📝

1. **Quicksort:** faça a primeira partição do vetor `50 20 80 40 60 30 70` (pivô do meio). Mostre cada troca, o vetor final, os valores finais de `i` e `j` e quais são as duas chamadas recursivas seguintes.
2. **Heap:** construa o heap de máximo inserindo `15 40 25 60 10 50`, um por vez, como no `construir` do slide. Mostre o vetor depois de cada inserção e desenhe a árvore final.
3. **Mergesort:** para um vetor de 8 elementos, desenhe a árvore de chamadas. Quantas chamadas de `mergesort` acontecem ao todo? Quantas de `intercalar`? Quantos níveis tem a árvore?

### Q46 — Fechamento 📝

1. Um programa roda em 12 s sequencialmente e em 2 s com 8 núcleos. Qual é o speedup ideal, o real e a eficiência?
2. Complete a tabela (número de comparações; para Counting e Radix, o tempo):

| Algoritmo | Melhor | Médio | Pior | Estável? | Memória extra (fora o vetor) |
|---|---|---|---|---|---|
| Seleção | | | | | |
| Inserção | | | | | |
| Bolha (com parada) | | | | | |
| Shellsort | | | | | |
| Countingsort | | | | | |
| Radixsort | | | | | |
| Quicksort | | | | | |
| Mergesort | | | | | |
| Heapsort | | | | | |

3. Qual você escolheria em cada caso? (a) vetor quase ordenado; (b) precisa ser estável e Θ(n lg n) garantido; (c) Θ(n lg n) garantido sem vetor auxiliar; (d) 1.000.000 de notas inteiras de 0 a 100.

---

## Gabarito

### Questões de papel

<details>
<summary>Q07 — Qual é a saída?</summary>

- (a) `2 2 10`. `b` é o mesmo objeto que `a` (aliasing). `c` é uma cópia, então o `mudar` altera `c.x` para 10; o `new` dentro do método só troca a variável local `p`.
- (b) `9 20 20 20`. `*p = *q + 1` faz `x = 9`; depois `p` passa a apontar para `y`, e `*p = 20` muda `y`.

</details>

<details>
<summary>Q12 — Contando operações</summary>

| | Fórmula | Θ | n = 8 | n = 10 | De onde vem |
|---|---|---|---|---|---|
| (a) | n(n−1)/2 | Θ(n²) | 28 | 45 | (n−1) + (n−2) + … + 0 |
| (b) | ⌊lg n⌋ | Θ(lg n) | 3 | 3 | divide por 2 até chegar em 1 |
| (c) | ⌊lg n⌋ + 1 | Θ(lg n) | 4 | 4 | i = 1, 2, 4, … enquanto i ≤ n |
| (d) | n − 4 (para n ≥ 4) | Θ(n) | 4 | 6 | i vai de 3 até n − 2 |
| (e) | n·⌈lg n⌉ | Θ(n lg n) | 24 | 40 | o laço de dentro faz ⌈lg n⌉ voltas |
| (f) | ⌈n/2⌉ + n·⌊n/2⌋ | Θ(n²) | 36 | 55 | os i pares fazem 1; os ímpares fazem n |

</details>

<details>
<summary>Q13 — Notações</summary>

1. (a) F; (b) V; (c) V; (d) V; (e) F; (f) V.
2. Para n ≥ 1, 5n ≤ 5n² e 1 ≤ n². Logo f(n) ≤ 3n² + 5n² + n² = 9n². Servem c = 9 e m = 1.
3. 1, lg n, √n, n, n lg n, n², n³, 2ⁿ, n!.

</details>

<details>
<summary>Q14 — Somatórios e indução</summary>

1. Na iteração i (de 0 a n−2), o laço de dentro faz n−1−i comparações. Total: (n−1) + (n−2) + … + 1 = n(n−1)/2.
2. **Base (n = 1):** 1 = 1·2/2. **Hipótese:** 1 + … + k = k(k+1)/2. **Passo:** 1 + … + k + (k+1) = k(k+1)/2 + (k+1) = (k+1)(k+2)/2, que é a fórmula para k+1.

</details>

<details>
<summary>Q15 — Melhor e pior caso</summary>

1. Melhor caso: n−1 comparações, quando todo elemento é maior que o máximo atual (vetor estritamente crescente). Ex.: `1 2 3 4 5`.
2. Pior caso: 2(n−1), quando o primeiro `if` falha sempre, ou seja, quando `v[0]` já é o maior. Ex.: `5 4 3 2 1` (ou `5 1 2 3 4`).
3. Sempre 2(n−1).

> Este código não é igual ao MaxMin do slide, que compara os dois primeiros antes do laço; por isso os números do slide são outros.

</details>

<details>
<summary>Q18 — Seleção no papel</summary>

`10 29 14 37 13` → `10 13 14 37 29` → `10 13 14 37 29` → `10 13 14 29 37`.

</details>

<details>
<summary>Q23 — Radixsort</summary>

- Unidades: `720 355 436 457 657 329 839`
- Dezenas: `720 329 436 839 355 457 657`
- Centenas: `329 355 436 457 657 720 839`

Precisa ser estável porque cada passada tem que preservar a ordem deixada pelos dígitos anteriores entre os números com o mesmo dígito atual.

</details>

<details>
<summary>Q24 — Limite inferior</summary>

1. No mínimo n! folhas (uma para cada permutação): pelo menos 6 para n = 3 e pelo menos 24 para n = 4.
2. ⌈lg n!⌉: 3 e 5. É o número mínimo de comparações no pior caso.
3. Θ(n + k). Ele não compara elementos (usa o valor como índice), então não é modelado pela árvore de decisão.

</details>

<details>
<summary>Q33 — Desenhe a lista</summary>

- (a) `[ 1 9 2 3 ]`: a célula nova entra depois do 1.
- (b) `[ 3 ]`: a cabeça passa a apontar direto para o 3, e o `ultimo` continua certo. As células 1 e 2 ficam inalcançáveis: em Java o coletor de lixo recolhe; em C é vazamento de memória, porque faltou o `free`.
- (c) `mostrar()` imprime `[ 1 3 ]`, mas `mostrarInverso()` imprime `[ 3 2 1 ]`, porque o `ant` do 3 ainda aponta para o 2. Falta `i.prox.ant = i.ant;`.

</details>

<details>
<summary>Q34 — Indução</summary>

- **Afirmação:** para todo n ≥ 0, `tamanho(c)` retorna n quando `c` é o começo de uma sequência de n células terminada em `null`.
- **Base (n = 0):** `c == null`, e o método retorna 0.
- **Hipótese:** vale para uma sequência de k células.
- **Passo (k + 1):** `c != null`, então o método retorna `1 + tamanho(c.prox)`. `c.prox` começa uma sequência de k células, e pela hipótese `tamanho(c.prox)` = k. Logo retorna k + 1.
- Como `tamanho()` chama com `primeiro.prox` (pula a célula-cabeça), uma lista de n elementos retorna n.

</details>

<details>
<summary>Q44 — Recorrências</summary>

1. C(n) = 2C(n/2) + n. a = 2, b = 2, d = 1. Como a = b^d, é O(n lg n).
2. C(n) = C(n/2) + 1. a = 1, b = 2, d = 0. Como a = b^d (1 = 2⁰), é O(n⁰ lg n) = O(lg n).
3. O teorema exige o problema dividido por b (n/b); aqui ele só diminui 1. Expandindo: C(n) = n + (n−1) + … + 2 + C(1) = n(n+1)/2 − 1, que é Θ(n²).

</details>

<details>
<summary>Q45 — Execute à mão</summary>

1. Pivô = 40. Troca 50 ↔ 30: `30 20 80 40 60 50 70`. Troca 80 ↔ 40: `30 20 40 80 60 50 70`. Termina com i = 3 e j = 2. Próximas chamadas: `(0, 2)` e `(3, 6)`.
2. `15` → `40 15` → `40 15 25` → `60 40 25 15` → `60 40 25 15 10` → `60 40 50 15 10 25`. Árvore: 60 na raiz; filhos 40 e 50; filhos do 40: 15 e 10; filho do 50: 25.
3. 15 chamadas de `mergesort` (8 + 4 + 2 + 1), 7 de `intercalar` e 3 níveis de divisão (lg 8), ou 4 níveis de nós contando as folhas.

</details>

<details>
<summary>Q46 — Fechamento</summary>

1. Speedup ideal = 8. Speedup real = 12 / 2 = 6. Eficiência = 6 / 8 = 0,75 (75%).
2. Tabela:

| Algoritmo | Melhor | Médio | Pior | Estável? | Memória extra |
|---|---|---|---|---|---|
| Seleção | Θ(n²) | Θ(n²) | Θ(n²) | não | Θ(1) |
| Inserção | Θ(n) | Θ(n²) | Θ(n²) | sim | Θ(1) |
| Bolha (com parada) | Θ(n) | Θ(n²) | Θ(n²) | sim | Θ(1) |
| Shellsort | ≈ O(n lg n) | ≈ Θ(n^1,25) | depende da sequência de h | não | Θ(1) |
| Countingsort | Θ(n + k) | Θ(n + k) | Θ(n + k) | sim | Θ(n + k) |
| Radixsort | Θ(d(n + k)) | Θ(d(n + k)) | Θ(d(n + k)) | sim | Θ(n + k) |
| Quicksort | Θ(n lg n) | Θ(n lg n) | Θ(n²) | não | só a pilha de recursão |
| Mergesort | Θ(n lg n) | Θ(n lg n) | Θ(n lg n) | sim | Θ(n) |
| Heapsort | Θ(n lg n) | Θ(n lg n) | Θ(n lg n) | não | Θ(1) |

3. (a) Inserção; (b) Mergesort; (c) Heapsort; (d) Countingsort.

</details>

### Respostas das perguntas "Em comentário"

<details>
<summary>Nível 0 e Nível 1</summary>

- **Q02:** na tabela ASCII todas as maiúsculas (65 a 90) vêm antes das minúsculas (97 a 122).
- **Q05:** b + 1 chamadas (uma para cada valor de b até 0). Θ(b).
- **Q17:** no máximo ⌊lg n⌋ + 1 voltas: 3 para n = 7 e 20 para n = 1.000.000.
- **Q18:** (1) na 2ª iteração o menor do resto (15) já está na posição certa, e ele é trocado com ele mesmo. (2) 3(n − 1), sempre: uma troca por iteração.
- **Q20:** (1) com a parada, n − 1 (uma passada num vetor já ordenado); sem a parada, sempre n(n − 1)/2. (2) Nesta Bolha o menor sobe até o início numa única passada, mas um elemento grande só desce uma posição por passada. O 1 no fim sobe de uma vez; o 6 no início precisa de 5 passadas para chegar ao fim.
- **Q22:** garante a estabilidade (valores iguais mantêm a ordem de entrada). Com inteiros soltos não dá para ver; faz diferença quando o valor é a chave de um registro, e é o que o Radixsort exige.

</details>

<details>
<summary>Nível 2 e Nível 3</summary>

- **Q26:** para distinguir fila cheia de fila vazia. Sem a posição livre, nas duas situações `primeiro == ultimo`.
- **Q31:** Θ(1) na dupla, porque o `ultimo.ant` dá o penúltimo direto. Θ(n) na simples, porque é preciso andar desde o início para achar o penúltimo.
- **Q32:** Θ(n), quando a pilha de saída está vazia e os n elementos da entrada são transferidos. Depois disso, os próximos `R` custam Θ(1), porque cada elemento é transferido uma única vez.
- **Q36:** um vetor já ordenado (crescente ou decrescente): cada partição separa só um elemento. Θ(n²).
- **Q37:** o Quicksort não é estável: as trocas a distância podem inverter jogadores com os mesmos pontos.
- **Q39:** Θ(lg n) cada um (a altura do heap). Num vetor sem ordem, a chegada é Θ(1) e o atendimento é Θ(n), porque é preciso procurar o maior.
- **Q40:** o lado direito daquela partição só tem posições ≥ K, então o algoritmo não desce nele. Economiza as chamadas recursivas sobre a parte do vetor que não interessa.
- **Q41:** (1) numa fase, cada comparação mexe num par (j, j+1) diferente, e os pares não se sobrepõem. (2) A fase seguinte usa pares deslocados em uma posição, que dependem do resultado da fase anterior.
- **Q42:** (1) `soma += v[i]` é ler, somar e gravar; duas threads podem ler o mesmo valor antigo, e uma das somas se perde (condição de corrida). (2) No `critical` as threads fazem fila a cada soma; no `reduction` cada thread soma numa cópia própria e só junta no fim.
- **Q43:** criar e agendar uma tarefa tem custo. Com LIMITE pequeno há milhões de tarefas minúsculas, e esse custo supera o ganho do paralelismo.

</details>
