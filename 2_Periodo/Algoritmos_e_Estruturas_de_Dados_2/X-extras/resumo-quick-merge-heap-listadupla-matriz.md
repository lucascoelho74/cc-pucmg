# Resumo: Quicksort, Mergesort, Heapsort, Lista Dupla e Matriz

> Baseado só nos slides: Unidade III (T1 Quicksort, T2 Mergesort, T3 Heapsort) e Unidade II (T5 Listas Encadeadas, T99 Matriz Encadeada).
> O código abaixo é o **do professor**, que é a versão para escrever na prova. Feito com IA (Claude) como apoio ao estudo.

## Tabela de bolso (os 3 algoritmos de ordenação)

| | Quicksort | Mergesort | Heapsort |
|---|---|---|---|
| Ideia em 1 linha | escolhe pivô, joga menores à esquerda e maiores à direita | divide até sobrar 1, depois intercala | monta heap máximo, troca a raiz com o último |
| Técnica | dividir para conquistar | dividir para conquistar | seleção (com heap) |
| Comparações: melhor | Θ(n lg n) | Θ(n lg n) | Θ(n lg n) |
| Comparações: médio | Θ(n lg n) | Θ(n lg n) | Θ(n lg n) |
| Comparações: pior | **Θ(n²)** | Θ(n lg n) | Θ(n lg n) |
| Movimentações | melhor O(n), pior O(n lg n) | Θ(n lg n) (2n por nível) | Θ(n lg n) |
| Memória extra | slide não fala | **sim**: não é *in-place* | slide não fala |

Lista Dupla e Matriz não ordenam nada: são **estruturas** (Unidade II). Estão no fim.

---

## 1. Quicksort (T1)

**Em 1 frase:** escolhe um pivô, particiona o vetor em "≤ pivô" e "≥ pivô" e ordena cada parte recursivamente. **Não precisa juntar** as partes depois.

- Hoare propôs em 1960 (publicou em 1962). Um dos mais usados na prática.

### Partição (passo a passo)

1. Pivô = `vet[(esq+dir)/2]` (elemento do meio).
2. Anda `i` da esquerda **enquanto** `vet[i] < pivô`.
3. Anda `j` da direita **enquanto** `vet[j] > pivô`.
4. Se `i <= j`: troca `vet[i]` com `vet[j]`, depois `i++` e `j--`.
5. Repete 2–4 enquanto `i <= j`.

Resultado: `vet[esq..j]` ≤ pivô e `vet[i..dir]` ≥ pivô.

### Código do slide

```c
void quicksort(int esq, int dir) {      // 1ª chamada: quicksort(0, n-1)
    int i = esq, j = dir, pivo = vet[(esq+dir)/2];
    while (i <= j) {
        while (vet[i] < pivo) i++;
        while (vet[j] > pivo) j--;
        if (i <= j) { swap(i, j); i++; j--; }
    }
    if (esq < j) quicksort(esq, j);
    if (i < dir) quicksort(i, dir);
}
```

### Exemplo do slide (1ª partição)

```
antes:  0 1 5 3 15 16 9 10 4 3 30 5 20 48 71 82    pivô = vet[7] = 10
depois: 0 1 5 3  5  3 9  4 10 16 30 15 20 48 71 82  j = 7, i = 8
```

Depois chama `quicksort(0, 7)` (novo pivô `vet[3]` = 3) e `quicksort(8, 15)`.

### Complexidade

**Comparações**

| Caso | Quando acontece | Conta | Resultado |
|---|---|---|---|
| Melhor | cada partição divide **na metade** | `C(n) = 2C(n/2) + n`, `C(1) = 0` | Θ(n lg n) |
| Médio | partições razoáveis (altura ~log₄/₃ n) | — | Θ(n lg n) |
| Pior | pivô é sempre o **maior ou o menor** (elimina 1 por vez) | `n + (n-1) + … + 1 = n(n+1)/2` | **Θ(n²)** |

