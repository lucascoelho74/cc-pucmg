import java.util.*;

class Countingsort {
    public static void countingsort (int [] vet){
        int n = vet.length;
        int [] count = new int [getMaior (vet) + 1];   // uma posicao para cada valor de 0 ate o maior
        int [] ordenado = new int [n];

        // 1. Conta quantas vezes cada valor aparece
        for (int i = 0; i < n; i++){
            count[vet[i]]++;
        }
        System.out.println ("count (quantos iguais a i):      " + Arrays.toString (count));

        // 2. Acumula: count[i] = quantos sao <= i
        for (int i = 1; i < count.length; i++){
            count[i] += count[i - 1];
        }
        System.out.println ("count (quantos menores ou = a i): " + Arrays.toString (count));

        // 3. Poe cada um na posicao certa (de tras pra frente: fica estavel)
        for (int i = n - 1; i >= 0; i--){
            ordenado[count[vet[i]] - 1] = vet[i];
            count[vet[i]]--;
        }

        // 4. Copia de volta
        for (int i = 0; i < n; i++){
            vet[i] = ordenado[i];
        }
    }

    public static int getMaior (int [] vet){
        int maior = vet[0];
        for (int i = 1; i < vet.length; i++){
            if (vet[i] > maior){
                maior = vet[i];
            }
        }
        return maior;
    }

    public static void main (String [] args){
        int [] vet = {2, 5, 3, 0, 2, 3, 0, 3};   // so funciona com inteiros >= 0

        System.out.println ("Antes: " + Arrays.toString (vet));
        countingsort (vet);
        System.out.println ("Depois: " + Arrays.toString (vet));
    }
}
