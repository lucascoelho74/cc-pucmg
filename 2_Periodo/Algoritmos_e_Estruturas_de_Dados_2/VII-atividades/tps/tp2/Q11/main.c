#include <stdio.h>
#include <stdlib.h>
#include <string.h>
#include <stdbool.h>

// gcc Q11/main.c -o main
// ./main < Q11/pub.in > meu.out
// diff meu.out Q11 / pub.out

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

// insere o veiculo na primeira posicao da lista
void inserirInicio(Veiculo *veiculo)
{
    Celula *tmp = novaCelula(veiculo);
    tmp->prox = primeiro->prox;
    primeiro->prox = tmp;
    if (primeiro == ultimo)
    {
        ultimo = tmp; // a lista estava vazia, entao a nova celula tambem e a ultima
    } // end if
    tmp = NULL;
} // end inserirInicio

// insere o veiculo na ultima posicao da lista
void inserirFim(Veiculo *veiculo)
{
    ultimo->prox = novaCelula(veiculo);
    ultimo = ultimo->prox;
} // end inserirFim

// devolve quantos veiculos existem na lista
int tamanho()
{
    int tam = 0;
    Celula *i;
    for (i = primeiro; i != ultimo; i = i->prox)
    {
        tam++;
    } // end for
    return tam;
} // end tamanho

// insere o veiculo na posicao pos (0 = inicio); uma posicao invalida nao altera a lista
void inserir(Veiculo *veiculo, int pos)
{
    int tam = tamanho();
    int j;
    Celula *i;
    Celula *tmp;

    if (pos == 0)
    {
        inserirInicio(veiculo);
    }
    else if (pos == tam)
    {
        inserirFim(veiculo);
    }
    else if (pos > 0 && pos < tam)
    {
        // caminha ate a celula anterior a posicao de insercao
        i = primeiro;
        for (j = 0; j < pos; j++)
        {
            i = i->prox;
        } // end for

        tmp = novaCelula(veiculo);
        tmp->prox = i->prox;
        i->prox = tmp;
        tmp = i = NULL;
    } // end if
} // end inserir

// remove e devolve o primeiro veiculo da lista, ou NULL se ela estiver vazia
Veiculo *removerInicio()
{
    Veiculo *resp = NULL;
    Celula *tmp;

    if (primeiro != ultimo)
    {
        // a celula do primeiro veiculo vira a nova cabeca e a cabeca antiga e liberada
        tmp = primeiro;
        primeiro = primeiro->prox;
        resp = primeiro->elemento;
        tmp->prox = NULL;
        free(tmp);
        tmp = NULL;
    } // end if
    return resp;
} // end removerInicio

// remove e devolve o ultimo veiculo da lista, ou NULL se ela estiver vazia
Veiculo *removerFim()
{
    Veiculo *resp = NULL;
    Celula *i;

    if (primeiro != ultimo)
    {
        // caminha ate a penultima celula
        i = primeiro;
        while (i->prox != ultimo)
        {
            i = i->prox;
        } // end while

        resp = ultimo->elemento;
        ultimo = i;
        free(ultimo->prox);
        ultimo->prox = NULL;
        i = NULL;
    } // end if
    return resp;
} // end removerFim

// remove e devolve o veiculo da posicao pos (0 = inicio), ou NULL se a posicao for invalida
Veiculo *remover(int pos)
{
    Veiculo *resp = NULL;
    int tam = tamanho();
    int j;
    Celula *i;
    Celula *tmp;

    if (pos == 0 && tam > 0)
    {
        resp = removerInicio();
    }
    else if (pos == tam - 1 && tam > 0)
    {
        resp = removerFim();
    }
    else if (pos > 0 && pos < tam)
    {
        // caminha ate a celula anterior a que sera removida
        i = primeiro;
        for (j = 0; j < pos; j++)
        {
            i = i->prox;
        } // end for

        tmp = i->prox;
        resp = tmp->elemento;
        i->prox = tmp->prox;
        tmp->prox = NULL;
        free(tmp);
        i = tmp = NULL;
    } // end if
    return resp;
} // end remover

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

// indica se existe na lista algum veiculo com o id informado
bool pesquisarNaLista(int id)
{
    bool resp = false;
    Celula *i;
    for (i = primeiro->prox; i != NULL && !resp; i = i->prox)
    {
        if (i->elemento->id == id)
        {
            resp = true;
        } // end if
    } // end for
    return resp;
} // end pesquisarNaLista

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

// Entrada e saida

// procura o veiculo pelo id no csv e devolve o seu endereco, ou NULL se nao existir
Veiculo *buscarVeiculo(Veiculo *veiculos, int n, int id)
{
    Veiculo *resp = NULL;
    int pos = pesquisar(veiculos, n, id);
    if (pos != -1)
    {
        resp = &veiculos[pos];
    } // end if
    return resp;
} // end buscarVeiculo

// mostra a marca e o modelo de um veiculo removido; nao faz nada se nada foi removido
void mostrarRemovido(Veiculo *veiculo)
{
    if (veiculo != NULL)
    {
        printf("(R)%s %s\n", veiculo->marca, veiculo->modelo);
    } // end if
} // end mostrarRemovido

// le os ids e os comandos (II, I*, IF, RI, R*, RF), aplica na lista e mostra a lista no final
int main()
{
    int n, id, pos, quantidade, c;
    char comando[10];
    Veiculo *veiculo;
    Veiculo *veiculos = lerCsv("/tmp/veiculos.csv", &n); // versao do Verde
    // Veiculo *veiculos = lerCsv("veiculos.csv", &n); -> versao local

    start();

    // 1) primeira parte: insere no fim da lista cada veiculo pesquisado
    while (scanf("%d", &id) == 1 && !ehFim(id))
    {
        veiculo = buscarVeiculo(veiculos, n, id);
        if (veiculo != NULL)
        {
            inserirFim(veiculo);
        } // end if
    } // end while

    // 2) segunda parte: quantidade de comandos e, em seguida, um comando por linha
    if (scanf("%d", &quantidade) != 1)
    {
        quantidade = 0;
    } // end if

    for (c = 0; c < quantidade && scanf("%9s", comando) == 1; c++)
    {
        if (strcmp(comando, "II") == 0)
        {
            scanf("%d", &id);
            veiculo = buscarVeiculo(veiculos, n, id);
            if (veiculo != NULL)
            {
                inserirInicio(veiculo);
            } // end if
        }
        else if (strcmp(comando, "I*") == 0)
        {
            scanf("%d %d", &pos, &id);
            veiculo = buscarVeiculo(veiculos, n, id);
            if (veiculo != NULL)
            {
                inserir(veiculo, pos);
            } // end if
        }
        else if (strcmp(comando, "IF") == 0)
        {
            scanf("%d", &id);
            veiculo = buscarVeiculo(veiculos, n, id);
            if (veiculo != NULL)
            {
                inserirFim(veiculo);
            } // end if
        }
        else if (strcmp(comando, "RI") == 0)
        {
            mostrarRemovido(removerInicio());
        }
        else if (strcmp(comando, "R*") == 0)
        {
            scanf("%d", &pos);
            mostrarRemovido(remover(pos));
        }
        else if (strcmp(comando, "RF") == 0)
        {
            mostrarRemovido(removerFim());
        } // end if
    } // end for

    // 3) mostra a lista do primeiro ao ultimo
    mostrar();

    liberarLista();
    free(veiculos);
    return 0;
} // end main
