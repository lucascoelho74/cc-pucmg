#include <stdio.h>
#include <stdlib.h>
#include <string.h>
#include <stdbool.h>

// gcc Q06/main.c -o main
// ./main < Q06/pub.in > meu.out
// diff meu.out Q06/pub.out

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

// troca de lugar os ponteiros das posicoes a e b do vetor
void swap(Veiculo **vetor, int a, int b)
{
    Veiculo *temp = vetor[a];
    vetor[a] = vetor[b];
    vetor[b] = temp;
} // end swap

// converte uma letra maiuscula para minuscula; outros caracteres ficam iguais
char minusculo(char c)
{
    if (c >= 'A' && c <= 'Z')
    {
        c = c + ('a' - 'A');
    } // end if
    return c;
} // end minusculo

// compara ignorando maiusculas/minusculas; devolve < 0, 0 ou > 0, como o strcmp
int compararTexto(char a[], char b[])
{
    int i = 0;
    while (a[i] != '\0' && minusculo(a[i]) == minusculo(b[i]))
    {
        i++;
    } // end while
    return minusculo(a[i]) - minusculo(b[i]);
} // end compararTexto

// compara pelo consumo na estrada e, em caso de empate, pela marca; devolve < 0, 0 ou > 0
int comparar(Veiculo *a, Veiculo *b)
{
    int resp;
    if (a->consumoEstrada < b->consumoEstrada)
    {
        resp = -1;
    }
    else if (a->consumoEstrada > b->consumoEstrada)
    {
        resp = 1;
    }
    else
    {
        resp = compararTexto(a->marca, b->marca); // desempate pela marca
    } // end if
    return resp;
} // end comparar

// coloca em ordem os elementos do inicio, do meio e do fim e devolve o do meio (a mediana dos tres)
Veiculo *medianaDeTres(Veiculo **vetor, int esq, int dir)
{
    int meio = (esq + dir) / 2;
    if (comparar(vetor[esq], vetor[meio]) > 0)
    {
        swap(vetor, esq, meio);
    } // end if
    if (comparar(vetor[esq], vetor[dir]) > 0)
    {
        swap(vetor, esq, dir);
    } // end if
    if (comparar(vetor[meio], vetor[dir]) > 0)
    {
        swap(vetor, meio, dir);
    } // end if
    return vetor[meio];
} // end medianaDeTres

// ordena vetor[esq..dir] usando como pivo a mediana entre o primeiro, o do meio e o ultimo
void quicksortRec(Veiculo **vetor, int esq, int dir)
{
    int i = esq;
    int j = dir;
    Veiculo *pivo = medianaDeTres(vetor, esq, dir);

    while (i <= j)
    {
        // procura pela esquerda alguem que nao seja menor que o pivo
        while (comparar(vetor[i], pivo) < 0)
        {
            i++;
        } // end while

        // procura pela direita alguem que nao seja maior que o pivo
        while (comparar(vetor[j], pivo) > 0)
        {
            j--;
        } // end while

        if (i <= j)
        {
            swap(vetor, i, j);
            i++;
            j--;
        } // end if
    } // end while

    if (esq < j)
    {
        quicksortRec(vetor, esq, j);
    } // end if
    if (i < dir)
    {
        quicksortRec(vetor, i, dir);
    } // end if
} // end quicksortRec

// ordena os n primeiros veiculos pelo consumo na estrada (desempate pela marca)
// usando quicksort com mediana de tres
void quicksort(Veiculo **vetor, int n)
{
    quicksortRec(vetor, 0, n - 1);
} // end quicksort

// le os ids, ordena os veiculos encontrados pelo consumo na estrada e mostra o resultado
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

    // 2) ordena pelo consumo na estrada (quicksort com mediana de tres)
    quicksort(selecionados, qtd);

    // 3) imprime ja ordenado
    for (int i = 0; i < qtd; i++)
    {
        formatVeiculo(*selecionados[i], buffer);
        printf("%s\n", buffer);
    } // end for

    free(veiculos);
    return 0;
} // end main
