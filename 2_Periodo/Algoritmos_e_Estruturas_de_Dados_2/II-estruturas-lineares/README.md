# Unidade II — Estruturas de Dados Lineares

> Listas, pilhas e filas, primeiro em vetor (sequenciais) e depois com células ligadas por ponteiros (encadeadas). Fecha com provas por indução e matriz encadeada.
> Os slides do Plano atual estão em [slides/](slides/). O código do professor (sequenciais e encadeadas, em Java e C) está em [professor/](professor/). Em [estudos/](estudos/README.md) há um arquivo simples por estrutura, na versão do professor, com a teoria resumida no README de lá (feito com IA: declaração no [README raiz](../README.md#-uso-de-ia-regra-da-disciplina)).

## Ordem de estudo

| # | Tópico | Slide | Código do professor | Estudos | Pratique |
|---|---|---|---|---|---|
| T1 | Listas, Pilhas e Filas Sequenciais | [PDF](<slides/Tópico 1 - Listas, Pilhas e Filas Lineares Sequenciais.pdf>) | [professor/sequenciais/](professor/sequenciais/) (Lista, ListaOrdenada, Fila circular, Fila2Pilha; Java e C) | [ListaSequencial.java](estudos/ListaSequencial.java) · [FilaCircular.java](estudos/FilaCircular.java) | [lista02](../atividades/listas/lista02.pdf) · [Oficina 2 (Rodada 1)](../atividades/oficinas/Rodada1/Oficina2/) · TP2 [Q09](../atividades/tps/tp2/Q09/) (lista, Java) e [Q10](../atividades/tps/tp2/Q10/) (fila circular, C) |
| T2 | Referências, Ponteiros e Células Autorreferenciáveis | [PDF](<slides/Tópico 2 - Referências, Ponteiros e Células Autorreferenciáveis.pdf>) | no Nivelamento: [C](../0-nivelamento/professor/c/ponteiro/) e [Java](../0-nivelamento/professor/java/ponteiro/) | [ponteiros.c](estudos/ponteiros.c) · [Celula.java](estudos/Celula.java) | — |
| T3 | Pilhas Encadeadas | [PDF](<slides/Tópico 3 - Pilhas Encadeadas.pdf>) | [Pilha.java](professor/java/encadeadas/Pilha.java) · [pilha.c](professor/c/pilha/pilha.c) | [PilhaEncadeada.java](estudos/PilhaEncadeada.java) | TP2 [Q12](../atividades/tps/tp2/Q12/) · [TP3](../atividades/tps/tp3/enunciado.pdf) Q6 |
| T4 | Filas Encadeadas | [PDF](<slides/Tópico 4 - Filas Encadeadas.pdf>) | [Fila.java](professor/java/encadeadas/Fila.java) · [fila.c](professor/c/fila/fila.c) | [FilaEncadeada.java](estudos/FilaEncadeada.java) | [TP3](../atividades/tps/tp3/enunciado.pdf) Q7 |
| T5 | Listas Encadeadas (simples e dupla) | [PDF](<slides/Tópico 5 - Listas Encadeadas.pdf>) | [Lista.java](professor/java/encadeadas/Lista.java) · [listadupla/](professor/java/listadupla/) · [lista.c](professor/c/listasimples/lista.c) · [listadupla.c](professor/c/listadupla/listadupla.c) | [ListaEncadeada.java](estudos/ListaEncadeada.java) · [ListaDupla.java](estudos/ListaDupla.java) | TP2 [Q11](../atividades/tps/tp2/Q11/) (C) e [Q13](../atividades/tps/tp2/Q13/) (dupla, Java) · [TP3](../atividades/tps/tp3/enunciado.pdf) Q5, Q8, Q10, Q11 · [Oficina 1 da Rodada 2](../atividades/oficinas/Rodada2/Oficina1/) (sem enunciado) |
| T6 | Provas por Indução em Estruturas Lineares | [PDF](<slides/Tópico 6 - Provas por Indução em Estruturas de Dados Lineares.pdf>) | — | só teoria: [Indução](estudos/README.md#indução-t6) no README de estudos | — |
| T99 | Matrizes Encadeadas (o slide se chama "Aplicação Prática") | [PDF](<slides/Tópico 99 - Aplicação Prática.pdf>) | só no slide | [MatrizEncadeada.java](estudos/MatrizEncadeada.java) (construtor e diagonal do slide; não é base para a TP3 Q9) | [TP3](../atividades/tps/tp3/enunciado.pdf) Q9 · [matrizFlexivel.c](../atividades/oficinas/Rodada2/Oficina2/matrizFlexivel.c) (Rodada 2) |

> ⚠️ Labs, TPs, oficinas e provas são avaliativos: aqui só há link, sem solução nem dica. Regra de IA e declaração de uso: [README raiz](../README.md#-uso-de-ia-regra-da-disciplina).

**Pilha e fila no beecrowd:** [1068](<../atividades/beecrowd/1068 Balanço de Parênteses I/>), [1069](<../atividades/beecrowd/1069 Diamantes e Areia/>) e [1077](<../atividades/beecrowd/1077 Infixa para Posfixa/>) (pilha) · [1110](<../atividades/beecrowd/1110 Jogando Cartas Fora/>) (fila) · [1340](<../atividades/beecrowd/1340 Eu Posso Adivinhar a Estrutura de Dados!/>) (pilha × fila × heap; a pasta tem um `Sacola.java`) · [2929](<../atividades/beecrowd/2929 Menor da Pilha/>) (pilha com mínimo).

### Antes de ler o código: célula-cabeça

A Fila, a Lista e a Lista dupla (Java, C e modular) nascem com uma **célula-cabeça** (`primeiro = new Celula()` / `novaCelula(-1)`), então o 1º elemento de verdade é `primeiro.prox`. A Pilha **não** tem cabeça (`topo = null`).

Por isso o `mostrar()` da lista começa em `primeiro.prox`, e o da pilha em `topo`; a **matriz** (T99) não tem cabeça (`inicio` já é a posição `[0][0]`).

## O que tem em cada pasta

- **[slides/](slides/)**: os 7 PDFs (T1 a T6 e T99).
- **[professor/java/encadeadas/](professor/java/encadeadas/)**: `Pilha`, `Fila` e `Lista` (simples) do professor. As três **compartilham um único `Celula.java`** (`elemento` + `prox`), então a pasta compila de uma vez:
  `javac *.java && java PrincipalPilha` → `[ 5 4 3 2 1 0 ]` e depois `[ 2 1 0 ]`.
  Com as classes já compiladas, `java PrincipalFila` termina em `[ 6 7 ]` e `java PrincipalLista` termina em `[ 3 4 5 6 9 ]`.
  A `Pilha` tem três extras: `getSoma` (recursivo), `getMax` e `mostraPilha` (recursivo, na ordem de inserção).
- **[professor/java/listadupla/](professor/java/listadupla/)**: `CelulaDupla` (`ant` + `prox`) e `ListaDupla`, com `mostrarInverso`. `javac *.java && java PrincipalListaDupla` → `[ 3 4 5 6 ]`.
- **[professor/java/coletalixo/](professor/java/coletalixo/)**: `ColetaLixo` cria células num `while(true)` e perde a referência de cada uma, e a JVM recolhe. Rode, olhe a memória com `top` em outro terminal e pare com Ctrl+C. O `Celula.java` desta pasta é igual ao de `encadeadas/` (só muda a indentação).
- **[professor/java/nativos/](professor/java/nativos/)**: `FilaNativa` (`Queue`/`LinkedList`), `PilhaNativa` (`Stack`) e `ListaNativa` (`Vector`, `ArrayList`, `LinkedList`). `javac *.java && java FilaNativa`.
  No Plano atual, "Estruturas Nativas em Java" é tópico da Unidade VI (⏳ pendente: vai chegar uma versão nova do material). Por enquanto este é o exemplo antigo.
- **[professor/c/](professor/c/)**: duas versões das mesmas estruturas (tabela abaixo). O `coletalixo.c` é o contraponto do Java: aloca e dá `free` num `while(true)`.
- **[professor/sequenciais/](professor/sequenciais/)**: `Lista`, `ListaOrdenada`, `Fila` (circular) e `Fila2Pilha` em Java, `lista.c` e `fila.c`. Restaurados do git (commit `75ea3d0^`) **sem nenhuma alteração**. Atenção: no `fila.c` o vetor é `[MAXTAM+1]`, mas as contas usam `% MAXTAM`, então a capacidade real é MAXTAM−1.
- **[estudos/](estudos/README.md)**: 9 arquivos soltos, um por estrutura, cada um com um `main` que testa. Compile junto (`javac *.java`), porque Pilha, Fila e Lista usam o mesmo `Celula.java`. A ordem de estudo e a teoria (sequencial × encadeada, custos, indução) estão no [README de lá](estudos/README.md).
  Seus demos antigos (`Fila`, `FilaCirc`, `Lista`, `Pilha`) foram trocados pela versão do professor em 23/10/2026. Eles continuam no histórico do git e em `~/Documents/aeds2-estudos-antigos/`, junto com os guias longos feitos com IA.

As duas versões de `professor/c/`:

| | Versão do professor (uma pasta por estrutura) | [variacao-modular/](professor/c/variacao-modular/) |
|---|---|---|
| Arquivos | `pilha/pilha.c`, `fila/fila.c`, `listasimples/lista.c`, `listadupla/listadupla.c`, `coletalixo/coletalixo.c` | `celula.h`, `pilha.h`, `fila.h`, `lista.h`, `lista_dupla.h` e um `*_teste.c` para cada |
| Estilo | igual aos slides: variáveis globais (`topo`, `primeiro`, `ultimo`), uma estrutura por programa, `errx` quando dá erro | `struct` passada por ponteiro (dá para ter várias listas ao mesmo tempo), funções em inglês (`push_pilha`, `enqueue_fila`, `insert_at`…), sem autor |
| Compilar (dentro da pasta) | `gcc -Wall -o main pilha.c && ./main` | `gcc -Wall -o main lista_teste.c && ./main`. Compile só o `_teste.c`, porque o código das funções está **dentro** dos `.h` |

O `.gitignore` já ignora `*.class`, `*.o`, `main` e `a.out`; por isso os comandos acima usam `-o main`. Guia geral: [Java](../README.md#-como-rodar) · [C](../README.md#-como-rodar) · [testar como o Verde](../README.md#-como-rodar).

## ⚠️ Não compila / cuidado

- **Tudo em `professor/` e `estudos/` compila.** `estudos/` conferido em 23/10/2026 (`javac -Xlint:all` e `gcc -Wall -Wextra` sem avisos). `professor/` conferido com IA em 28/09/2026: `javac` em cada pasta, `gcc -Wall` em cada `.c` e execução dos `Principal*` e dos programas C (menos os de coleta de lixo). As saídas citadas acima são dessa conferência.
  - Com `-Wextra`, os `.c` do professor só avisam `argc`/`argv` não usados.
  - `javac -Xlint:all` só reclama em `ListaNativa.java` (3 casts redundantes e 3 `Iterator` sem tipo), o que é inofensivo.
  - Nada aqui depende de `MyIO`.
- **`ColetaLixo.java` e `coletalixo.c`** rodam em loop infinito de propósito (o cabeçalho de cada um explica como observar a memória e parar com Ctrl+C).
- **Ajustes feitos no código do professor** (marcados no código com `// [ajuste: ...]`):
  - `Pilha.getMax()` agora devolve `-1` com a pilha vazia, como o `maior()` do slide (T3, ER 3). Antes, dava `NullPointerException`.
  - Javadoc/comentário "cria uma fila" corrigido em `Pilha.java` e `pilha.c`.
  - `variacao-modular/`: os `return` que faltavam em `lista.h` e `lista_dupla.h` (antes, devolviam lixo) e o typo "inserrir".
  - `insert_begin` da `variacao-modular` grava o valor na cabeça atual e cria uma cabeça nova (é a ideia do Exercício Complementar 4 do T5).
- **Arquivos de atividades:**
  - `Rodada1/Oficina2/codigo_base/exerc1.c` é esqueleto de exercício (tem `TO DO`), por isso o gcc avisa.
  - `Rodada2/Oficina1/lista.c`: sem enunciado no repositório e sem célula-cabeça (não segue o slide). Para estudar, use a `Lista` de `professor/`.
  - `Rodada2/Oficina2/matrizFlexivel.c`: compila sem avisos; sem enunciado no repositório.
  - **TP3 × TP2**: o TP3 cita questões que o TP2 atual não tem. Veja o aviso em [atividades](../atividades/README.md#tps).

## Texto dos slides

Seções do [AEDS2-MATERIAL.md](../AEDS2-MATERIAL.md):

- **Unidade II - Estruturas de Dados Lineares**: de "Tópico 1 - Listas, Pilhas e Filas Lineares Sequenciais" até "Tópico 99 - Aplicação Prática".
- **u04 Estruturas de dados básicas flexíveis** (slides antigos dos T3 a T5, sem PDF no repositório): `unidade04a_tadFlexivel_introducao` até `unidade04i_TADsNativosEmJavac`. Só lá:
  - os exercícios de fila e o `inverte()` em C, em `unidade04h_tadFlexivel_emC`;
  - a coleta de lixo, em `unidade04g_coletaDeLixo`;
  - o esqueleto antigo da matriz, em `unidade04f_tadFlexivel_matriz`.
- **u00 Nivelamento → `unidade00i_conceitosBasicos_ponteiros`**: versão antiga do T2.
- Atividades: **listas** → `lista02`. **oficinas** → `Lista2_OficinaAEDs2-c` e `Lista2_OficinaAEDs2-java`. **tps** → `tp3`.

## O que ainda falta

A Etapa 4 desta unidade está feita. O que continua sem arquivo, **de propósito**:

- **Coincide com atividade** (lista02, Oficina 2, TP2, TP3): pilha sequencial, ER 3 e 4 do T1 (pilha/fila a partir da lista), as estruturas completas de `Veiculo`, e a soma, multiplicação e diagonal secundária da matriz (TP3 Q9).
- **Sem resposta no slide:** os "Exercício (k)" do T2 e os Exercícios Complementares do T1 e do T5. Faça no papel.

<a id="codigo-apagado"></a>
### Código do professor apagado no commit `75ea3d0` (v2.1)

A pasta `fonte/u02` (`Lista`, `Fila` circular, `ListaOrdenada`, `Fila2Pilha`, `lista.c`, `fila.c`) foi **restaurada sem alterações** em [professor/sequenciais/](professor/sequenciais/) na Etapa 4. Para comparar com o histórico, rode de dentro desta pasta:

```bash
git ls-tree -r --name-only 75ea3d0^ -- "../fonte/u02 Estruturas de dados basicas lineares"
git show "75ea3d0^:../fonte/u02 Estruturas de dados basicas lineares/java/Lista.java"
```
