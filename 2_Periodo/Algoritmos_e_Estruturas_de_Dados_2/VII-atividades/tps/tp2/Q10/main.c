#include <stdio.h>
#include <stdlib.h>
#include <string.h>
#include <stdbool.h>

// gcc Q10/main.c -o main
// ./main < Q10/pub.in > meu.out
// diff meu.out Q10 / pub.out

#define MAX 100
#define MAX_COMB 5
#define MAX_VEIC 1000
#define TAM_LINHA 1000

typedef struct
{
    int ano;
    int mes;
    int dia;
} Data;

typedef struct
{
    int id;
    char marca[MAX];
    char modelo[MAX];
    int ano;
    char categoria[MAX];
    char combustivel[MAX_COMB][MAX];
    int nCombustivel; // quantos combustiveis o veiculo tem
    int cilindros;
    double cilindrada;
    char transmissao[MAX];
    char tracao[MAX];
    double consumoCidade;
    double consumoEstrada;
    double co2;
    bool turbo;
    Data dataRegistro;
} Veiculo;

// recebe no formato AAAA-MM-DD
Data parseData(char *s)
{
    Data d;
    sscanf(s, "%d-%d-%d", &d.ano, &d.mes, &d.dia);
    return d;
} // end parseData

// escreve no buffer a data no formato DD/MM/AAAA
void formatData(Data d, char *buffer)
{
    sprintf(buffer, "%02d/%02d/%04d", d.dia, d.mes, d.ano);
} // end formatData

// recebe uma linha do csv e monta o veiculo
Veiculo *parseVeiculo(char *s)
{
    Veiculo *v = (Veiculo *)malloc(sizeof(Veiculo));
    char combustiveis[MAX], turbo[10], data[20];

    // %[^,] le tudo ate a proxima virgula (aceita espaco, ex: "Natural Gas")
    // %99[^,] limita a 99 chars para nao estourar os vetores de tamanho MAX
    sscanf(s, "%d,%99[^,],%99[^,],%d,%99[^,],%99[^,],%d,%lf,%99[^,],%99[^,],%lf,%lf,%lf,%9[^,],%19s",
           &v->id, v->marca, v->modelo, &v->ano, v->categoria, combustiveis, &v->cilindros,
           &v->cilindrada, v->transmissao, v->tracao, &v->consumoCidade, &v->consumoEstrada,
           &v->co2, turbo, data);

    // separa os combustiveis pelo ; ex: Gasoline;Electricity
    // strtok ja devolve o pedaco sem o ';', entao basta copiar
    // (strcpy nao e permitido; sprintf com "%s" faz a mesma copia)
    v->nCombustivel = 0;
    char *comb = strtok(combustiveis, ";");
    while (comb != NULL && v->nCombustivel < MAX_COMB)
    {
        sprintf(v->combustivel[v->nCombustivel], "%s", comb);
        v->nCombustivel++;
        comb = strtok(NULL, ";");
    } // end while

    v->turbo = (strcmp(turbo, "true") == 0);
    v->dataRegistro = parseData(data);
    return v;
} // end parseVeiculo

// escreve no buffer o veiculo no formato pedido pelo enunciado
void formatVeiculo(Veiculo v, char *buffer)
{
    char data[20];
    formatData(v.dataRegistro, data);

    // monta a lista de combustiveis separados por virgula
    char combustiveis[MAX_COMB * MAX];
    int tam = sprintf(combustiveis, "%s", v.combustivel[0]);
    for (int i = 1; i < v.nCombustivel; i++)
    {
        tam += sprintf(combustiveis + tam, ",%s", v.combustivel[i]);
    } // end for

    // so aponta para o texto certo, sem copiar nada
    const char *turbo = "false";
    if (v.turbo)
    {
        turbo = "true";
    } // end if

    sprintf(buffer, "[%d ## %s ## %s ## %d ## %s ## [%s] ## %d ## %.1f ## %s ## %s ## %.2f ## %.2f ## %.1f ## %s ## %s]",
            v.id, v.marca, v.modelo, v.ano, v.categoria, combustiveis, v.cilindros, v.cilindrada,
            v.transmissao, v.tracao, v.consumoCidade, v.consumoEstrada, v.co2, turbo, data);
} // end formatVeiculo

// le o csv inteiro, guarda em n a quantidade lida e devolve o vetor de veiculos
Veiculo *lerCsv(const char *caminhoArquivo, int *n)
{
    Veiculo *veiculos = (Veiculo *)malloc(MAX_VEIC * sizeof(Veiculo));
    char linha[TAM_LINHA];
    *n = 0;

    FILE *arq = fopen(caminhoArquivo, "r");
    if (arq == NULL)
    {
        printf("Erro ao abrir %s\n", caminhoArquivo);
        exit(1);
    } // end if

    fgets(linha, TAM_LINHA, arq); // pula o cabecalho
    while (*n < MAX_VEIC && fgets(linha, TAM_LINHA, arq) != NULL)
    {
        Veiculo *v = parseVeiculo(linha);
        veiculos[*n] = *v; // copia o conteudo para o vetor
        free(v);           // libera o que o parseVeiculo alocou
        (*n)++;
    } // end while

    fclose(arq);
    return veiculos;
} // end lerCsv

