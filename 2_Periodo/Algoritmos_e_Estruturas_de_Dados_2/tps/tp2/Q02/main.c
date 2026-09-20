#include <stdio.h>
#include <stdlib.h>
#include <string.h>

// gcc main.c -o main
// ./main < Q02/pub.in > meu.out
// diff meu.out Q02/pub.out

#define MAX_VEICULOS 1000
#define MAX_COMBUSTIVEIS 5
#define TAM_STRING 100
#define TAM_LINHA 500
#define TAM_SAIDA 1000
#define NUM_CAMPOS 17

int tamanho(char vet[])
{
    int tam = 0;
    while (vet[tam] != '\0')
    {
        tam++;
    } // end while
    return tam;
} // end tamanho

typedef struct
{
    int ano;
    int mes;
    int dia;
} Data;

Data parseData(char s[])
{
    Data d;
    d.ano = 0;
    d.mes = 0;
    d.dia = 0;
    sscanf(s, "%d-%d-%d", &d.ano, &d.mes, &d.dia);

    return d;
} // end parseData

void formatData(Data d, char buffer[])
{
    sprintf(buffer, "%02d/%02d/%04d", d.dia, d.mes, d.ano);
} // end formatData

// ------------------------------------------------------------- Veiculo

typedef struct
{
    int id;
    char marca[TAM_STRING];
    char modelo[TAM_STRING];
    int ano;
    char categoria[TAM_STRING];
    char combustivel[MAX_COMBUSTIVEIS][TAM_STRING];
    int numCombustiveis; // em C o arranjo nao guarda o proprio tamanho
    int cilindros;
    double cilindrada;
    char transmissao[TAM_STRING];
    char tracao[TAM_STRING];
    double consumoCidade;
    double consumoEstrada;
    double co2;
    int turbo;
    Data dataRegistro;
} Veiculo;

Veiculo *parseVeiculo(char s[])
{
    Veiculo *v;
    char combustiveis[TAM_STRING];
    char turbo[TAM_STRING];
    char *token;
    int lidos;

    v = (Veiculo *)malloc(sizeof(Veiculo));

    // um unico sscanf le a linha inteira: %99[^,] copia ate a proxima virgula
    lidos = sscanf(s, "%d,%99[^,],%99[^,],%d,%99[^,],%99[^,],%d,%lf,%99[^,],%99[^,],%lf,%lf,%lf,%99[^,],%d-%d-%d",
                   &v->id, v->marca, v->modelo, &v->ano, v->categoria, combustiveis,
                   &v->cilindros, &v->cilindrada, v->transmissao, v->tracao,
                   &v->consumoCidade, &v->consumoEstrada, &v->co2, turbo,
                   &v->dataRegistro.ano, &v->dataRegistro.mes, &v->dataRegistro.dia);

    if (lidos != NUM_CAMPOS)
    {
        free(v);
        return NULL;
    } // end if

    v->turbo = (strcmp(turbo, "true") == 0);

    // o combustivel e o unico campo que pode ter varios valores, separados por ';'
    v->numCombustiveis = 0;
    token = strtok(combustiveis, ";");
    while (token != NULL && v->numCombustiveis < MAX_COMBUSTIVEIS)
    {
        sprintf(v->combustivel[v->numCombustiveis], "%s", token);
        v->numCombustiveis++;
        token = strtok(NULL, ";");
    } // end while

    return v;
} // end parseVeiculo

void formatVeiculo(Veiculo v, char buffer[])
{
    char data[TAM_STRING];
    int i;

    formatData(v.dataRegistro, data);

    sprintf(buffer, "[%d ## %s ## %s ## %d ## %s ## [",
            v.id, v.marca, v.modelo, v.ano, v.categoria);

    for (i = 0; i < v.numCombustiveis; i++)
    {
        if (i > 0)
        {
            sprintf(buffer + tamanho(buffer), ",");
        } // end if
        sprintf(buffer + tamanho(buffer), "%s", v.combustivel[i]);
    } // end for

    sprintf(buffer + tamanho(buffer), "] ## %d ## %.1f ## %s ## %s ## %.2f ## %.2f ## %.1f ## %s ## %s]",
            v.cilindros, v.cilindrada, v.transmissao, v.tracao, v.consumoCidade,
            v.consumoEstrada, v.co2, v.turbo ? "true" : "false", data);
} // end formatVeiculo

Veiculo *lerCsv(char caminhoArquivo[], int *n)
{
    FILE *arquivo;
    Veiculo *veiculos;
    Veiculo *v;
    char linha[TAM_LINHA];
    int cont;

    *n = 0;
    arquivo = fopen(caminhoArquivo, "r");
    if (arquivo == NULL)
    {
        return NULL;
    } // end if

    veiculos = (Veiculo *)malloc(MAX_VEICULOS * sizeof(Veiculo));
    cont = 0;

    // " %499[^\r\n]" pula a quebra de linha anterior e le ate o fim da linha
    fscanf(arquivo, " %499[^\r\n]", linha); // descarta o cabecalho
    while (cont < MAX_VEICULOS && fscanf(arquivo, " %499[^\r\n]", linha) == 1)
    {
        v = parseVeiculo(linha);
        if (v != NULL)
        {
            veiculos[cont] = *v;
            free(v);
            cont++;
        } // end if
    } // end while
    fclose(arquivo);

    *n = cont;
    return veiculos;
} // end lerCsv

int ehFim(int id)
{
    return (id == -1);
} // end ehFim

int pesquisar(Veiculo veiculos[], int n, int id)
{
    int i;

    for (i = 0; i < n; i++)
    {
        if (veiculos[i].id == id)
        {
            return i;
        } // end if
    } // end for
    return -1;
} // end pesquisar

int main()
{
    Veiculo *veiculos;
    char saida[TAM_SAIDA];
    int n;
    int id;
    int pos;

    n = 0;
    veiculos = lerCsv("veiculos.csv", &n);
    // veiculos = lerCsv("/tmp/veiculos.csv", &n); -> versao do Verde

    while (scanf("%d", &id) == 1 && ehFim(id) == 0)
    {
        pos = pesquisar(veiculos, n, id);
        if (pos != -1)
        {
            formatVeiculo(veiculos[pos], saida);
            printf("%s\n", saida);
        } // end if
    } // end while

    free(veiculos);
    return 0;
} // end main