Teorema Mestre (Rosen): `C(n) = a·C(n/b) + c·n^d`
- `a < b^d` → O(n^d)
- `a = b^d` → O(n^d log n) ← melhor caso do Quick: a = 2, b = 2, d = 1
- `a > b^d` → O(n^(log_b a))

**Trocas por partição** (cada troca = 3 movimentações)
- Máximo: ⌈n/2⌉ trocas (os `while` internos são sempre falsos).
- Mínimo: no máximo 1 troca (os índices andam até se cruzar).

**Movimentações**
- Melhor: `M(n) = 2M(n/2) + c` → a = 2 > b^d = 2⁰ → **O(n)**.
- "Pior caso aparente": `M(n) = M(n-1) + 3⌈n/2⌉` daria O(n²), **mas é impossível**: partição muito desbalanceada não tem pares suficientes para trocar.
- Pior real: cada partição faz no máximo m+1 trocas (m = tamanho do menor lado, m ≤ n/2). Um elemento só pode cair no lado menor lg n vezes → **O(n lg n)**.

### Escolha do pivô

| Estratégia | Veredito do slide |
|---|---|
| Mediana | pivô perfeito (50% / 50%), mas achar a mediana depende de ordenar ("ovo ou galinha") |
| Média ou moda | custo extra, não compensa |
| Informação privilegiada | se conhece a distribuição dos dados, usa estatística |
| Primeiro ou último | **ruim**: vetor ordenado ou invertido gera o pior caso |
| Elemento do meio | simples e evita o pior caso em ordenado/invertido (é o do código) |
| Aleatório | chance constante de dividir entre ¼ e ¾ → tempo esperado Θ(n lg n) |
| Mediana de três | mediana entre primeiro, meio e último; vale mais em subvetores grandes |

---

## 2. Mergesort (T2)

**Em 1 frase:** divide o vetor ao meio até sobrar 1 elemento e depois **intercala** (merge) os pedaços ordenados, dois a dois.

- Dividir para conquistar, recursivo.
- **Não é in-place**: usa memória adicional (in-place = memória extra constante, independente de n).

### Exemplo do slide

```
8 3 6 1 5 4 2 7
[8 3 6 1]        [5 4 2 7]          dividir
[8 3] [6 1]      [5 4] [2 7]
[3 8] [1 6]      [4 5] [2 7]        intercalar
[1 3 6 8]        [2 4 5 7]
[1 2 3 4 5 6 7 8]
```

Intercalação sozinha: `[1 2 3 4 9]` + `[3 5 6 7 8]` → `[1 2 3 3 4 5 6 7 8 9]` (pega sempre o menor da frente de cada lado).

### Código do slide

```c
void mergesort(int esq, int dir) {
    if (esq < dir) {
        int meio = (esq + dir) / 2;
        mergesort(esq, meio);
        mergesort(meio + 1, dir);
        intercalar(esq, meio, dir);
    }
}

void intercalar(int esq, int meio, int dir) {
    int nEsq = (meio+1) - esq;
    int nDir = dir - meio;
    int* vetEsq = (int*) malloc((nEsq+1) * sizeof(int));
    int* vetDir = (int*) malloc((nDir+1) * sizeof(int));
    vetEsq[nEsq] = vetDir[nDir] = 0x7FFFFFFF;         // sentinela: maior que todos
    int iEsq, iDir, i;
    for (iEsq = 0; iEsq < nEsq; iEsq++) vetEsq[iEsq] = vet[esq+iEsq];
    for (iDir = 0; iDir < nDir; iDir++) vetDir[iDir] = vet[(meio+1)+iDir];
    for (iEsq = iDir = 0, i = esq; i <= dir; i++) {
        vet[i] = (vetEsq[iEsq] <= vetDir[iDir]) ? vetEsq[iEsq++] : vetDir[iDir++];
    }
}
```

- **Sentinela** `0x7FFFFFFF`: quando um lado acaba, a sentinela dele perde todas as comparações, então o outro lado é copiado sem precisar de `if`. Por isso os vetores têm tamanho `n+1`.
- ⚠️ Um slide escreve a cópia como `vetEsq[iEsq++] = vet[esq+iEsq]` (tudo numa linha). Isso é **bug** (em C é comportamento indefinido). Use os laços separados acima, que são do próprio slide de movimentações.

