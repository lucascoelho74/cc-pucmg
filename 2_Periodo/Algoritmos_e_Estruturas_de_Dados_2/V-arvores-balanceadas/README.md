# Unidade V — Árvores Balanceadas

> A unidade cobre a AVL e a Bicolor, que o professor chama de **Alvinegra**. As duas são ABPs que se rebalanceiam com rotações para manter a altura em Θ(lg n).
> **Não há PDF no repositório.** O texto dos slides antigos (u06) está no `AEDS2-MATERIAL.md`. Por enquanto só há código do professor (`professor/`); ainda não existe `estudos/` nesta unidade.

Pré-requisito: a ABP da [Unidade IV](../IV-arvores-binarias/), com inserção e remoção recursivas no estilo `i.esq = inserir(x, i.esq)`.

## Ordem de estudo

| # | Tópico (Plano) | Slide (seção do `AEDS2-MATERIAL.md`) | Código do professor | Estudos | Pratique |
|---|---|---|---|---|---|
| 1 | Rotações: operação fundamental de rebalanceamento | `unidade06a_balanceamento` | `rotacionarEsq/Dir` em [AVL.java](professor/avl/AVL.java) · `rotacaoEsq/Dir/DirEsq/EsqDir` em [Alvinegra.java](professor/alvinegra/Alvinegra.java) | — | [Lab AVL](../VII-atividades/labs/labAVL/Laboratorio_AVL_v2.pdf) · [Lab Bicolor](../VII-atividades/labs/labBicolor/Laboratorio_Bicolor_v2.pdf) |
| 2 | Inserção na AVL | `unidade06b_avl` | [professor/avl/](professor/avl/) · [professor/avl-por-heranca/](professor/avl-por-heranca/) | — | [Lab AVL](../VII-atividades/labs/labAVL/Laboratorio_AVL_v2.pdf) · [TP4](../VII-atividades/tps/tp4/enunciado.pdf) Q7 |
| 3 | Remoção na AVL | — (a `unidade06b_avl` não traz o algoritmo) | `remover()` + `balancear()` em [AVL.java](professor/avl/AVL.java) | — | — |
| 4 | Árvore 2-3-4 | `unidade06c_2_3_4` | — | — | — |
| 5 | Inserção na Bicolor | `unidade06d_alvinegra` | [professor/alvinegra/](professor/alvinegra/) | — | [Lab Bicolor](../VII-atividades/labs/labBicolor/Laboratorio_Bicolor_v2.pdf) · [TP4](../VII-atividades/tps/tp4/enunciado.pdf) Q8 (em C) · [aulão da Rodada 3](../VII-atividades/oficinas/Rodada3/aulao/Alvinegra.java) |
| 6 | Remoção na Bicolor | — | — | — | — |
| 7 | Indução Matemática em Árvores Binárias | — (o mais próximo é o [Tópico 6 da Unid. II](<../II-estruturas-lineares/slides/Tópico 6 - Provas por Indução em Estruturas de Dados Lineares.pdf>)) | — | — | — |

