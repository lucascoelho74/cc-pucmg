# Atividades: painel de status

Aqui ficam os **labs** (roteiros de laboratório), os **TPs** (trabalhos práticos corrigidos no **Verde**, o corretor automático da disciplina: veja [como rodar › Testar como o Verde](../README.md#-como-rodar)), as **listas** de exercícios, as **oficinas** e os problemas do **beecrowd**. O status de cada um foi conferido com IA em 28/09/2026.

Como compilar e testar: [como rodar › Java](../README.md#-como-rodar), [como rodar › C](../README.md#-como-rodar) e [como rodar › Testar](../README.md#-como-rodar) (`< pub.in` e `diff`).

> ⚠️ **Integridade acadêmica.** Estas atividades são avaliativas ou pessoais. O Plano de Ensino proíbe usar IA para resolvê-las, mesmo que só em parte, salvo autorização expressa do professor. Por isso este README só organiza, descreve e aponta avisos. Não traz soluções nem dicas. Regra de IA e declaração de uso: [README raiz](../README.md#-uso-de-ia-regra-da-disciplina).

**Status:** ✅ resolvido (compila e passa no `pub.out` local) · 🟡 tentativa ou parcial · ⬜ só enunciado · ⚠️ arquivo com problema · ⏳ material pendente

**Unidades:** [0](../0-nivelamento/README.md) · [I](../I-analise-algoritmos/README.md) · [II](../II-estruturas-lineares/README.md) · [III](../III-ordenacao/README.md) · [IV](../IV-arvores-binarias/README.md) · [V](../V-arvores-balanceadas/README.md) · [VI](../VI-hash-e-trie/README.md)

## Labs

| Lab | Assunto | Unidade | Linguagem | Status | Arquivos |
|---|---|---|---|---|---|
| lab01 | Aquecimento: contar maiúsculas lendo até `FIM`. Q1 iterativo, Q2 recursivo, Q3 e Q4 as mesmas em C | 0 | Java + C | 🟡 1 de 4 | [PDF](labs/lab01/lab01.pdf) · [LAB01Q01Aquecimento.java](<labs/lab01/LAB01Q01 - Aquecimento Interativo/LAB01Q01Aquecimento.java>) · [pub.in](labs/lab01/pub.in) · [pub.out](labs/lab01/pub.out) |
| lab02 | Leitura até EOF. Q1 Combinador, Q2 Sequência Espelho | 0 | Q1 C, Q2 Java | ⬜ | [PDF](labs/lab02/lab02.pdf) · [Q01](<labs/lab02/LAB02Q01 - Combinador em C/>) · [Q02](<labs/lab02/LAB02Q02 - Sequencia Espelho em Java/>) (pub.in/out) |
| lab03 | *Sort! Sort!! e Sort!!!*: ordenar pelo módulo M, com desempates. A análise de complexidade vai em comentário | I · III | não especificada | ⬜ | [PDF](labs/lab03/lab03.pdf) · [pub.in/out](<labs/lab03/LAB03Q01 - Sort sort sort/>) |
| lab04 | Grid de Largada: número mínimo de ultrapassagens. A análise de complexidade vai em comentário | I · III | não especificada | ⬜ | [PDF](labs/lab04/lab04.pdf) · [pub.in/out](<labs/lab04/LAB04 - Grid de Largada/>) |
| lab05 | Quicksort com 4 escolhas de pivô, medição de tempo e relatório com gráfico | III | Java¹ | 🟡 tentativa em andamento | [PDF](labs/lab05/lab05.pdf) · [QuickSort.java](labs/lab05/QuickSort.java) |
| labAVL | AVL a partir da ABP: nível, fator de balanceamento, rotações | V | Java¹ | ⬜ | [PDF](labs/labAVL/Laboratorio_AVL_v2.pdf) |
| labBicolor | Bicolor a partir da ABP: `isNoTipo4`, `fragmentar`, 4 rotações, `balancear` | V | Java¹ | ⬜ | [PDF](labs/labBicolor/Laboratorio_Bicolor_v2.pdf) |
| labHash | Hash com chave `String` (países): área de reserva, rehash e encadeamento | VI | Java¹ | ⬜ | [PDF](labs/labHash/Laboratorio_Hash_v2.pdf) |
| labArvoreTrie | Trie com os filhos em hash, em lista encadeada e em árvore binária | VI ⏳ | Java¹ | ⬜ | [PDF](labs/labArvoreTrie/Laboratorio_Arvore_Trie.pdf) |

- **lab01:** as 4 questões usam o mesmo `pub.in`/`pub.out`, que estão na raiz do lab (acentos e charset: [como rodar › Encoding](../README.md#-como-rodar)). O arquivo da pasta Q01 é **recursivo**, ou seja, responde a Q02, e usa `MyIO`. Ele só compila junto com o `MyIO.java` do professor, que não está no repositório. O nome da pasta diz "Interativo", mas o PDF diz "Iterativo".
- **lab05:** `QuickSort.java` (veio da antiga pasta `ordenacao/`) é a sua tentativa em andamento (🟡). Entrega via Canvas até 29/09: confira você mesmo o arquivo contra os itens do PDF.
- ¹ O PDF não nomeia a linguagem, mas as assinaturas pedidas (`public`, `String[]`, `int[] array`) são de Java.
- Material do professor relacionado: [V/professor/](../V-arvores-balanceadas/professor/), [VI/professor/hash](../VI-hash-e-trie/professor/hash/) (com chaves `int`) e [VI/professor/trie](../VI-hash-e-trie/professor/trie/) ⏳.

## TPs

Status = compila, roda com `< pub.in` e bate com o `pub.out` no `diff` local, no Mac (conferido com IA em 28/09/2026; como testar: [como rodar › Testar](../README.md#-como-rodar)). Isso **não** é a nota do Verde.

> ⚠️ **TP3 × TP2.** Os PDFs parecem não ter acompanhado o TP2 novo. O TP3 cita as questões "Quicksort" e "Heapsort" do TP02, que não existem no PDF atual do TP2. Ele também usa o atributo `nome`, que `Veiculo` não tem, e as Q5, Q6 e Q8 repetem as Q11, Q12 e Q13 do TP2. O TP4 ainda fala em "restaurantes". Vale confirmar com o professor.

### TP1: strings, iterativo e recursivo ([enunciado](tps/tp1/enunciado.pdf))

| Q | Assunto | Linguagem | Status |
|---|---|---|---|
| [Q01](tps/tp1/Q01/Main.java) | Ciframento de César | Java | ✅ (restaurada, ver abaixo) |
| [Q02](tps/tp1/Q02/Main.java) | Alteração Aleatória (seed 4) | Java | ✅ |
| [Q03](tps/tp1/Q03/Main.java) | Is (vogais, consoantes, inteiro, real) | Java | ✅ |
| [Q04](tps/tp1/Q04/main.c) | Inversão de String | C | ✅ |
| [Q05](tps/tp1/Q05/main.c) | Soma de Dígitos | C | ✅ |
| [Q06](tps/tp1/Q06/main.c) | Verificação de Anagrama | C | ✅ |
| [Q07](tps/tp1/Q07/main.c) | Substring mais longa sem repetição | C | ✅ |
| [Q08](tps/tp1/Q08/Main.java) | Validação de Senha | Java | ✅ |
| [Q09](tps/tp1/Q09/main.c) | César (recursivo) | C | ✅ |
| [Q10](tps/tp1/Q10/main.c) | Is (recursivo) | C | 🟡 não passa em todo o `pub.out` local (rode o `diff`) |
| [Q11](tps/tp1/Q11/Main.java) | Inversão de String (recursivo) | Java | ✅ |
| [Q12](tps/tp1/Q12/Main.java) | Soma de Dígitos (recursivo) | Java | ✅ |

- **Q01:** tinha sido sobrescrita com um rascunho do TP2 (`Data`/`Veiculo`) no commit `7ab7b4f` (v2.0). Em 28/09/2026, a pedido do aluno, foi **restaurada sem alterações** a versão original dele (commit `955e8b0`, v1.7), que passa no `pub.out` local. O rascunho do TP2 continua no histórico: `git show 7ab7b4f:2_Periodo/Algoritmos_e_Estruturas_de_Dados_2/tps/tp1/Q01/Main.java`.

### TP2: dataset de veículos ([enunciado](tps/tp2/enunciado.pdf))

| Q | Assunto | Linguagem | Status |
|---|---|---|---|
| [Q01](tps/tp2/Q01/Main.java) | Modelagem (`Data`, `Veiculo`) + pesquisa sequencial por id | Java | ✅* |
| [Q02](tps/tp2/Q02/main.c) | Modelagem com `struct` | C | ✅ |
| [Q03](tps/tp2/Q03/main.c) | Seleção, chave `modelo` | C | ✅ |
| [Q04](tps/tp2/Q04/Main.java) | Inserção, chave `marca` | Java | ✅* |
| [Q05](tps/tp2/Q05/main.c) | Counting Sort, chave `cilindros` | C | ✅ |
| [Q06](tps/tp2/Q06/main.c) | Radixsort, chave `ano` | C | ✅ |
| [Q07](tps/tp2/Q07/Main.java) | Bucketsort, `cilindrada`/8.1, 10 baldes | Java | ✅* |
| [Q08](tps/tp2/Q08/main.c) | Pesquisa binária por `modelo` | C | ✅ |
| [Q09](tps/tp2/Q09/Main.java) | Lista sequencial (II, I*, IF, RI, R*, RF) | Java | ✅* |
| [Q10](tps/tp2/Q10/main.c) | Fila circular sequencial (capacidade 5) | C | ✅ |
| [Q11](tps/tp2/Q11/main.c) | Lista simplesmente encadeada | C | ✅ |
| [Q12](tps/tp2/Q12/Main.java) | Pilha encadeada | Java | ✅* |
| [Q13](tps/tp2/Q13/Main.java) | Lista dupla encadeada | Java | ✅* |

- **✅\* = testado com locale US:** no Mac em pt_BR, rode as questões Java com `java -Duser.language=en -Duser.country=US …` para comparar com o `pub.out` ([como rodar › Java](../README.md#-como-rodar)). É ajuste do ambiente de teste local, não do código.
- **Dataset:** todas leem `/tmp/veiculos.csv`, que é onde o Verde coloca o arquivo. Para testar, rode `cp tps/tp2/veiculos.csv /tmp/`.
- **Log `matrícula_<alg>.txt`:** o PDF atual do TP2 **não** pede esse arquivo. Quem pede são o TP3 e o TP4.
- `tps/tp2/meu.out` é uma saída antiga de teste, ignorada pelo `.gitignore`.

### TP3 e TP4: só enunciado (ainda sem pastas `QNN`)

| TP | Q | Assunto | Linguagem |
|---|---|---|---|
| [TP3](tps/tp3/enunciado.pdf) | 1–4 | Ordenação PARCIAL (k = 10): seleção, inserção, quicksort, heapsort | Java, C, Java, C |
| TP3 | 5–8 | Lista, pilha, fila e lista dupla flexíveis | C, Java, C, Java |
| TP3 | 9 | Matriz dinâmica (encadeada): somar, multiplicar, diagonais | Java |
| TP3 | 10–11 | Seleção com lista flexível · Quicksort com lista dupla | C, Java |
| TP3 | 12–13 | Árvore binária com caminho de pesquisa | Java, C |
| [TP4](tps/tp4/enunciado.pdf) | 1–2 | Árvore AVL · Árvore Bicolor | Java, C |
| TP4 | 3–5 | Hash direta com reserva (31+19) · com rehash (83) · indireta com lista (31) | C, Java, C |
| TP4 | 6–7 | Híbridas: árvore de árvores · árvore de listas | Java, C |
| TP4 | 8–10 | Trie com hash · com lista flexível · com árvore binária ⏳ | Java, C, Java |

- Os dois exigem o log `matrícula_<algoritmo>.txt`, com os campos separados por `\t`.
- Divergências entre estes PDFs e o TP2 atual: veja o aviso **TP3 × TP2** no início desta seção.

## Listas

| Lista | Assunto | Unidade | Status |
|---|---|---|---|
| [lista01](listas/lista01.pdf) | Fundamentos de análise de complexidade: somatórios (forma fechada, P2, indução), Θ/O/Ω e função de complexidade de trechos de código. São 13 questões, com as respostas no fim do PDF | I | ⬜ |
| [lista02](listas/lista02.pdf) | TADs lineares sequenciais em Java e C: `ListaLinear`, `ListaLinearOrdenada`, `PilhaLinear`, `FilaLinear` e `FilaCircular`. São 18 questões | II | ⬜ |

## Oficinas

| Oficina | Assunto | Unidade | O que tem |
|---|---|---|---|
| R1 · Oficina1 | Manipulação de somatórios (propriedades e perturbação) | I | [lista](oficinas/Rodada1/Oficina1/Lista1_OficinaAEDs2.pdf) · [PDF de soluções](oficinas/Rodada1/Oficina1/Lista1_OficinaAEDs2_solucoes.pdf) |
| R1 · Oficina2 | Estruturas lineares. Em C: tarefas com pilha estática, fila circular e lista ordenada (menu). Em Java: pilha, fila, fila circular, lista ordenada, lista redimensionável e fila de prioridade | II | [PDF C](oficinas/Rodada1/Oficina2/Lista2_OficinaAEDs2-c.pdf) · [PDF Java](oficinas/Rodada1/Oficina2/Lista2_OficinaAEDs2-java.pdf) · [exerc1.c](oficinas/Rodada1/Oficina2/codigo_base/exerc1.c): esqueleto do professor com 9 `TO DO` e 4 avisos no `gcc -Wall` |
| R1 · Oficina3 | Ordenação com vários critérios: ranking de jogadores (Java), lista telefônica econômica (adaptada do beecrowd 1211; Java ou C) e largada de corrida (C) | I · III | [PDF](oficinas/Rodada1/Oficina3/Lista3_OficinaAEDs2.pdf) · [entradas_e_saidas/](oficinas/Rodada1/Oficina3/entradas_e_saidas/) (pub.in/out dos 3 exercícios) |
| R1 · Oficina4 | Quicksort com pivô central · Heapsort de objetos `Pedido` | III | [PDF](oficinas/Rodada1/Oficina4/Lista4_OficinaAEDs2.pdf) |
| R1 · Oficina5 | Menor distância a partir de BH com uma min-heap própria | III | [PDF](oficinas/Rodada1/Oficina5/Lista5_OficinaAEDs2_2025_2.pdf) · [CaminhoMinimo.java](oficinas/Rodada1/Oficina5/codigo_base/CaminhoMinimo.java): esqueleto que compila, com heap e `pop` marcados como `TO DO` |
| R2 · Oficina1 | Lista simplesmente encadeada em C (`Celula*`, primeiro/último) | II | [lista.c](oficinas/Rodada2/Oficina1/lista.c): compila sem avisos e tem `main`, mas ⚠️ não segue o slide (sem célula-cabeça). Sem enunciado no repositório |
| R2 · Oficina2 | Matriz encadeada em C (`sup`/`inf`/`esq`/`dir`) | II | [matrizFlexivel.c](oficinas/Rodada2/Oficina2/matrizFlexivel.c): compila sem avisos e tem `main`. Sem enunciado |
| R3 · aulão | Alvinegra: contar nós brancos até as folhas | V | [Alvinegra.java](oficinas/Rodada3/aulao/Alvinegra.java): compila e não tem `main`. Sem enunciado |
| R3 · aulão | "Doidona": busca por letra, depois hash T1, depois … | VI | [Doidona.java](oficinas/Rodada3/aulao/Doidona.java): esqueleto; ⚠️ não compila sozinho. Sem enunciado |

## Beecrowd

São 61 problemas, e cada pasta tem um `enunciado.txt` reescrito para estudo, com o link oficial. Só 7 pastas têm código.

**Como começar um problema:**

```sh
cd atividades/beecrowd
cp _modelo/Main.java "1068 Balanço de Parênteses I/"   # aspas: os nomes têm espaço/acento
```

No Mac em pt_BR, o `Scanner.nextDouble()` falha ao ler `2.00`: veja [como rodar › Java](../README.md#-como-rodar) (vírgula no lugar do ponto).

**Com código** (saída conferida com IA em 28/09/2026 contra o exemplo do `enunciado.txt`):

| Problema | Unidade/assunto | Status |
|---|---|---|
| [1000 Hello World!](<beecrowd/1000 Hello World!/Main.java>) | 0 · saída | ✅ bate com o exemplo |
| [1001 Extremamente Básico](<beecrowd/1001 Extremamente Básico/Main.java>) | 0 · E/S | ✅ bate com o exemplo |
| [1002 Área do Círculo](<beecrowd/1002 Área do Círculo/Main.java>) | 0 · E/S com `double` | 🟡 formato de saída: imprime `A = 12.56636`, o esperado é `A=12.5664` |
| [1006 Média 2](<beecrowd/1006 Média 2/Main.java>) | 0 · E/S com `double` | 🟡 formato de saída: imprime `MEDIA =6.3`, o esperado é `MEDIA = 6.3` (1 casa) |
| [1010 Cálculo Simples](<beecrowd/1010 Cálculo Simples/Main.java>) | 0 · E/S | ⚠️ não compila: 6 erros `int/double cannot be dereferenced` |
| [1017 Gasto de Combustível](<beecrowd/1017 Gasto de Combustível/Main.java>) | 0 · E/S | 🟡 compila, mas não lê a entrada: imprime `0.0`, o esperado é `70.833` |
| [1340 Eu Posso Adivinhar a Estrutura de Dados!](<beecrowd/1340 Eu Posso Adivinhar a Estrutura de Dados!/Sacola.java>) | II · pilha, fila e fila de prioridade | 🟡 `Sacola.java` (veio da Oficina 3) acerta o exemplo, mas não é uma solução completa. A classe se chama `Sacola`, e o beecrowd espera `Main` |

**Só enunciado**, agrupados por unidade:

| Problemas | Unidade/assunto | Status |
|---|---|---|
| [1018](<beecrowd/1018 Cédulas/enunciado.txt>) · [1021](<beecrowd/1021 Notas e Moedas/enunciado.txt>) · [1035](<beecrowd/1035 Teste de Seleção 1/enunciado.txt>) · [1038](<beecrowd/1038 Lanche/enunciado.txt>) · [1043](<beecrowd/1043 Triângulo/enunciado.txt>) · [1059](<beecrowd/1059 Números Pares/enunciado.txt>) · [1064](<beecrowd/1064 Positivos e Média/enunciado.txt>) · [1071](<beecrowd/1071 Soma de Ímpares Consecutivos I/enunciado.txt>) · [1073](<beecrowd/1073 Quadrado de Pares/enunciado.txt>) · [1078](<beecrowd/1078 Tabuada/enunciado.txt>) · [1114](<beecrowd/1114 Senha Fixa/enunciado.txt>) · [1116](<beecrowd/1116 Dividindo X por Y/enunciado.txt>) · [1131](<beecrowd/1131 Grenais/enunciado.txt>) · [1132](<beecrowd/1132 Múltiplos de 13/enunciado.txt>) · [1133](<beecrowd/1133 Resto da Divisão/enunciado.txt>) · [1149](<beecrowd/1149 Somando Inteiros Consecutivos/enunciado.txt>) · [1160](<beecrowd/1160 Crescimento Populacional/enunciado.txt>) | 0 · revisão de AEDs I: E/S, condicionais, laços | ⬜ |
| [1026](<beecrowd/1026 Carrega ou não Carrega/enunciado.txt>) · [1029](<beecrowd/1029 Fibonacci, Quantas Chamadas/enunciado.txt>) · [1151](<beecrowd/1151 Fibonacci Fácil/enunciado.txt>) · [1161](<beecrowd/1161 Soma de Fatoriais/enunciado.txt>) · [1164](<beecrowd/1164 Número Perfeito/enunciado.txt>) · [1165](<beecrowd/1165 Número Primo/enunciado.txt>) · [1176](<beecrowd/1176 Fibonacci em Vetor/enunciado.txt>) · [1221](<beecrowd/1221 Primo Rápido/enunciado.txt>) | 0 · matemática, bits e recursividade | ⬜ |
| [1173](<beecrowd/1173 Preenchimento de Vetor I/enunciado.txt>) · [1175](<beecrowd/1175 Troca em Vetor I/enunciado.txt>) · [1180](<beecrowd/1180 Menor e Posição/enunciado.txt>) · [1181](<beecrowd/1181 Linha na Matriz/enunciado.txt>) · [1183](<beecrowd/1183 Acima da Diagonal Principal/enunciado.txt>) · [1187](<beecrowd/1187 Área Superior/enunciado.txt>) | 0 · vetores e matrizes 12×12 | ⬜ |
| [1234](<beecrowd/1234 Sentença Dançante/enunciado.txt>) · [1238](<beecrowd/1238 Combinador/enunciado.txt>) · [1272](<beecrowd/1272 Mensagem Oculta/enunciado.txt>) · [1273](<beecrowd/1273 Justificador/enunciado.txt>) · [1607](<beecrowd/1607 Avance as Letras/enunciado.txt>) | 0 · strings (o 1238 é o mesmo problema do lab02 Q1) | ⬜ |
| [1025](<beecrowd/1025 Onde está o Mármore/enunciado.txt>) · [1042](<beecrowd/1042 Sort Simples/enunciado.txt>) · [1162](<beecrowd/1162 Organizador de Vagões/enunciado.txt>) · [1244](<beecrowd/1244 Ordenação por Tamanho/enunciado.txt>) · [1258](<beecrowd/1258 Camisetas/enunciado.txt>) · [1259](<beecrowd/1259 Pares e Ímpares/enunciado.txt>) · [1548](<beecrowd/1548 Fila do Recreio/enunciado.txt>) | I · ordenação e pesquisa | ⬜ |
| [1023](<beecrowd/1023 Estiagem/enunciado.txt>) · [1245](<beecrowd/1245 Botas Perdidas/enunciado.txt>) | I · contagem e ordenação linear | ⬜ |
| [1068](<beecrowd/1068 Balanço de Parênteses I/enunciado.txt>) · [1069](<beecrowd/1069 Diamantes e Areia/enunciado.txt>) · [1077](<beecrowd/1077 Infixa para Posfixa/enunciado.txt>) · [1110](<beecrowd/1110 Jogando Cartas Fora/enunciado.txt>) · [2929](<beecrowd/2929 Menor da Pilha/enunciado.txt>) | II · pilha e fila | ⬜ |
| [1088](<beecrowd/1088 Bolhas e Baldes/enunciado.txt>) | III · ordenação eficiente (inversões, N até 10⁵) | ⬜ |
| [1256](<beecrowd/1256 Tabelas Hash/enunciado.txt>) · [1257](<beecrowd/1257 Array Hash/enunciado.txt>) · [1281](<beecrowd/1281 Ida à Feira/enunciado.txt>) | VI · hash | ⬜ |

## O que ainda falta

**Trabalho do aluno** (tarefa sua, não da IA): tudo que está 🟡, ⬜ ou ⚠️ nas tabelas acima.

**Organização:**
- O beecrowd 1211 (Oficina3, exercício 2) não tem pasta em `beecrowd/`.
- As pastas `tps/tp3` e `tps/tp4` só têm o `enunciado.pdf`.

**📦 Etapa 4:** é a próxima fase da organização deste repositório, não uma etapa da disciplina (definição no [README raiz](../README.md)). O material de estudo vai para as pastas das unidades, nunca para esta, e atividade avaliativa nunca entra nela. Veja a seção "O que ainda falta" do README de cada unidade (links no topo).

**⏳ Pendente (versão nova do material vai chegar):** TRIE, Patricia e Estruturas Nativas. Afeta o labArvoreTrie e as Q8–Q10 do TP4.
