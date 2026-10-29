#include <stdio.h>
#include <stdlib.h>
#include <string.h>
#include <stdbool.h>

// gcc Q06/main.c -o main
// ./main < Q06/pub.in > meu.out
// diff meu.out Q06 / pub.out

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

// Ordenacao

// devolve o maior ano entre os n primeiros veiculos do vetor
int getMaiorAno(Veiculo **vetor, int n)
{
    int maior = 0;
    for (int i = 0; i < n; i++)
    {
        if (vetor[i]->ano > maior)
        {
            maior = vetor[i]->ano;
        } // end if
    } // end for
    return maior;
} // end getMaiorAno

// ordena os n veiculos por um digito do ano (exp = 1 unidade, 10 dezena, 100 centena...)
// usa counting sort estavel, que e o que garante o funcionamento do radix sort
void countingSortDigito(Veiculo **vetor, int n, int exp)
{
    int count[10];
    Veiculo **ordenado = (Veiculo **)malloc((n + 1) * sizeof(Veiculo *));

    // zera os contadores dos digitos de 0 a 9
    for (int d = 0; d < 10; d++)
    {
        count[d] = 0;
    } // end for

    // conta quantos veiculos tem cada digito na posicao exp
    for (int i = 0; i < n; i++)
    {
        count[(vetor[i]->ano / exp) % 10]++;
    } // end for

    // acumula: count[d] passa a ser quantos veiculos tem digito ate d
    for (int d = 1; d < 10; d++)
    {
        count[d] += count[d - 1];
    } // end for

    // percorre de tras pra frente para manter a ordem anterior nos empates (estavel)
    for (int i = n - 1; i >= 0; i--)
    {
        int digito = (vetor[i]->ano / exp) % 10;
        count[digito]--;
        ordenado[count[digito]] = vetor[i];
    } // end for

    // copia o resultado de volta para o vetor original
    for (int i = 0; i < n; i++)
    {
        vetor[i] = ordenado[i];
    } // end for

    free(ordenado);
} // end countingSortDigito

// ordena os n primeiros veiculos pelo ano usando radix sort (do digito menos significativo ao mais)
void radixSort(Veiculo **vetor, int n)
{
    int maior = getMaiorAno(vetor, n);
    for (int exp = 1; maior / exp > 0; exp *= 10)
    {
        countingSortDigito(vetor, n, exp);
    } // end for
} // end radixSort

// le os ids, ordena os veiculos encontrados pelo ano e mostra o resultado
int main()
{
    int n, id;
    char buffer[1000];
    Veiculo *veiculos = lerCsv("/tmp/veiculos.csv", &n); // versao do Verde
    // Veiculo *veiculos = lerCsv("veiculos.csv", &n); -> versao local

    // 1) guarda o ENDERECO de cada veiculo pesquisado
    Veiculo *selecionados[MAX_VEIC];
    int qtd = 0;

    while (scanf("%d", &id) == 1 && !ehFim(id))
    {
        int pos = pesquisar(veiculos, n, id);
        if (pos != -1 && qtd < MAX_VEIC)
        {
            selecionados[qtd] = &veiculos[pos];
            qtd++;
        } // end if
    } // end while

    // 2) ordena pelo ano
    radixSort(selecionados, qtd);

    // 3) imprime ja ordenado
    for (int i = 0; i < qtd; i++)
    {
        formatVeiculo(*selecionados[i], buffer);
        printf("%s\n", buffer);
    } // end for

    free(veiculos);
    return 0;
} // end main