// indica se chegou no fim da entrada
bool ehFim(int id)
{
    return (id == -1);
} // end ehFim

// pesquisa sequencial pelo id, devolve a posicao ou -1 se nao encontrar
int pesquisar(Veiculo *veiculos, int n, int id)
{
    int resp = -1;
    for (int i = 0; i < n && resp == -1; i++)
    {
        if (veiculos[i].id == id)
        {
            resp = i;
        } // end if
    } // end for
    return resp;
} // end pesquisar

// Fila circular

#define TAM_FILA 6 // 5 posicoes uteis + 1 sempre vazia para diferenciar fila cheia de vazia

typedef struct
{
    Veiculo *array[TAM_FILA]; // guarda so o endereco de cada veiculo
    int primeiro;             // remove do indice primeiro
    int ultimo;               // insere no indice ultimo
} Fila;

// deixa a fila vazia
void iniciarFila(Fila *fila)
{
    fila->primeiro = 0;
    fila->ultimo = 0;
} // end iniciarFila

// indica se a fila esta vazia
bool filaVazia(Fila *fila)
{
    return (fila->primeiro == fila->ultimo);
} // end filaVazia

// indica se a fila esta cheia (ja tem 5 veiculos)
bool filaCheia(Fila *fila)
{
    return (((fila->ultimo + 1) % TAM_FILA) == fila->primeiro);
} // end filaCheia

// enfileira o veiculo no fim da fila; devolve false se a fila estiver cheia
bool inserir(Fila *fila, Veiculo *veiculo)
{
    bool resp = false;
    if (!filaCheia(fila))
    {
        fila->array[fila->ultimo] = veiculo;
        fila->ultimo = (fila->ultimo + 1) % TAM_FILA; // da a volta no fim do arranjo
        resp = true;
    } // end if
    return resp;
} // end inserir

// desenfileira e devolve o primeiro veiculo da fila, ou NULL se ela estiver vazia
Veiculo *remover(Fila *fila)
{
    Veiculo *resp = NULL;
    if (!filaVazia(fila))
    {
        resp = fila->array[fila->primeiro];
        fila->primeiro = (fila->primeiro + 1) % TAM_FILA; // da a volta no fim do arranjo
    } // end if
    return resp;
} // end remover

// mostra os veiculos da fila do primeiro ao ultimo, um por linha
void mostrar(Fila *fila)
{
    char buffer[1000];
    for (int i = fila->primeiro; i != fila->ultimo; i = (i + 1) % TAM_FILA)
    {
        formatVeiculo(*fila->array[i], buffer);
        printf("%s\n", buffer);
    } // end for
} // end mostrar

// mostra a marca e o modelo de um veiculo removido; nao faz nada se nada foi removido
void mostrarRemovido(Veiculo *veiculo)
{
    if (veiculo != NULL)
    {
        printf("(R)%s %s\n", veiculo->marca, veiculo->modelo);
    } // end if
} // end mostrarRemovido

// enfileira o veiculo; se a fila estiver cheia, antes remove o primeiro e mostra quem saiu
void enfileirar(Fila *fila, Veiculo *veiculo)
{
    if (filaCheia(fila))
    {
        mostrarRemovido(remover(fila));
    } // end if
    inserir(fila, veiculo);
} // end enfileirar

// le os ids e os comandos I/R, aplica na fila e mostra a fila no final
int main()
{
    int n, id, quantidade;
    char comando[10];
    Fila fila;
    Veiculo *veiculos = lerCsv("/tmp/veiculos.csv", &n); // versao do Verde
    // Veiculo *veiculos = lerCsv("veiculos.csv", &n); -> versao local

    iniciarFila(&fila);

    // 1) primeira parte: enfileira cada veiculo pesquisado
    while (scanf("%d", &id) == 1 && !ehFim(id))
    {
        int pos = pesquisar(veiculos, n, id);
        if (pos != -1)
        {
            enfileirar(&fila, &veiculos[pos]);
        } // end if
    } // end while

    // 2) segunda parte: quantidade de comandos e, em seguida, um comando por linha
    if (scanf("%d", &quantidade) != 1)
    {
        quantidade = 0;
    } // end if

    for (int c = 0; c < quantidade && scanf("%9s", comando) == 1; c++)
    {
        if (strcmp(comando, "I") == 0)
        {
            scanf("%d", &id);
            int pos = pesquisar(veiculos, n, id);
            if (pos != -1)
            {
                enfileirar(&fila, &veiculos[pos]);
            } // end if
        }
        else if (strcmp(comando, "R") == 0)
        {
            mostrarRemovido(remover(&fila));
        } // end if
    } // end for

    // 3) mostra o que sobrou na fila, do primeiro ao ultimo
    mostrar(&fila);

    free(veiculos);
    return 0;
} // end main
