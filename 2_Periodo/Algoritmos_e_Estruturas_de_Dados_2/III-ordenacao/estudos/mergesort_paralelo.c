#include <stdio.h>
#include <stdlib.h>
#include <omp.h>

int vet[] = {38, 27, 43, 3, 9, 82, 10, 55};
int n = 8;

void intercalar (int esq, int meio, int dir){
    int nEsq = (meio + 1) - esq;
    int nDir = dir - meio;
    int *vetEsq = (int*) malloc ((nEsq + 1) * sizeof (int));
    int *vetDir = (int*) malloc ((nDir + 1) * sizeof (int));

    for (int i = 0; i < nEsq; i++){
        vetEsq[i] = vet[esq + i];
    }
    for (int i = 0; i < nDir; i++){
        vetDir[i] = vet[(meio + 1) + i];
    }
    vetEsq[nEsq] = vetDir[nDir] = 0x7FFFFFFF;   // sentinela

    int iEsq = 0, iDir = 0;
    for (int i = esq; i <= dir; i++){
        if (vetEsq[iEsq] <= vetDir[iDir]){
            vet[i] = vetEsq[iEsq++];
        } else {
            vet[i] = vetDir[iDir++];
        }
    }
    free (vetEsq);                              // o slide esquece o free
    free (vetDir);
}

void mergesortParalelo (int esq, int dir){
    if (esq < dir){
        int meio = (esq + dir) / 2;

        // Cada metade vira uma tarefa: threads diferentes podem pegar
        #pragma omp task
        mergesortParalelo (esq, meio);
        #pragma omp task
        mergesortParalelo (meio + 1, dir);

        #pragma omp taskwait                    // espera as 2 metades antes de juntar
        intercalar (esq, meio, dir);
    }
}

int main (){
    // parallel cria as threads; single faz so UMA comecar a recursao
    #pragma omp parallel
    {
        #pragma omp single
        mergesortParalelo (0, n - 1);
    }

    for (int i = 0; i < n; i++){
        printf ("%d ", vet[i]);
    }
    printf ("\n");
    return 0;
}
