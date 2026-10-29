import java.util.*;

class Shellsort {
    public static void shellsort (int [] vet){
        int n = vet.length;
        int h = 1;

        // Sobe h na sequencia de Knuth: 1, 4, 13, 40...
        do {
            h = (h * 3) + 1;
        } while (h < n);

        // Desce h e ordena cada "cor" (elementos a h casas de distancia)
        do {
            h /= 3;
            for (int cor = 0; cor < h; cor++){
                insercaoPorCor (vet, cor, h);
            }
            System.out.println ("h=" + h + ": " + Arrays.toString (vet));
        } while (h != 1);                         // h = 1 e a Insercao normal
    }

    // E a Insercao trocando todo 1 por h
    public static void insercaoPorCor (int [] vet, int cor, int h){
        int n = vet.length;

        for (int i = h + cor; i < n; i += h){
            int tmp = vet[i];
            int j = i - h;                        // vizinho da mesma cor
            while ((j >= 0) && (vet[j] > tmp)){
                vet[j + h] = vet[j];
                j -= h;
            }
            vet[j + h] = tmp;
        }
    }

    public static void main (String [] args){
        int [] vet = {90, 45, 32, 11, 15, 60, 45, 70, 20, 13, 40, 39, 25, 10};   // vetor do slide

        System.out.println ("Antes: " + Arrays.toString (vet));
        shellsort (vet);
        System.out.println ("Depois: " + Arrays.toString (vet));
    }
}
