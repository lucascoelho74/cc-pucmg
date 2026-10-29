import java.util.*;

class Selecao {
    public static void selecao (int [] vet){
        int n = vet.length;

        for (int i = 0; i < n - 1; i++){
            // Acha a POSICAO do menor em vet[i..n-1]
            int menor = i;
            for (int j = i + 1; j < n; j++){
                if (vet[j] < vet[menor]){
                    menor = j;
                }
            }
            swap (vet, menor, i);        // poe o menor na posicao i (troca sempre)
            System.out.println ("i=" + i + ": " + Arrays.toString (vet));
        }
    }

    public static void swap (int [] vet, int a, int b){
        int temp = vet[a];
        vet[a] = vet[b];
        vet[b] = temp;
    }

    public static void main (String [] args){
        int [] vet = {101, 115, 30, 63, 47, 20};   // vetor do slide

        System.out.println ("Antes: " + Arrays.toString (vet));
        selecao (vet);
        System.out.println ("Depois: " + Arrays.toString (vet));
    }
}
