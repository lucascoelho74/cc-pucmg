import java.util.*;

class Quicksort {
    public static void quicksort (int [] vet, int esq, int dir){
        int i = esq, j = dir;
        int pivo = vet[(esq + dir) / 2];        // pivo = elemento do meio

        // Particao: menores que o pivo pra esquerda, maiores pra direita
        while (i <= j){
            while (vet[i] < pivo){
                i++;                            // vet[i] ja esta do lado certo
            }
            while (vet[j] > pivo){
                j--;                            // vet[j] ja esta do lado certo
            }
            if (i <= j){
                swap (vet, i, j);               // os dois estavam do lado errado
                i++;
                j--;
            }
        }
        System.out.println ("esq=" + esq + " dir=" + dir + " pivo=" + pivo + ": " + Arrays.toString (vet));

        // Ordena cada lado separado
        if (esq < j){
            quicksort (vet, esq, j);
        }
        if (i < dir){
            quicksort (vet, i, dir);
        }
    }

    public static void swap (int [] vet, int a, int b){
        int temp = vet[a];
        vet[a] = vet[b];
        vet[b] = temp;
    }

    public static void main (String [] args){
        int [] vet = {101, 115, 30, 63, 47, 20};

        System.out.println ("Antes: " + Arrays.toString (vet));
        quicksort (vet, 0, vet.length - 1);     // 1a chamada: o vetor todo
        System.out.println ("Depois: " + Arrays.toString (vet));
    }
}
