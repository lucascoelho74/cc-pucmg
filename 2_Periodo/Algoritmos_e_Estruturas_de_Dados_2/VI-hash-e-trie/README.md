# Unidade VI — Tabelas Hash e Árvores TRIE

> Tabelas hash (direta com reserva, direta com rehash, indireta com lista e estruturas híbridas), estruturas nativas do Java e árvores TRIE/Patricia. **Sem PDF no repositório:** o texto dos slides está no `AEDS2-MATERIAL.md` (veja [Texto dos slides](#texto-dos-slides)).

## Ordem de estudo

| # | Tópico | Slide | Código do professor | Estudos | Pratique |
|---|---|---|---|---|---|
| 1 | Hash Direto e Indireto | texto: `unidade07a_tabelaHash` | [reserva](professor/hash/hashDiretoReserva/Hash.java) · [rehash](professor/hash/hashDiretoRehash/Hash.java) · [indireta com lista](professor/hash/hashIndiretoLista/) · [doidona](professor/hash/doidona/) | — | [labHash](../VII-atividades/labs/labHash/Laboratorio_Hash_v2.pdf) · [TP4](../VII-atividades/tps/tp4/enunciado.pdf) Q9–Q11 · beecrowd [1256](<../VII-atividades/beecrowd/1256 Tabelas Hash/enunciado.txt>), [1257](<../VII-atividades/beecrowd/1257 Array Hash/enunciado.txt>) e [1281](<../VII-atividades/beecrowd/1281 Ida à Feira/enunciado.txt>) · [aulão Doidona](../VII-atividades/oficinas/Rodada3/aulao/Doidona.java) |
| 2 | Estruturas Nativas em Java | ⏳ | ⏳ | — | — |
| 3 | Árvore TRIE: Conceitos e Inserção | ⏳ texto: `unidade08a_trie` | ⏳ [trie/](professor/trie/trie/) | — | ⏳ [labArvoreTrie](../VII-atividades/labs/labArvoreTrie/Laboratorio_Arvore_Trie.pdf) |
| 4 | Árvore TRIE: Pesquisa e Remoção | ⏳ texto: `unidade08a_trie` | ⏳ [trie/](professor/trie/trie/) | — | ⏳ labArvoreTrie |
| 5 | Variações da Árvore TRIE | ⏳ texto: `unidade08a_trie` | ⏳ [trieVariacoes/](professor/trie/trieVariacoes/) | — | ⏳ labArvoreTrie (partes 1–3) |
| 6 | Árvore TRIE Patricia | ⏳ texto: `unidade08b_patricia` | ⏳ [patricia/](professor/trie/patricia/) | — | — |
| 7 | Implementação da TRIE Patricia | ⏳ texto: `unidade08b_patricia` | ⏳ [patricia/](professor/trie/patricia/) | — | — |

> ⚠️ Labs, TPs, oficinas e provas são avaliativos: aqui só há link, sem solução nem dica. Regra de IA e declaração de uso: [README raiz](../README.md#-uso-de-ia-regra-da-disciplina).

Descrição e status: [painel](../VII-atividades/README.md). No TP4, as três questões de hash refazem a Q5 (árvore binária em Java), com chave `modelo`: Q9 com reserva (Java), Q10 com rehash (C) e Q11 indireta com lista (Java). Não há questão de TRIE nos TPs.

## O que tem em cada pasta

Tudo aqui é Java, sem `package`: cada pasta é compilada à parte (`javac *.java` dentro dela). Detalhes de compilação e execução em [como rodar › Java](../README.md#-como-rodar).

- **[professor/hash/hashDiretoReserva/](professor/hash/hashDiretoReserva/)** — `Hash` de `int` com tabela `m1` + área de reserva `m2` no mesmo vetor (padrão 13 + 7), `h(x) = x % m1`. `inserir` e `pesquisar` devolvem `boolean`; `remover` está vazio. Compila, mas **não tem `main`**: para testar, crie um `Principal.java` na pasta que use a classe.
- **[professor/hash/hashDiretoRehash/](professor/hash/hashDiretoRehash/)** — `Hash` de `int` com `m = 13`, `h(x) = x % m` e `reh(x) = (x + 1) % m`. Tenta o rehash **uma vez só**: se as duas posições estiverem ocupadas, `inserir` devolve `false`. `remover` vazio, sem `main`.
- **[professor/hash/hashIndiretoLista/](professor/hash/hashIndiretoLista/)** — hash indireta: vetor de `Lista` (padrão 7 posições), `h(x) = x % tamanho`. `Lista.java` é a lista simples com célula cabeça (inserir/remover no início, fim e meio, `pesquisar`, `mostrar`). **Não compila** (veja abaixo).
- **[professor/hash/doidona/](professor/hash/doidona/)** — esqueletos dos Exercícios (4) e (5) do slide: T1 (hash) → se colidir, T2 "virtual" (`x % 3`) escolhe entre T3 (hash com rehash + árvore na reserva), uma lista ou uma árvore. `DoidonaComTADsProntas` usa as classes prontas de lista/árvore/AVL; `DoidonaSemTADsProntas` usa só `No` e `Celula`. **São esqueletos de exercício: não compilam de propósito.**
- **[professor/trie/](professor/trie/)** — ⏳ veja a seção **Pendente** mais abaixo.

## ⚠️ Não compila / cuidado

Conferido com IA em 28/09/2026, com `javac` (saída fora do repo):

| Arquivo | Situação |
|---|---|
| `hashDiretoReserva/Hash.java` e `hashDiretoRehash/Hash.java` | ✅ compilam. Sem `main`; `remover` vazio (sempre `false`). Só aceitam chave ≥ 0: com chave negativa (diferente de −1) `h(x)` fica negativo e dá `ArrayIndexOutOfBoundsException`. |
| `hashIndiretoLista/Hash.java` | ❌ 3 problemas: a classe pública se chama `HashIndiretoLista`, mas o arquivo é `Hash.java`; chama `Lista.remover(int)`, que não existe em `Lista.java`; faz `throw new Exception` sem `throws` na assinatura. |
| `doidona/*.java` | ❌ esqueletos de exercício (Ex. 4 e 5 do slide): não compilam. |
| [`aulao/Doidona.java`](../VII-atividades/oficinas/Rodada3/aulao/Doidona.java) | ❌ código de oficina, sem enunciado: não compila sozinho. Status no [painel](../VII-atividades/README.md). |

## Texto dos slides

Não há PDF desta unidade no repo. Seções do `AEDS2-MATERIAL.md`:

| Seção | O que cobre |
|---|---|
| `unidade07a_tabelaHash` | função de transformação, paradoxo do aniversário, colisões, hash direta com reserva (Ex. 1 e Ex. Resolvido 1), rehash (Ex. 2 e 3), indireta com lista (Ex. Resolvido 2), análise de complexidade e estrutura híbrida (Ex. 4 e 5 = doidona) |
| ⏳ `unidade08a_trie` · `unidade08b_patricia` | TRIE e Patricia |
| `Laboratorio_Hash_v2` · `Laboratorio_Arvore_Trie` | texto dos roteiros dos dois labs |
| `tp4` | texto do TP4 |

## ⏳ Pendente: TRIE, Patricia e Estruturas Nativas

O conteúdo de [professor/trie/](professor/trie/) foi **apenas movido** de `fonte/u08 Árvores TRIE/`, com **uma única alteração**: `charat` virou `charAt` em `patricia/Patricia.java` (sem isso a pasta não compilava; está marcado com `// [ajuste: ...]`). O resto ficou como veio, porque uma versão nova do material (TRIE, Patricia e Estruturas Nativas em Java) ainda vai chegar. Por enquanto, só a lista do que está lá:

- [trie/](professor/trie/trie/) — `ArvoreTrie`, `No`, `Principal`
- [trieVariacoes/trieAB/](professor/trie/trieVariacoes/trieAB/) — `ArvoreTrie`, `No`, `NoAB`, `Principal`
- [trieVariacoes/trieHashAceitandoPrefixo/](professor/trie/trieVariacoes/trieHashAceitandoPrefixo/) — `ArvoreTrie`, `No`, `Principal`
- [trieVariacoes/trieListaFlexivel/](professor/trie/trieVariacoes/trieListaFlexivel/) — `ArvoreTrie`, `Celula`, `No` e `Principal`
- [patricia/](professor/trie/patricia/) — `No`, `Patricia`, `Principal`
- [README.md](professor/trie/README.md) — template antigo da pasta

**Estruturas Nativas em Java:** não há nenhum código com `HashMap`, `HashSet` ou `TreeMap` no repo. O mais próximo são as coleções nativas da Unidade II ([nativos/](../II-estruturas-lineares/professor/java/nativos/): `ArrayList`, `LinkedList`, `Stack`, `Vector`).

## O que ainda falta

- **Slides em PDF** da unidade: só existe o texto antigo. Quando chegarem, criar `slides/` aqui.
- **(Etapa 4)** Hash com reserva e hash indireta dos Ex. Resolvidos (1) e (2) do slide, **só com chave `int`** e sem o `remover` da reserva, compilando e com um `Principal` de teste. Nada com chave `String` (soma dos ASCII): é o que o labHash e o TP4 Q9–Q11 pedem.
- **(Etapa 4)** Arquivo didático da parte teórica: função de transformação (conceito, em texto, como no slide; sem código com chave `String`), colisões, clustering, paradoxo do aniversário e custo de cada estratégia.
- Fora da Etapa 4: o `remover` da reserva ("Bom trabalho!!!" no slide), a classe Rehash completa (Ex. 3) e as doidonas (Ex. 4 e 5) são **exercícios do slide sem resposta no PDF**, ficam para você.
- **Hash em C:** não há nenhum código C de hash no repo (os slides só têm Java).
- **labHash e labArvoreTrie:** só o PDF, sem arquivos de entrada/saída de teste.
- **Estudos:** nenhum arquivo nesta unidade ainda (não existe `estudos/`).
