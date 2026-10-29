// [ajuste: cabecalho explicativo acrescentado; a logica do professor NAO mudou — com o Claude (IA)]
/*
 * COLETA DE LIXO EM JAVA
 * (o par em C deste programa e ../../c/coletalixo/coletalixo.c)
 *
 * Onde esta: slides/Topico 2 (Referencias, Ponteiros e Celulas Autorreferenciaveis),
 *   slides "Alocacao e Desalocacao" e "Coleta de Lixo em Java/C#";
 *   AEDS2-MATERIAL.md secao 'unidade04g_coletaDeLixo' (slide antigo), Exercicio Resolvido (1).
 *
 * O QUE O PROGRAMA DEMONSTRA
 *   inserir(x) cria uma celula nova depois de "primeiro" e anda "primeiro" para ela:
 *
 *     antes:   primeiro --> [A]
 *     depois:              [A] --> [B] <-- primeiro
 *                           ^
 *                           nenhuma variavel aponta mais para A
 *
 *   A celula antiga (A) ainda aponta para B, mas NINGUEM aponta para A: o programa
 *   nunca mais consegue chegar nela. Ela virou LIXO ("apta para a coleta").
 *   O while(true) repete isso para sempre (milhoes de celulas por segundo) e mesmo
 *   assim a memoria NAO cresce: o coletor de lixo (GC) da JVM encontra as celulas
 *   inalcancaveis e devolve a memoria delas. Em Java nao existe free/delete: basta
 *   deixar de apontar para o objeto.
 *
 * COMO RODAR (dentro desta pasta; usa o Celula.java daqui; NAO termina sozinho)
 *   javac *.java && java ColetaLixo
 *   Pare com Ctrl+C.
 *
 * SAIDA ESPERADA
 *   Nenhuma: o programa nao imprime nada. O efeito aparece no top ou no -Xlog:gc (abaixo).
 *
 * COMO OBSERVAR
 *   1) Em OUTRO terminal: top -o cpu (macOS; no Linux, so top) ou o Monitor de
 *      Atividade (macOS) / Gerenciador de Tarefas (Windows). O processo "java" fica
 *      perto de 100% de CPU e a memoria sobe so no comeco (a JVM separa o heap) e
 *      depois fica parada (no teste: ~300 MB com o heap padrao).
 *   2) Ver o GC trabalhando, no proprio terminal:
 *        java -Xmx32m -Xlog:gc ColetaLixo
 *      Cada linha "GC(n) Pause Young ... 18M->1M(32M)" e uma coleta: havia 18 MB
 *      ocupados no heap e, depois de recolher as celulas sem referencia, sobrou 1 MB.
 *      Mesmo com o heap limitado a 32 MB (-Xmx32m) o programa roda para sempre, sem
 *      OutOfMemoryError.
 *
 * JAVA (GC) x C (free)
 *   Java: "primeiro = primeiro.prox;" e pronto. A JVM decide QUANDO coletar
 *         (System.gc() e so uma sugestao); o programador nao controla o momento.
 *   C:    nao ha coletor. O coletalixo.c guarda a celula antiga em tmp ANTES de
 *         andar "primeiro" e chama free(tmp). Sem esse free, cada celula perdida
 *         fica ocupando memoria ate o programa acabar (vazamento / memory leak).
 */
class ColetaLixo {
    private Celula primeiro;

    public ColetaLixo () {
        primeiro = new Celula();
    }

    public void inserir(int x) {
        primeiro.prox = new Celula(x);
        primeiro = primeiro.prox;
    }

    public static void main (String [] args) {
        ColetaLixo coletaLixo = new ColetaLixo ();
        while(true){
            coletaLixo.inserir(0);
        }
    }
}