> ⚠️ Labs, TPs, oficinas e provas são avaliativos: aqui só há link, sem solução nem dica. Regra de IA e declaração de uso: [README raiz](../README.md#-uso-de-ia-regra-da-disciplina).

Descrição e status de cada atividade: [painel](../VII-atividades/README.md).

## Alvinegra = Bicolor (e a cor que confunde)

É a mesma árvore com três nomes: **Alvinegra** nos slides e no código, **Bicolor** no Plano, no Lab e no TP4, e **rubro-negra** (*red-black*) nos livros. Cada nó dela é um elemento de um nó da árvore 2-3-4. A cor diz se ele é **"gêmeo" do pai**, ou seja, se está no mesmo nó 2-3-4 que o pai.

| Onde | Nó gêmeo do pai (mesmo nó 2-3-4) | Nó "normal" |
|---|---|---|
| Slides (`unidade06d_alvinegra`) | **preto** | branco |
| [NoAN.java](professor/alvinegra/NoAN.java) | `cor = true`, imprime `(p)` | `cor = false`, imprime `(b)` |
| Lab Bicolor / TP4 | **colorido** | sem cor |
| Livros (Cormen, Sedgewick) | **vermelho** | preto |

- ⚠️ O **preto** dos slides corresponde ao **vermelho** dos livros, e o **branco** dos slides ao **preto** dos livros.
- As regras são as mesmas em qualquer nome: a raiz fica sempre branca (`raiz.cor = false`) e a folha nova entra preta (`new NoAN(x, true)`). Nunca aparecem dois pretos seguidos (slide, Exercício Resolvido 6).

## O que tem em cada pasta

- **[professor/avl/](professor/avl/)**: AVL completa e independente (não herda da ABP).
  - `No` guarda o `nivel` e tem `setNivel()` e `getNivel()`.
  - `AVL` tem `inserir`, `remover`, `pesquisar`, os 3 caminhamentos e `balancear()`. O fator é `nível(dir) − nível(esq)`. Na rotação dupla, o filho é rotacionado antes do nó.
  - O `Principal` insere de 1 a 10 e, a cada inserção, imprime as rotações feitas e a pré-ordem com o fator de cada nó.
  - Para rodar: `cd professor/avl && javac *.java && java Principal`
- **[professor/avl-por-heranca/](professor/avl-por-heranca/)**: variação da `avl/` feita por herança, também do professor. A `AVL` faz `extends ArvoreBinaria` (a [ABP da Unidade IV](../IV-arvores-binarias/professor/arvoreBinaria/java/ArvoreBinaria.java) com `private` trocado por `protected`), insere com `inserirAVL` e não tem remoção. O `No` é o mesmo da `avl/`. O `Principal` insere os mesmos números numa AVL e numa ABP comum e imprime as duas alturas (AVL 3, ABP 6). É material de estudo do professor, não código-base do Lab AVL (o roteiro do lab não fornece código).
- **[professor/alvinegra/](professor/alvinegra/)**: `NoAN` (elemento, `boolean cor`, esq, dir) e `Alvinegra`, que insere com **fragmentação na descida**.
  - Os 3 primeiros elementos são tratados à mão. Depois disso, `inserir(x, bisavo, avo, pai, i)` inverte as cores de cada 4-nó encontrado na descida e chama `balancear()` (4 rotações) quando pai e filho ficam pretos.
  - Tem `pesquisar` e os 3 caminhamentos. **Não tem remoção.**
  - O `Principal` insere 4, 35, 10, 13, 3, 30, 15, 12, 7, 40, 20 e imprime a pré-ordem `(p)`/`(b)` a cada passo.
  - Para rodar: `cd professor/alvinegra && javac *.java && java Principal`
- Como compilar e rodar Java: [como rodar › Java](../README.md#-como-rodar). Nada nesta unidade usa `MyIO` nem lê entrada: é só compilar e rodar.

## ⚠️ Não compila / cuidado

Conferido com IA em 28/09/2026: tudo compilado com `javac` (JDK 25, `-Xlint:all`), com saída numa pasta temporária.

| O quê | Compila? | Cuidado |
|---|---|---|
| `professor/avl` | ✅ e roda | O `Principal` só insere de 1 a 10, mas o slide pede 1..20 e 20..1. `remover()` não é chamado lá; num teste feito com IA em 28/09/2026 (removendo 1..8 de uma AVL com 1..20), os fatores ficaram entre −1 e 1. |
| `professor/avl-por-heranca` | ✅ e roda | `ArvoreBinaria.java` herda o bug do `remover2` (ver [Unidade IV](../IV-arvores-binarias/README.md)). O `Principal` não o usa. |
| `professor/alvinegra` | ✅ e roda | O antigo `Oi.java`, que quebrava o `javac *.java`, saiu na reorganização. Imprime a pré-ordem com `(p)`/`(b)` a cada inserção. |
| `aulao/Alvinegra.java` | ✅ sozinho, sem `main` | `javac *.java` na pasta falha, porque `Doidona.java` também define `class No` e usa uma classe `Lista` que não existe. |

## Texto dos slides

No `AEDS2-MATERIAL.md` (ver o [README da disciplina](../README.md)), capítulo **`u06 Balanceamento de árvores`**:

| Seção | Conteúdo |
|---|---|
| `unidade06a_balanceamento` | as 4 rotações com código Java + 2 exercícios resolvidos (escolher a rotação para 3 elementos; rotacionar no avô) |
| `unidade06b_avl` | fator de balanceamento, rotação simples × dupla, exemplos, exercício de inserir 1..20 e 20..1 |
| `unidade06c_2_3_4` | 2-nó/3-nó/4-nó, pesquisa, fragmentação na ascensão × na descida (reativa × pró-ativa) |
| `unidade06d_alvinegra` | cores, `isNoTipoQuatro`, `fragmentarNoTipoQuatro`, os 4 casos de rotação, algoritmo de inserção |
| `Laboratorio_AVL_v2`, `Laboratorio_Bicolor_v2`, `tp4` | texto dos roteiros e do TP4 |

Os slides usam a numeração antiga ("Unidade VI") e citam as pastas `fonte/08/avl/` e `fonte/unidade08/alvinegra/`, que aqui são `professor/avl/` e `professor/alvinegra/`. Para achar as seções: `grep -n "^## unidade06" AEDS2-MATERIAL.md`.

## O que ainda falta

- **PDFs dos slides da unidade:** não estão no repositório, só o texto no `AEDS2-MATERIAL.md`.
- **Código dos slides sem arquivo (Etapa 4):**
  - a rotação no avô com a sequência 6, 4, 7, 2, 5, 1, 3 (Exercício Resolvido 2);
  - ampliar o `Principal` da AVL para 1..20 e 20..1 (`unidade06b`).
- **Fora da Etapa 4 enquanto os Labs AVL e Bicolor não forem entregues:** as 4 rotações isoladas (`unidade06a`), o `balancear()` de árvore com 3 elementos (Exercício Resolvido 1, que chama essas rotações) e `isNoTipoQuatro`/`fragmentarNoTipoQuatro` como métodos separados (`unidade06d`, Exercícios Resolvidos 7 e 8), porque fazem parte dos roteiros desses labs. O código está nos slides.
- **Árvore 2-3-4:** não tem nenhum código. O slide traz só o algoritmo em texto e figuras; uma simulação comentada fica para a Etapa 4.
- **Remoção na Bicolor** e **Indução Matemática em Árvores Binárias:** estão no Plano, mas não têm slide nem código no repositório. Dependem de material novo do professor.
- **Bicolor em C:** não existe no repositório e **não será feita aqui**, porque é exatamente o que a TP4 Q8 pede. AVL em C também não existe, e os slides não trazem código C para nenhuma das duas.