### Complexidade

- **Comparações:** cada intercalação faz Θ(n). `C(n) = 2C(n/2) + Θ(n)`, `C(1) = 0` → a = b^d (2 = 2¹) → **Θ(n lg n)**.
- **Movimentações:** cada elemento move 2 vezes por intercalação (vetor → subvetor → vetor). `M(n) = 2M(n/2) + 2n` → **Θ(n lg n)**.
- O slide não separa melhor e pior caso: é sempre n lg n.

### Prova de corretude (duas partes)

| | Lema: intercalação | Teorema: Mergesort |
|---|---|---|
| Tipo de indução | **simples**, sobre k elementos intercalados | **forte**, sobre o tamanho n ≥ 1 |
| Proposição | L(k): após k iterações, `vet[esq..esq+k-1]` tem, em ordem, os k menores | P(n): o Mergesort ordena vetores de tamanho n |
| Base | k = 0: nada intercalado, vale | n = 1: um elemento já está ordenado |
| Hipótese | L(k) vale | P(j) vale para **todo** 1 ≤ j ≤ k |
| Passo | o próximo menor é `x = min(vetEsq[iEsq], vetDir[iDir])`; ele entra na próxima posição → L(k+1) | divide em tamanhos a e b (1 ≤ a, b ≤ k); pela HI os dois saem ordenados; pelo Lema a intercalação dá o vetor ordenado → P(k+1) |

**Por que indução forte no Teorema?** Um vetor de tamanho k+1 chama a recursão em tamanhos a e b, que **não são necessariamente k**. Saber só P(k) não basta.

---

## 3. Heapsort (T3)

**Em 1 frase:** organiza o vetor como um **heap máximo** (maior na raiz), troca a raiz com a última posição, diminui o heap e reconstrói. Repete.

- É uma ordenação **por seleção**, só que acha o maior de forma eficiente usando o heap.

### Conceitos de árvore que caem

- **Raiz:** nó do nível 0. **Folha:** nó sem filhos. **Nó interno:** nó com filhos.
- **Altura (h):** número de arestas da raiz até a folha mais distante.
- **Árvore binária:** cada nó tem no máximo 2 filhos.
- **Heap (mínimo):** cada nó ≤ seus filhos, a raiz tem o menor.
- **Heap máximo:** cada nó ≥ seus filhos, a raiz tem o maior. **Daqui em diante, "heap" = heap máximo.**
- Formato do heap: penúltimo nível completo, folhas do último nível o mais à esquerda possível.

### Heap no vetor

| | Índice a partir de **1** (o do slide) | Índice a partir de 0 |
|---|---|---|
| Raiz | `vet[1]` | `vet[0]` |
| Pai de `i` | `vet[i/2]` | `vet[(i-1)/2]` |
| Filhos de `i` | `vet[2i]` e `vet[2i+1]` | `vet[2i+1]` e `vet[2i+2]` |
| É folha se | `i > ⌊n/2⌋` | `i ≥ ⌊n/2⌋` |

Exemplo do slide: `16 14 10 13 11 8 9 7 1 5` (posições 1 a 10).

### Inserir (sobe) e remover (desce)

**Inserir:**
1. Coloca o novo na próxima folha livre.
2. Enquanto for maior que o pai, troca com o pai.

**Remover a raiz:**
1. Guarda a raiz.
2. Coloca a última folha na raiz e apaga a última folha.
3. Enquanto for menor que algum filho, troca com o **maior filho**.

Exemplo do slide (remover 16 de `16 14 10 13 11 8 9 7 1 5`): o 5 vai para a raiz e desce trocando com 14, 13 e 7 → `14 13 10 7 11 8 9 5 1`.

### Código do slide

