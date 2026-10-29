#include <stdio.h>
#include <stdlib.h>

typedef struct Celula {
    int elemento;
    struct Celula *prox;                    // ponteiro pra proxima celula
} Celula;

Celula* novaCelula (int x){
    Celula *nova = (Celula*) malloc (sizeof (Celula));   // pede memoria
    nova->elemento = x;                     // -> acessa o campo pelo ponteiro
    nova->prox = NULL;
    return nova;
}

void trocar (int *a, int *b){               // recebe ENDERECOS
    int tmp = *a;
    *a = *b;
    *b = tmp;
}

int main (){
    // Variavel, endereco e ponteiro
    int x = 10;
    int *p = &x;                            // & pega o endereco de x
    printf ("x = %d\n", x);
    printf ("p = %p (endereco de x)\n", (void*) p);
    printf ("*p = %d\n", *p);               // * pega o valor que esta no endereco
    *p = 20;                                // muda x atraves de p
    printf ("x = %d\n\n", x);

    // Passagem por referencia
    int a = 1, b = 2;
    trocar (&a, &b);
    printf ("a = %d, b = %d\n\n", a, b);

    // malloc e free
    int *v = (int*) malloc (3 * sizeof (int));   // vetor criado na hora
    for (int i = 0; i < 3; i++){
        v[i] = i * 10;
    }
    printf ("v[2] = %d\n\n", v[2]);
    free (v);                               // devolve a memoria
    v = NULL;

    // Celulas encadeadas: 1 -> 2 -> 3 -> NULL
    Celula *primeiro = novaCelula (1);
    primeiro->prox = novaCelula (2);
    primeiro->prox->prox = novaCelula (3);

    for (Celula *i = primeiro; i != NULL; i = i->prox){
        printf ("%d ", i->elemento);
    }
    printf ("\n");

    // Em C ninguem limpa por voce: free em cada celula
    while (primeiro != NULL){
        Celula *tmp = primeiro;
        primeiro = primeiro->prox;
        free (tmp);
    }
    return 0;
}
