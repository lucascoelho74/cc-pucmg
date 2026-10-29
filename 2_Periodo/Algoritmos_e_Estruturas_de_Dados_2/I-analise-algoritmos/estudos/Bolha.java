import java.util.*;

class Bolha {
    public static void bolha (int [] vet){
        int n = vet.length;

        for (int i = 0; i < n - 1; i++){          // i = posicao que recebe a bolha
            for (int j = n - 1; j > i; j--){      // j vem do fim: o menor sobe
                if (vet[j] < vet[j - 1]){         // so troca vizinhos
                    swap (vet, j, j - 1);
                }
            }
            System.out.println ("i=" + i + ": " + Arrays.toString (vet));
        }
    }

    public static void swap (int [] vet, int a, int b){
        int temp = vet[a];
        vet[a] = vet[b];
        vet[b] = temp;
    }

    public static void main (String [] args){
        int [] vet = {40, 15, 72, 8, 55, 30};

        System.out.println ("Antes: " + Arrays.toString (vet));
        bolha (vet);
        System.out.println ("Depois: " + Arrays.toString (vet));
    }
}