```c
void heapsort() {
    for (int tam = 2; tam <= n; tam++) {      // construção: insere um por um
        construir(tam);
    }
    int tam = n;
    while (tam > 1) {                         // ordenação
        swap(1, tam--);
        reconstruir(tam);
    }
}

void construir(int tam) {                     // sobe o vet[tam]
    for (int i = tam; i > 1 && vet[i] > vet[i/2]; i /= 2) {
        swap(i, i/2);
    }
}

void reconstruir(int tam) {                   // desce o vet[1]
    int i = 1;
    while (hasFilho(i, tam) == true) {
        int filho = getMaiorFilho(i, tam);
        if (vet[i] < vet[filho]) {
            swap(i, filho);
            i = filho;
        } else {
            i = tam;                          // encerra
        }
    }
}

boolean hasFilho(int i, int tam) {
    return (i <= (tam/2));
}

int getMaiorFilho(int i, int tam) {
    int filho;
    if (2*i == tam || vet[2*i] > vet[2*i + 1]) {   // 2*i == tam: só tem filho esquerdo
        filho = 2*i;
    } else {
        filho = 2*i + 1;
    }
    return filho;
}
```

(No slide, `getMaiorFilho` também lança exceção se `hasFilho` for falso.)

Exemplo do slide: `101 115 30 63 47 20` → heap `115 101 30 63 47 20` → ordenado `20 30 47 63 101 115`.

### Complexidade

A altura do heap é Θ(lg n). Cada inserção ou reconstrução percorre no máximo um ramo: Θ(lg n). Cada troca = 3 movimentações.

| | Pior caso | Melhor caso |
|---|---|---|
| Comparações | (n-1)·Θ(lg n) + (n-1)·Θ(lg n) = **Θ(n lg n)** | inserções fazem 1 comparação cada, mas as remoções continuam Θ(lg n) → **Θ(n lg n)** |
| Movimentações | 3(n-1)·Θ(lg n) + 3(n-1)·Θ(lg n) + 3(n-1) = **Θ(n lg n)** | inserções sem troca + 3(n-1) trocas da raiz + reconstruções Θ(lg n) → **Θ(n lg n)** |

- O melhor caso **não melhora** porque toda remoção leva uma folha para a raiz, e ela desce quase a árvore toda.
- O slide constrói o heap por inserções: Θ(n lg n). O Cormen constrói em Θ(n). Nos dois, o Heapsort continua Θ(n lg n) por causa das n-1 remoções.
- ER 13: custo da construção = Σ lg i = lg(n!) ≈ n lg n − lg(e)·n + ½·lg(2πn) = Θ(n lg n) (Stirling).

### Exercícios resolvidos do slide que podem cair

```c
// ER 5: mostra vet[i] e todos os ancestrais (i = 10 → 5 11 14 16)
void metodo(int i) {
    for ( ; i >= 1; i /= 2) printf("%i ", vet[i]);
}
```

- ER 6 (inserir o (k+1)-ésimo) é o próprio `construir(k+1)`.
- ER 7 (união de heaps): copia o heap1 para a resposta e insere cada elemento do heap2 chamando `construir`. ⚠️ O slide copia com `resp[i++] = heap1[i]`, que é bug: use `for (int i = 1; i <= tamHeap1; i++) resp[i] = heap1[i];`.

---

## 4. Lista Dupla (T5)

**Em 1 frase:** lista encadeada em que cada célula aponta para a **próxima** (`prox`) **e para a anterior** (`ant`), então dá para andar nos dois sentidos.

- **Por que existe:** na lista simples, `removerFim` precisa andar até a penúltima célula: Θ(n). Na dupla, `ultimo.ant` já é a penúltima: Θ(1).
- Também tem **nó cabeça** (`primeiro` não guarda dado). O 1º elemento real é `primeiro.prox`.

### Estrutura

```java
class CelulaDupla {
    public int elemento;
    public CelulaDupla prox, ant;
    public CelulaDupla() { this(0); }
    public CelulaDupla(int x) {
        this.elemento = x;
        this.prox = this.ant = null;
    }
}

class ListaDupla {
    private CelulaDupla primeiro, ultimo;
    public ListaDupla() {
        primeiro = new CelulaDupla();     // nó cabeça
        ultimo = primeiro;                // vazia: primeiro == ultimo
    }
}
```

