# AEDS II – Algoritmos e Estruturas de Dados II

![Linguagem](https://img.shields.io/badge/Linguagem-Java-orange)
![Linguagem](https://img.shields.io/badge/Linguagem-C-blue)
![Status](https://img.shields.io/badge/Status-Em%20desenvolvimento-green)
![Instituição](https://img.shields.io/badge/Instituição-PUC%20Minas-purple)
![Licença](https://img.shields.io/badge/Licença-MIT-yellow)

Estudos da disciplina **Algoritmos e Estruturas de Dados II** (Ciência da Computação, PUC Minas), por **Lucas Coelho Diniz**. As pastas seguem as **Unidades do [Plano de Ensino](<IX-extras/Plano de Ensino.pdf>)**. Cada unidade tem um `README.md` com a ordem de estudo e links para os slides, o código e as atividades.

---

## 🧭 Quero estudar… → vá em

| Quero…                                                         | Vá em                                                                                                                                                                                                                 |
| -------------------------------------------------------------- | --------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| entender **ponteiros e referências** do zero                   | [Trilha de ponteiros](0-nivelamento/README.md#trilha-de-ponteiros) (Unidade 0) e depois [II · estudos/ponteiros.c](II-estruturas-lineares/estudos/ponteiros.c) (`&`, `*`, `malloc`/`free`, `->`) |
| **matriz encadeada** (células com `sup`/`inf`/`esq`/`dir`)     | [II · estudos/MatrizEncadeada.java](II-estruturas-lineares/estudos/MatrizEncadeada.java)                                                                                                                              |
| pilha, fila e lista **com array**                              | [II · estudos/](II-estruturas-lineares/estudos/README.md): `ListaSequencial`, `FilaCircular`                                                                                                                         |
| pilha, fila e lista **encadeadas** (com `Celula`)              | [II · estudos/](II-estruturas-lineares/estudos/README.md): `PilhaEncadeada`, `FilaEncadeada`, `ListaEncadeada`, `ListaDupla`                                                                                         |
| revisar recursividade, arquivos, OO, exceções e `main(args)`   | [Unidade 0](0-nivelamento/README.md)                                                                                                                                                                                  |
| complexidade, notação O/Θ, pesquisa sequencial e binária       | [Unidade I](I-analise-algoritmos/README.md)                                                                                                                                                                           |
| Bolha, Seleção, Inserção, Shellsort, Counting                  | [Unidade I](I-analise-algoritmos/README.md)                                                                                                                                                                           |
| Quicksort, Mergesort, Heapsort, ordenação parcial e paralela   | [Unidade III](III-ordenacao/README.md)                                                                                                                                                                                |
| árvore binária de busca (Java, C e C++)                        | [Unidade IV](IV-arvores-binarias/README.md)                                                                                                                                                                           |
| AVL e Alvinegra (Bicolor)                                      | [Unidade V](V-arvores-balanceadas/README.md)                                                                                                                                                                          |
| tabela hash                                                    | [Unidade VI](VI-hash-e-trie/README.md)                                                                                                                                                                                |
| ler o texto de um slide que não tem PDF aqui                   | [AEDS2-MATERIAL.md](#-aeds2-materialmd-material-em-texto)                                                                                                                                                             |
| código do professor apagado no commit `75ea3d0` (u01–u03)      | "O que ainda falta" das Unidades [I](I-analise-algoritmos/README.md), [II](II-estruturas-lineares/README.md) e [III](III-ordenacao/README.md)                                                                         |
| saber **como compilar, rodar e testar** com `pub.in`/`pub.out` | [como rodar](#-como-rodar)                                                                                                                                                                                            |
| ver o status dos meus **labs, TPs, oficinas e beecrowd**       | [VII-atividades/README.md](VII-atividades/README.md)                                                                                                                                                                          |

---

## 📚 Unidades e estado do material

Esta tabela mostra **até onde o repositório está atualizado**. Os slides **novos** (2026) só chegaram para as Unidades I, II, III e IV. O resto vem do material **antigo**, que só existe em texto no `AEDS2-MATERIAL.md` (veja abaixo).

| Unidade                                                             | Slides no repo        | Código do professor                                                                     | Estudos                                                                                                            | O que falta                                                                                      |
| ------------------------------------------------------------------- | --------------------- | --------------------------------------------------------------------------------------- | ------------------------------------------------------------------------------------------------------------------ | ------------------------------------------------------------------------------------------------ |
| [0 · Nivelamento](0-nivelamento/README.md)                          | ❌ só texto antigo    | ✅ C e Java (ponteiros, arquivos, OO, recursão, exceções)                               | 3 arquivos meus (E/S, referências, recursão)                                                                       | sem material: Encoding, Arquivos em C++ · Etapa 4: exemplos de ponteiros que faltam              |
| [I · Análise de Algoritmos](I-analise-algoritmos/README.md)         | ✅ novos (T1–T6, T99) | ✅ `Pesquisa`, `Log`, `AND_OR` (restaurados) · framework `Geracao` só com sua aprovação | ✅ 9 arquivos simples, um por assunto, versão do slide (feitos com IA)                                              | Etapa 4 ✅ feita · contadores/T99 e o que coincide com lista01/labs ficam com você               |
| [II · Estruturas Lineares](II-estruturas-lineares/README.md)        | ✅ novos (T1–T6, T99) | ✅ sequenciais (restaurados), pilha, fila, lista, lista dupla (Java e C)                | ✅ 9 arquivos simples, um por estrutura, versão do professor (feitos com IA)                                       | Etapa 4 ✅ feita · o que coincide com lista02/Oficina 2/TPs fica com você                        |
| [III · Ordenação](III-ordenacao/README.md)                          | ✅ novos (T1–T6, T99) | ❌ apagado no commit `75ea3d0` (recuperável)                                            | ✅ Quick, Merge e Heap do slide + 2 de OpenMP (feitos com IA)                                                      | Etapa 4: exercícios do Heap, Odd-Even · ordenação parcial só depois do TP4                       |
| [IV · Árvores Binárias](IV-arvores-binarias/README.md)              | ✅ novos (T1–T6)      | ✅ ABP em Java e C · ⚠️ C++ não compila · híbridas (esqueletos)                         | ✅ a mesma ABP em Java, C e C++ (feitos com IA)                                                                    | sem material: Matriz de Árvores em C (T7) · Etapa 4: exemplos C/C++ dos slides                        |
| [V · Árvores Balanceadas](V-arvores-balanceadas/README.md)          | ❌ só texto antigo    | ✅ AVL (2 versões), Alvinegra                                                           | —                                                                                                                  | sem material: 2-3-4, remoção Bicolor, indução · rotações isoladas só depois dos Labs AVL/Bicolor |
| [VI · Hash](VI-hash-e-trie/README.md)                               | ❌ só texto antigo    | 🟡 hash direta e indireta incompletas · doidona (esqueleto)                             | —                                                                                                                  | sem material: hash em C · Etapa 4: hash do slide com chave `int`                                 |
| [VI · TRIE, Patricia, Estruturas Nativas](VI-hash-e-trie/README.md) | —                     | ⏳ **pendente**                                                                         | —                                                                                                                  | versão nova do material ainda vai chegar                                                         |

> **O que é "Etapa 4"?** É a próxima fase da **organização deste repositório**, e não uma etapa da disciplina. Ela transforma em arquivos comentados, nas pastas das unidades, o código que hoje só existe nos slides ou no git, e corrige bugs já listados no código do professor. **Nada que coincida com atividade avaliativa em aberto entra nela** (labs, TPs, oficinas, listas).

Quando chegarem os slides novos de uma unidade, é só colocá-los na pasta `slides/` dela e atualizar a linha correspondente.

---

## 🗂️ Estrutura

```
├── 0-nivelamento/          ┐
├── I-analise-algoritmos/   │  cada unidade:
├── II-estruturas-lineares/ │    README.md   → ordem de estudo e links
├── III-ordenacao/          │    slides/     → PDFs (quando existem)
├── IV-arvores-binarias/    │    professor/  → código do professor
├── V-arvores-balanceadas/  │    estudos/    → um arquivo simples por assunto
├── VI-hash-e-trie/         ┘
├── VII-atividades/         ← labs, tps, listas, oficinas e beecrowd (este só local)
├── VIII-livros/            ← livros didáticos (local, não vai pro git)
├── IX-extras/              ← Plano de Ensino, lista de monitoria e resumo para prova
└── AEDS2-MATERIAL.md       ← texto dos slides antigos (local, não vai pro git)
```

- **`professor/`** traz o código do professor, organizado por unidade.
  - Algumas pastas são **esqueletos de exercício** e não compilam de propósito: `IV-arvores-binarias/professor/hibridas/` e `VI-hash-e-trie/professor/hash/doidona/`.
  - O README de cada unidade avisa quais são.
- **`estudos/`** traz arquivos didáticos executáveis, com comentários curtos no código; a explicação fica no README de cada pasta. A autoria está em [Uso de IA](#-uso-de-ia-regra-da-disciplina).
- **`VII-atividades/`** traz os enunciados, alguns códigos-base do professor (esqueletos de oficina) e as minhas entregas.

---

## 📝 AEDS2-MATERIAL.md (material em texto)

É um arquivo **local**: está no `.gitignore` e não vai para o GitHub. Ele guarda o **texto extraído de 82 PDFs**, e é o único lugar com o conteúdo dos slides antigos das Unidades 0 e IV–VI. Em caso de dúvida, **vale o PDF**. Duas armadilhas:

- os slides de "build progressivo" aparecem várias vezes seguidas: leia um e pule o resto;
- as seções `tp2`, `tp3` e `tp4` foram trocadas pelo texto dos enunciados atuais em 22/12/2026. O resto continua como na extração original.

| Capítulo no AEDS2-MATERIAL.md                                    | Unidade deste repo                                                  |
| ---------------------------------------------------------------- | ------------------------------------------------------------------- |
| `u00 Nivelamento` (seções `unidade00a` … `unidade00o`)           | 0                                                                   |
| `Unidade I`, `Unidade II`, `Unidade III`                         | I, II e III (mesmo texto dos PDFs em `slides/`)                     |
| `u04 Estruturas de dados básicas flexíveis` (`unidade04a` … `i`) | II, versão antiga dos T3–T5 (tem também fila em C e coleta de lixo) |
| `u05 Árvores binárias` (`unidade05a` … `g`)                      | IV                                                                  |
| `u06 Balanceamento de árvores` (`unidade06a` … `d`)              | V                                                                   |
| `u07 Tabelas e dicionários` (`unidade07a`)                       | VI (hash)                                                           |
| `u08 Árvores TRIE` (`unidade08a`, `b`)                           | VI ⏳                                                               |
| `plano`, `labs`, `listas`, `oficinas`, `tps`                     | Plano de Ensino e `VII-atividades/`                                 |

Nos capítulos antigos (`u00` a `u08`), a numeração é a **antiga** do professor. Para ir direto a uma seção: `grep -n "^## unidade06" AEDS2-MATERIAL.md`.

---

## 🎯 Avaliação (Plano de Ensino)

| O quê                                                                                          | Pontos                                          |
| ---------------------------------------------------------------------------------------------- | ----------------------------------------------- |
| Provas teóricas P1, P2, P3                                                                     | 15 cada = **45**                                |
| Laboratório L1, L2, L3 (TPs, atividades, entrevistas e prova prática)                          | 10 + 10 + 15 = **35**                           |
| Quizzes Q1, Q2, Q3 (12 quizzes semanais no laboratório, 4 por Qi, vale a média dos 3 melhores) | 5 cada = **15**                                 |
| ADA (o Plano só dá a nota; confirme o formato com o professor)                                 | **5**                                           |
| Reavaliação                                                                                    | 45, fazendo a média com as três provas teóricas |

---

## 🤖 Uso de IA (regra da disciplina)

O [Plano de Ensino](<IX-extras/Plano de Ensino.pdf>) permite usar IA como apoio ao estudo e proíbe usá-la para resolver atividade avaliativa, mesmo que só em parte, sem autorização expressa do professor. Todo uso precisa ser declarado.

**Feitos com IA (Claude):** os arquivos de `estudos/` das Unidades I a IV, reescritos simples em 23/10/2026 a partir do código dos slides e do professor, os README desta disciplina e o resumo de `IX-extras/`.

**Meus (sem IA):** os arquivos de `0-nivelamento/estudos/` e as entregas em `VII-atividades/`, menos o que está listado abaixo.

**O que o Claude fez em `VII-atividades/`:**

- em 28/09/2026, compilou e rodou as entregas, **sem alterar**, para montar o painel de status;
- em 22/12/2026, a meu pedido, alterou estes arquivos:
  - `tps/tp1/Q10/main.c`: aceita número terminado em `.` ou `,`;
  - `tps/tp2/Q02/main.c`: confere se o CSV abriu;
  - `labs/lab01/`: escreveu a versão iterativa (Q01), passou meu código recursivo para a Q02 e trocou `MyIO` por `Scanner`;
  - `Main.java`: completou os métodos que faltavam da árvore binária.

---

## ☕ Como rodar

**Java** (dentro da pasta do programa):

```bash
javac *.java && java Principal     # várias classes na pasta
java Arquivo.java                  # arquivo único, sem gerar .class
```

**C:**

```bash
gcc -Wall -o main main.c && ./main
```

**Testar como o Verde** (o corretor automático dos TPs): rode com a entrada do `pub.in` e compare com o `pub.out`. O `-w` ignora espaços e o `-B` ignora linhas em branco.

```bash
java Main < pub.in > saida.out && diff -wB saida.out pub.out
```

**Terminal:** `pwd` mostra a pasta atual, `ls -la` lista os arquivos, `cd pasta` entra, `cd ..` volta, `cp` copia, `mv` move ou renomeia, `rm` apaga e `man comando` abre a ajuda.

**Encoding:** os `pub.in` do professor costumam estar em ISO-8859-1, e o Mac usa UTF-8.

```bash
file --mime-encoding pub.in                          # descobre o encoding
iconv -f ISO-8859-1 -t UTF-8 pub.in > pub-utf8.in    # converte para ler no editor
```

Em Java, leia com `new Scanner(System.in, "ISO-8859-1")`.

**Depurar C (gdb):** compile com `-g`. No Linux, use `gdb ./main`; no Mac, `lldb ./main`. Nos dois, `b main` para no início, `run` roda, `n` anda uma linha, `p variavel` mostra o valor e `bt` mostra as chamadas.

**Casos especiais:**

- **Mac em português:** o Java imprime `5,10` no lugar de `5.10`, e o `diff` acusa erro. Para testar localmente, rode com `java -Duser.language=en -Duser.country=US Main < pub.in`. O Verde roda em Linux e não tem esse problema.
- **C do professor no Mac:** funções chamadas `heapsort`, `mergesort` ou `radixsort` batem com o `<stdlib.h>` do macOS. Compile com `gcc -D_POSIX_C_SOURCE=200809L ...`.

---

## 📄 Licença

[MIT](../../LICENSE) para o meu código e os meus textos. Os slides, os enunciados, as pastas `professor/` e o resto do material do professor continuam sendo dele.
