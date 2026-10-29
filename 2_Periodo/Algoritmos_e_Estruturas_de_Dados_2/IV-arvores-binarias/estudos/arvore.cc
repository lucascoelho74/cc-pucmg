#include <iostream>
using namespace std;

struct No {
    int elemento;
    No *esq, *dir;

    No (int x){
        elemento = x;
        esq = dir = NULL;
    }
};

No* raiz = NULL;

// No* &i = referencia pro ponteiro: mudar i muda o ponteiro de quem chamou
void inserir (int x, No* &i){
    if (i == NULL){
        i = new No (x);                     // sem *, sem &: o C++ resolve
    } else if (x < i->elemento){
        inserir (x, i->esq);
    } else if (x > i->elemento){
        inserir (x, i->dir);
    }
}

void caminharCentral (No* i){
    if (i != NULL){
        caminharCentral (i->esq);
        cout << i->elemento << " ";
        caminharCentral (i->dir);
    }
}

void liberar (No* i){
    if (i != NULL){
        liberar (i->esq);
        liberar (i->dir);
        delete i;                           // delete e o free do C++
    }
}

int main (){
    int valores[] = {3, 5, 1, 8, 2, 4, 7, 6};

    for (int i = 0; i < 8; i++){
        inserir (valores[i], raiz);         // passa raiz direto
    }
    caminharCentral (raiz);
    cout << endl;

    liberar (raiz);
    return 0;
}