### Operações (o que muda em relação à simples está marcado)

```java
public void inserirInicio(int x) {
    CelulaDupla tmp = new CelulaDupla(x);
    tmp.ant = primeiro;                   // novo
    tmp.prox = primeiro.prox;
    primeiro.prox = tmp;
    if (primeiro == ultimo) {
        ultimo = tmp;
    } else {
        tmp.prox.ant = tmp;               // novo
    }
    tmp = null;
}

public void inserirFim(int x) {
    ultimo.prox = new CelulaDupla(x);
    ultimo.prox.ant = ultimo;             // novo
    ultimo = ultimo.prox;
}

public void inserir(int x, int pos) throws Exception {
    int tamanho = tamanho();
    if (pos < 0 || pos > tamanho) {
        throw new Exception("Erro!");
    } else if (pos == 0) {
        inserirInicio(x);
    } else if (pos == tamanho) {
        inserirFim(x);
    } else {
        CelulaDupla i = primeiro;
        for (int j = 0; j < pos; j++, i = i.prox);   // para ANTES da posição
        CelulaDupla tmp = new CelulaDupla(x);
        tmp.ant = i;
        tmp.prox = i.prox;
        tmp.ant.prox = tmp.prox.ant = tmp;
        tmp = i = null;
    }
}

public int removerInicio() throws Exception {
    if (primeiro == ultimo) throw new Exception("Erro!");
    CelulaDupla tmp = primeiro;
    primeiro = primeiro.prox;             // a 1ª célula útil vira o novo nó cabeça
    int elemento = primeiro.elemento;
    tmp.prox = primeiro.ant = null;
    tmp = null;
    return elemento;
}

public int removerFim() throws Exception {    // Θ(1): não precisa do for
    if (primeiro == ultimo) throw new Exception("Erro!");
    int elemento = ultimo.elemento;
    ultimo = ultimo.ant;
    ultimo.prox.ant = null;
    ultimo.prox = null;
    return elemento;
}

public int remover(int pos) throws Exception {
    int elemento, tamanho = tamanho();
    if (primeiro == ultimo) {
        throw new Exception("Erro!");
    } else if (pos < 0 || pos >= tamanho) {
        throw new Exception("Erro!");
    } else if (pos == 0) {
        elemento = removerInicio();
    } else if (pos == tamanho - 1) {
        elemento = removerFim();
    } else {
        CelulaDupla i = primeiro;
        for (int j = 0; j <= pos; j++, i = i.prox);  // <= : para EM CIMA da célula
        i.ant.prox = i.prox;
        i.prox.ant = i.ant;
        elemento = i.elemento;
        i.prox = i.ant = null;
        i = null;
    }
    return elemento;
}
```

**Pegadinhas:**
1. `removerInicio` não apaga a célula do elemento: apaga o nó cabeça antigo, e a célula do elemento vira a cabeça nova.
2. `remover(pos)` da dupla usa `j <= pos` (para na própria célula). A simples usa `j < pos` (para na anterior), porque sem `ant` ela precisa estar antes.

Mostrar (código do professor em `professor/java/listadupla/`):

```java
for (CelulaDupla i = primeiro.prox; i != null; i = i.prox)  // mostrar
for (CelulaDupla i = ultimo; i != primeiro; i = i.ant)      // mostrarInverso
```

### Em C: o que muda

| Java | C |
|---|---|
| referência | ponteiro |
| `.` | `->` |
| `new` | `novaCelula` (por dentro usa `malloc`) |
| `null` | `NULL` |
| coleta de lixo automática | `free` |

