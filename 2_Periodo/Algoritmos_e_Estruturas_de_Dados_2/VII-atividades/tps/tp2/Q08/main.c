#include <stdio.h>
#include <stdlib.h>
#include <string.h>
#include <stdbool.h>

// gcc Q08/main.c -o main
// ./main < Q08/pub.in > meu.out
// diff meu.out Q08 / pub.out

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

// indica se a linha lida e a palavra FIM, que encerra a segunda parte da entrada
bool ehFimTexto(char texto[])
{
    return (texto[0] == 'F' && texto[1] == 'I' && texto[2] == 'M' && texto[3] == '\0');
} // end ehFimTexto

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
int compararModelo(char a[], char b[])
{
    int i = 0;
    while (a[i] != '\0' && minusculo(a[i]) == minusculo(b[i]))
    {
        i++;
    } // end while
    return minusculo(a[i]) - minusculo(b[i]);
} // end compararModelo

// ordena os n primeiros veiculos pelo modelo usando selecao
void selecao(Veiculo **vetor, int n)
{
    for (int i = 0; i < n - 1; i++)
    {
        int menor = i; // supoe que o menor esta em i

        // procura alguem menor que vetor[menor] no resto do vetor
        for (int j = i + 1; j < n; j++)
        {
            if (compararModelo(vetor[j]->modelo, vetor[menor]->modelo) < 0)
            {
                menor = j;
            } // end if
        } // end for

        swap(vetor, menor, i); // coloca o menor na posicao i
    } // end for
} // end selecao

// Pesquisa

// pesquisa binaria pelo modelo nos n veiculos ja ordenados; devolve true se encontrar
bool pesquisaBinaria(Veiculo **vetor, int n, char modelo[])
{
    bool resp = false;
    int esq = 0;
    int dir = n - 1;

    while (esq <= dir && !resp)
    {
        int meio = (esq + dir) / 2;
        int diferenca = compararModelo(modelo, vetor[meio]->modelo);

        if (diferenca == 0)
        {
            resp = true; // achou
        }
        else if (diferenca > 0)
        {
            esq = meio + 1; // o modelo procurado esta na metade da direita
        }
        else
        {
            dir = meio - 1; // o modelo procurado esta na metade da esquerda
        } // end if
    } // end while

    return resp;
} // end pesquisaBinaria

// le os ids, ordena pelo modelo e responde SIM/NAO para cada modelo pesquisado
int main()
{
    int n, id;
    char modelo[TAM_LINHA];
    Veiculo *veiculos = lerCsv("/tmp/veiculos.csv", &n); // versao do Verde
    // Veiculo *veiculos = lerCsv("veiculos.csv", &n); -> versao local

    // 1) primeira parte: guarda o ENDERECO de cada veiculo pesquisado em um arranjo separado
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

    // 2) ordena pelo modelo, pois a pesquisa binaria exige o arranjo ordenado
    selecao(selecionados, qtd);

    // 3) segunda parte: le uma linha inteira por vez (o modelo pode ter espacos) ate o FIM
    while (scanf(" %999[^\n]", modelo) == 1 && !ehFimTexto(modelo))
    {
        if (pesquisaBinaria(selecionados, qtd, modelo))
        {
            printf("SIM\n");
        }
        else
        {
            printf("NAO\n");
        } // end if
    } // end while

    free(veiculos);
    return 0;
} // end main
