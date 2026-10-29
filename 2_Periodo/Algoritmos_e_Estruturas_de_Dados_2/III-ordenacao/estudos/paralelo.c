#include <stdio.h>
#include <omp.h>

int main (){
    // Fora da regiao paralela: 1 thread
    printf ("Sequencial: %d thread\n\n", omp_get_num_threads ());

    // parallel: TODAS as threads rodam o bloco
    #pragma omp parallel num_threads(4)
    {
        printf ("Oi da thread %d de %d\n", omp_get_thread_num (), omp_get_num_threads ());
    }
    printf ("\n");

    // parallel for: as voltas do for sao divididas entre as threads
    #pragma omp parallel for num_threads(3)
    for (int i = 0; i < 9; i++){
        printf ("thread %d fez i = %d\n", omp_get_thread_num (), i);
    }
    printf ("\n");

    // reduction: cada thread soma uma parte e no fim junta tudo
    int soma = 0;
    #pragma omp parallel for reduction(+:soma)
    for (int i = 1; i <= 100; i++){
        soma += i;
    }
    printf ("soma de 1 a 100 = %d\n", soma);
    return 0;
}