```c
typedef struct CelulaDupla {
    int elemento;
    struct CelulaDupla *prox, *ant;
} CelulaDupla;

CelulaDupla *novaCelula(int elemento) {
    CelulaDupla *nova = (CelulaDupla*) malloc(sizeof(CelulaDupla));
    nova->elemento = elemento;
    nova->prox = nova->ant = NULL;
    return nova;
}

void start() {
    primeiro = novaCelula(-1);
    ultimo = primeiro;
}
```

Erros em C usam `errx(1, "Erro!")`. Toda remoção dá `free` na célula que saiu.

### Complexidade

| Operação | Sequencial | Simples | Dupla |
|---|---|---|---|
| Inserir no início | Θ(n) | Θ(1) | Θ(1) |
| Inserir no fim | Θ(1) | Θ(1) | Θ(1) |
| Inserir em posição qualquer | Θ(n) | Θ(n) | Θ(n) |
| Remover no início | Θ(n) | Θ(1) | Θ(1) |
| Remover no fim | Θ(1) | **Θ(n)** | **Θ(1)** |
| Remover em posição qualquer | Θ(n) | Θ(n) | Θ(n) |
| Acessar a i-ésima posição | Θ(1) | Θ(n) | Θ(n) |

**Simples × Dupla:** a dupla gasta mais memória (2 ponteiros por célula) e ganha percurso nos dois sentidos. Ela não substitui a simples.

**Use a dupla quando:** precisa andar para frente e para trás, ou insere/remove muito perto do fim, e memória não é problema.

### Exercícios resolvidos

```java
// ER 1: inverter a lista dupla → Θ(n)
void inverte() {
    CelulaDupla i = primeiro.prox, j = ultimo;
    while (i != j && j.prox != i) {       // i != j: tamanho ímpar; j.prox != i: par
        int tmp = i.elemento;
        i.elemento = j.elemento;
        j.elemento = tmp;
        i = i.prox;
        j = j.ant;
    }
}

// ER 3: tamanho (sem contar o nó cabeça)
int tamanho() {
    int resp = 0;
    for (Celula i = primeiro.prox; i != null; resp++, i = i.prox);
    return resp;
}
```

ER 2: o mesmo `inverte` na lista **simples** custa **Θ(n²)**, porque sem `ant` cada passo precisa de um `for` para achar a célula anterior a `j`.

<details>
<summary>Teste rápido do slide: <code>ultimo = ultimo.prox</code> pode virar <code>ultimo = ultimo.prox.ant.prox.ant.prox</code>?</summary>

Sim. Depois de `ultimo.prox.ant = ultimo`, ir para `.prox` e voltar com `.ant` sempre cai no mesmo `ultimo`. A expressão termina em `.prox`, que é a célula nova.
</details>

---

## 5. Matriz Encadeada (T99, slide "Aplicação Prática")

**Em 1 frase:** cada posição da matriz é uma célula com o número e **4 ponteiros** (`sup`, `inf`, `esq`, `dir`). Não existe `m[i][j]`: você chega numa posição **andando** a partir de `inicio`.

- **Não tem nó cabeça:** `inicio` já é a posição [0][0].
- Cada linha é uma lista dupla (`esq`/`dir`) e cada coluna também (`sup`/`inf`). As bordas apontam para `null`.

```
inicio
  ↓
 a00 ⇄ a01 ⇄ a02 → null      ⇄ = esq / dir
  ⇅     ⇅     ⇅               ⇅ = sup / inf
 a10 ⇄ a11 ⇄ a12
  ⇅     ⇅     ⇅
 a20 ⇄ a21 ⇄ a22
```

### Estrutura

```java
class Celula {
    public int elemento;
    public Celula inf, sup, esq, dir;
    public Celula() { this(0); }
    public Celula(int elemento) { this(elemento, null, null, null, null); }
    public Celula(int elemento, Celula inf, Celula sup, Celula esq, Celula dir) {
        this.elemento = elemento;
        this.inf = inf; this.sup = sup; this.esq = esq; this.dir = dir;
    }
}

class Matriz {
    private Celula inicio;
    private int linha, coluna;
}
```

### Construtor (a parte mais difícil)

