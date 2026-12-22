#include <stdio.h>
#include <stdlib.h>
#include <string.h>
#include <stdbool.h>

#define MAX 100

// gcc -o Q02/main Q02/main.c
// ./Q02/main < Q02/pub.in > meu.out
// diff meu.out Q02/pub.out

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
    char combustivel[5][MAX];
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

    // %[^,] le tudo ate a proxima virgula
    sscanf(s, "%d,%[^,],%[^,],%d,%[^,],%[^,],%d,%lf,%[^,],%[^,],%lf,%lf,%lf,%[^,],%s",
           &v->id, v->marca, v->modelo, &v->ano, v->categoria, combustiveis, &v->cilindros,
           &v->cilindrada, v->transmissao, v->tracao, &v->consumoCidade, &v->consumoEstrada,
           &v->co2, turbo, data);

    // separa os combustiveis pelo ; ex: Gasoline;Electricity
    v->nCombustivel = 0;
    char *comb = strtok(combustiveis, ";");
    while (comb != NULL)
    {
        sscanf(comb, "%[^;]", v->combustivel[v->nCombustivel]); // nao usa %s por causa do "Natural Gas"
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

    int tam = sprintf(buffer, "[%d ## %s ## %s ## %d ## %s ## [%s", v.id, v.marca, v.modelo, v.ano,
                      v.categoria, v.combustivel[0]);
    for (int i = 1; i < v.nCombustivel; i++)
    {
        tam += sprintf(buffer + tam, ",%s", v.combustivel[i]); // demais combustiveis separados por virgula
    } // end for
    sprintf(buffer + tam, "] ## %d ## %.1f ## %s ## %s ## %.2f ## %.2f ## %.1f ## %s ## %s]",
            v.cilindros, v.cilindrada, v.transmissao, v.tracao, v.consumoCidade, v.consumoEstrada,
            v.co2, v.turbo ? "true" : "false", data);
} // end formatVeiculo

// le o csv inteiro, guarda em n a quantidade lida e devolve o vetor de veiculos
Veiculo *lerCsv(const char *caminhoArquivo, int *n)
{
    FILE *arq = fopen(caminhoArquivo, "r");
    if (arq == NULL)
    {
        printf("Erro ao abrir %s\n", caminhoArquivo);
        exit(1);
    } // end if

    Veiculo *veiculos = (Veiculo *)malloc(1000 * sizeof(Veiculo));
    char linha[300];
    *n = 0;

    fgets(linha, 300, arq); // pula o cabecalho
    while (fgets(linha, 300, arq) != NULL)
    {
        Veiculo *v = parseVeiculo(linha);
        veiculos[*n] = *v;
        free(v);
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

// le os ids e mostra o veiculo correspondente a cada um
int main()
{
    int n, id;
    char buffer[500];
    Veiculo *veiculos = lerCsv("/tmp/veiculos.csv", &n); // versao do Verde
    // Veiculo *veiculos = lerCsv("veiculos.csv", &n); -> versao local

    scanf("%d", &id);
    while (!ehFim(id))
    {
        int pos = pesquisar(veiculos, n, id);
        if (pos != -1)
        {
            formatVeiculo(veiculos[pos], buffer);
            printf("%s\n", buffer);
        } // end if
        scanf("%d", &id);
    } // end while

    free(veiculos);
    return 0;
} // end main
