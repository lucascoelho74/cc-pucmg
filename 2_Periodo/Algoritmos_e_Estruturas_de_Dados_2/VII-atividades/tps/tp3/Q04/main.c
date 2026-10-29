#include <stdio.h>
#include <stdlib.h>
#include <string.h>
#include <stdbool.h>

// gcc Q04/main.c -o main
// ./main < Q04/pub.in > meu.out
// diff meu.out Q04/pub.out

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

// Lista simplesmente encadeada (mesma estrutura da lista de inteiros vista em aula,
// mas cada celula guarda o endereco de um veiculo)

typedef struct Celula
{
    Veiculo *elemento;   // endereco do veiculo guardado na celula
    struct Celula *prox; // proxima celula da lista
} Celula;

Celula *primeiro; // celula cabeca: nao guarda veiculo, so marca o inicio da lista
Celula *ultimo;   // ultima celula da lista

// cria uma celula nova guardando o endereco do veiculo informado
Celula *novaCelula(Veiculo *elemento)
{
    Celula *nova = (Celula *)malloc(sizeof(Celula));
    nova->elemento = elemento;
    nova->prox = NULL;
    return nova;
} // end novaCelula

// cria a celula cabeca e deixa a lista vazia
void start()
{
    primeiro = novaCelula(NULL);
    ultimo = primeiro;
} // end start

// insere o veiculo na ultima posicao da lista
void inserirFim(Veiculo *veiculo)
{
    ultimo->prox = novaCelula(veiculo);
    ultimo = ultimo->prox;
} // end inserirFim

// mostra os veiculos da lista do primeiro ao ultimo, um por linha
void mostrar()
{
    char buffer[1000];
    Celula *i;
    for (i = primeiro->prox; i != NULL; i = i->prox)
    {
        formatVeiculo(*i->elemento, buffer);
        printf("%s\n", buffer);
    } // end for
} // end mostrar

// libera todas as celulas da lista, inclusive a cabeca
void liberarLista()
{
    Celula *i = primeiro;
    Celula *prox;
    while (i != NULL)
    {
        prox = i->prox;
        free(i);
        i = prox;
    } // end while
    primeiro = ultimo = NULL;
} // end liberarLista

// Ordenacao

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
int compararModelo(char a[], char b[])
{
    int i = 0;
    while (a[i] != '\0' && minusculo(a[i]) == minusculo(b[i]))
    {
        i++;
    } // end while
    return minusculo(a[i]) - minusculo(b[i]);
} // end compararModelo

// troca os veiculos guardados nas celulas a e b (as celulas continuam no mesmo lugar)
void swap(Celula *a, Celula *b)
{
    Veiculo *temp = a->elemento;
    a->elemento = b->elemento;
    b->elemento = temp;
} // end swap

// ordena a lista pelo modelo usando selecao
void selecao()
{
    // i vai do primeiro veiculo ate o penultimo (equivale a i < n - 1 no vetor)
    for (Celula *i = primeiro->prox; i != NULL && i->prox != NULL; i = i->prox)
    {
        Celula *menor = i; // supoe que o menor esta em i

        // procura alguem menor que menor->elemento no resto da lista
        for (Celula *j = i->prox; j != NULL; j = j->prox)
        {
            if (compararModelo(j->elemento->modelo, menor->elemento->modelo) < 0)
            {
                menor = j;
            } // end if
        } // end for

        swap(menor, i); // coloca o menor na celula i
    } // end for
} // end selecao

// le os ids, ordena a lista pelo modelo e mostra o resultado
int main()
{
    int n, id;
    Veiculo *veiculos = lerCsv("/tmp/veiculos.csv", &n); // versao do Verde
    // Veiculo *veiculos = lerCsv("veiculos.csv", &n); -> versao local

    start();

    // 1) insere no fim da lista o ENDERECO de cada veiculo pesquisado
    while (scanf("%d", &id) == 1 && !ehFim(id))
    {
        int pos = pesquisar(veiculos, n, id);
        if (pos != -1)
        {
            inserirFim(&veiculos[pos]);
        } // end if
    } // end while

    // 2) ordena pelo modelo
    selecao();

    // 3) mostra a lista ja ordenada, do primeiro ao ultimo
    mostrar();

    liberarLista();
    free(veiculos);
    return 0;
} // end main
