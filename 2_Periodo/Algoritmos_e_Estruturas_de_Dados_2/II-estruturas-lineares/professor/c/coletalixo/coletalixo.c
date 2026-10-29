// [ajuste: cabecalho explicativo acrescentado; a logica do professor NAO mudou — com o Claude (IA)]
/*
 * COLETA DE LIXO x free EM C
 * (o par em Java deste programa e ../../java/coletalixo/ColetaLixo.java)
 *
 * Onde esta: slides/Topico 2 (Referencias, Ponteiros e Celulas Autorreferenciaveis),
 *   slides "Alocacao e Desalocacao" e "Coleta de Lixo em Java/C#";
 *   AEDS2-MATERIAL.md secao 'unidade04g_coletaDeLixo' (slide antigo),
 *   Exercicios Resolvidos (2) e (3).
 *
 * O QUE O PROGRAMA DEMONSTRA
 *   A mesma ideia do ColetaLixo.java, mas C NAO tem coletor de lixo. Em inserir():
 *     primeiro->prox = novaCelula(x);  // malloc de uma celula nova depois de primeiro
 *     Celula* tmp = primeiro;          // guarda o endereco da celula antiga ANTES de perde-lo
 *     primeiro = primeiro->prox;       // anda: agora so tmp aponta para a antiga
 *     free(tmp);                       // devolve a antiga (aqui o "coletor" e voce)
 *   O while(true) aloca e libera para sempre: CPU perto de 100% e memoria parada
 *   (no teste, ~1,6 MB o tempo todo).
 *
 * COMO RODAR (dentro desta pasta; NAO termina sozinho)
 *   gcc -Wall -o main coletalixo.c && ./main
 *   (o slide usa "-o coletalixo"; aqui e "main" porque o .gitignore ignora "main")
 *   Pare com Ctrl+C.
 *
 * SAIDA ESPERADA
 *   Nenhuma: o programa nao imprime nada. O efeito aparece no top (abaixo).
 *
 * COMO OBSERVAR
 *   1) Em OUTRO terminal: top -o cpu (macOS; no Linux, so top) ou o Monitor de
 *      Atividade (macOS) / Gerenciador de Tarefas (Windows). O "main" fica perto de
 *      100% de CPU e a memoria nao muda.
 *   2) macOS, com o programa rodando, em outro terminal:  leaks main
 *      -> "0 leaks for 0 total leaked bytes": nenhuma celula ficou perdida sem free.
 *   3) Exercicio Resolvido (3) do slide: numa COPIA deste arquivo, comente as linhas
 *      "Celula* tmp = primeiro;" e "free(tmp);", compile a copia e rode com o top ja
 *      aberto. A memoria sobe na casa de GB por segundo (no teste, ~2 GB/s):
 *      vazamento, cada celula antiga fica sem ninguem apontando e sem free.
 *      Aperte Ctrl+C LOGO: se deixar rodando, a maquina pode travar.
 *
 * JAVA (GC) x C (free)
 *   Java: a JVM percebe sozinha que ninguem aponta mais para a celula e recolhe a
 *         memoria quando ela decidir.
 *   C:    ninguem percebe nada. Um bloco do malloc cujo ultimo ponteiro se perdeu
 *         sem free so volta quando o processo termina. Por isso o tmp e necessario:
 *         depois de "primeiro = primeiro->prox" nao haveria mais como chegar na
 *         celula antiga para dar free.
 *   (Ao apertar Ctrl+C o sistema operacional recupera toda a memoria do processo,
 *    inclusive a ultima celula, que nunca recebe free.)
 */
#include <stdio.h>
#include <stdlib.h>
#define true 1

typedef struct Celula {
	int elemento;        // Elemento inserido na celula.
	struct Celula* prox; // Aponta a celula prox.
} Celula;

Celula* novaCelula(int elemento) {
	Celula* nova = (Celula*) malloc(sizeof(Celula));
	nova->elemento = elemento;
	nova->prox = NULL;
	return nova;
}

Celula* primeiro;

void start () {
	primeiro = novaCelula(-1);
}

void inserir(int x) {
	primeiro->prox = novaCelula(x);
	Celula* tmp = primeiro;
	primeiro = primeiro->prox;
	free(tmp);
}

int main(int argc, char** argv) {
   start();
	while(true){
		inserir(0);
	}
	return 0;
}