1. Cria `inicio`.
2. Cria o resto da **1ª linha** ligando `dir`/`esq`.
3. Para cada linha nova: cria a 1ª célula embaixo de `i` e depois cada célula à direita, ligando também com a célula de **cima** (`acima`).

```java
public Matriz(int linha, int coluna) {
    this.linha = linha;
    this.coluna = coluna;
    inicio = new Celula();
    Celula i = inicio;                          // 1ª linha
    for (int j = 1; j < coluna; j++) {
        i.dir = new Celula();
        i.dir.esq = i;
        i = i.dir;
    }
    i = inicio;                                 // demais linhas
    for (int l = 1; l < linha; l++) {
        i.inf = new Celula();                   // 1ª célula da nova linha
        i.inf.sup = i;
        Celula atual = i.inf;
        Celula acima = i;
        for (int c = 1; c < coluna; c++) {      // resto da linha
            atual.dir = new Celula();
            atual.dir.esq = atual;
            acima = acima.dir;
            acima.inf = atual.dir;
            atual.dir.sup = acima;
            atual = atual.dir;
        }
        i = i.inf;
    }
}
```

### Métodos do slide

```java
boolean isQuadrada() {
    return (linha == coluna);
}

public void mostrar() {                                     // linha por linha
    for (Celula i = inicio; i != null; i = i.inf) {
        for (Celula j = i; j != null; j = j.dir) {
            System.out.print(j.elemento + " ");
        }
        System.out.println();
    }
}

public void mostrarDiagonalPrincipal() {                    // desce e vai para a direita
    if (isQuadrada() == true) {
        for (Celula i = inicio; i != null; i = (i.inf != null) ? i.inf.dir : null) {
            System.out.print(i.elemento + " ");
        }
    }
    System.out.println();
}

public void mostrarDiagonalSecundaria() {                   // começa no fim da 1ª linha, desce e vai para a esquerda
    if (isQuadrada() == true) {
        Celula inicioD;
        for (inicioD = inicio; inicioD.dir != null; inicioD = inicioD.dir);
        for (Celula i = inicioD; i != null; i = (i.inf != null) ? i.inf.esq : null) {
            System.out.print(i.elemento + " ");
        }
    }
    System.out.println();
}

public Matriz soma(Matriz m) {                              // só se as dimensões forem iguais
    Matriz resp = null;
    if (this.linha == m.linha && this.coluna == m.coluna) {
        resp = new Matriz(this.linha, this.coluna);
        for (Celula aL = this.inicio, bL = m.inicio, cL = resp.inicio; aL != null;
             aL = aL.inf, bL = bL.inf, cL = cL.inf) {
            for (Celula a = aL, b = bL, c = cL; a != null; a = a.dir, b = b.dir, c = c.dir) {
                c.elemento = a.elemento + b.elemento;
            }
        }
    }
    return resp;
}

public Matriz multiplicacao(Matriz m) {                     // só se colunas de A == linhas de B
    Matriz resp = null;
    if (this.coluna == m.linha) {
        resp = new Matriz(this.linha, m.coluna);
        for (Celula aL = this.inicio, cL = resp.inicio; aL != null; aL = aL.inf, cL = cL.inf) {
            for (Celula bC = m.inicio, c = cL; bC != null; bC = bC.dir, c = c.dir) {
                for (Celula a = aL, b = bC; a != null; a = a.dir, b = b.inf) {
                    c.elemento += a.elemento * b.elemento;  // linha de A anda dir, coluna de B anda inf
                }
            }
        }
    }
    return resp;
}
```

**Pegadinhas:**
1. Diagonal: o passo é `i.inf.dir` (principal) ou `i.inf.esq` (secundária). O ternário evita `NullPointerException` na última linha.
2. Soma e multiplicação **retornam `null`** quando as dimensões não batem.
3. Na multiplicação, o resultado tem `this.linha` × `m.coluna`.

> A TP3 Q9 pede praticamente esta classe. Estude por aqui, mas escreva a sua do zero (regra de IA no [README raiz](../README.md#-uso-de-ia-regra-da-disciplina)).
