#include <stdio.h>
#include <stdlib.h>

typedef struct No {
    int elemento;
    struct No *esq, *dir;
} No;

No* raiz = NULL;

No* novoNo (int x){
    No* novo = (No*) malloc (sizeof (No));
    novo->elemento = x;
    novo->esq = novo->dir = NULL;
    return novo;
}

// No** = endereco do ponteiro: da pra trocar o ponteiro de quem chamou
void inserir (int x, No** i){
    if (*i == NULL){
        *i = novoNo (x);                    // muda o esq/dir do pai (ou a raiz)
    } else if (x < (*i)->elemento){
        inserir (x, &((*i)->esq));          // passa o ENDERECO do esq
    } else if (x > (*i)->elemento){
        inserir (x, &((*i)->dir));
    }
}

void caminharCentral (No* i){
    if (i != NULL){
        caminharCentral (i->esq);
        printf ("%d ", i->elemento);
        caminharCentral (i->dir);
    }
}

// Libera os filhos antes do pai (caminhamento pos)
void liberar (No* i){
    if (i != NULL){
        liberar (i->esq);
        liberar (i->dir);
        free (i);
    }
}

int main (){
    int valores[] = {3, 5, 1, 8, 2, 4, 7, 6};

    for (int i = 0; i < 8; i++){
        inserir (valores[i], &raiz);        // &raiz: a 1a insercao muda a raiz
    }
    caminharCentral (raiz);
    printf ("\n");

    liberar (raiz);
    return 0;
}
