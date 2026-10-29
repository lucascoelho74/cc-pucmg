import java.util.*;

class Insercao {
    public static void insercao (int [] vet){
        int n = vet.length;

        for (int i = 1; i < n; i++){          // i = 1: um elemento sozinho ja esta ordenado
            int tmp = vet[i];                 // quem vai ser inserido
            int j = i - 1;                    // fim da parte ja ordenada

            // Empurra pra direita quem e maior que tmp
            while ((j >= 0) && (vet[j] > tmp)){
                vet[j + 1] = vet[j];
                j--;
            }
            vet[j + 1] = tmp;                 // tmp entra no buraco que sobrou
            System.out.println ("i=" + i + ": " + Arrays.toString (vet));
        }
    }

    public static void main (String [] args){
        int [] vet = {101, 115, 30, 63, 47, 20};   // vetor do slide

        System.out.println ("Antes: " + Arrays.toString (vet));
        insercao (vet);
        System.out.println ("Depois: " + Arrays.toString (vet));
    }
}
