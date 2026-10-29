import java.util.*;

class Heapsort {
    // Heap comeca no indice 1: pai de i = i/2, filhos de i = 2i e 2i+1
    public static void heapsort (int [] vet, int n){
        // 1. Construcao: cada novo elemento sobe ate o lugar certo
        for (int tam = 2; tam <= n; tam++){
            construir (vet, tam);
        }
        System.out.println ("heap pronto: " + Arrays.toString (vet));

        // 2. Ordenacao: o maior (raiz) vai pro fim e o heap encolhe
        int tam = n;
        while (tam > 1){
            swap (vet, 1, tam);
            tam--;
            reconstruir (vet, tam);             // conserta o heap a partir da raiz
            System.out.println ("tam=" + tam + ": " + Arrays.toString (vet));
        }
    }

    // Sobe o vet[tam] enquanto for maior que o pai
    public static void construir (int [] vet, int tam){
        for (int i = tam; i > 1 && vet[i] > vet[i / 2]; i /= 2){
            swap (vet, i, i / 2);
        }
    }

    // Desce a raiz trocando com o maior filho
    public static void reconstruir (int [] vet, int tam){
        int i = 1;
        while (hasFilho (i, tam)){
            int filho = getMaiorFilho (vet, i, tam);
            if (vet[i] < vet[filho]){
                swap (vet, i, filho);
                i = filho;
            } else {
                i = tam;                        // ja esta no lugar: encerra
            }
        }
    }

    public static boolean hasFilho (int i, int tam){
        return (i <= tam / 2);
    }

    public static int getMaiorFilho (int [] vet, int i, int tam){
        int filho;
        if (2 * i == tam || vet[2 * i] > vet[2 * i + 1]){   // so tem filho da esquerda, ou ele e maior
            filho = 2 * i;
        } else {
            filho = 2 * i + 1;
        }
        return filho;
    }

    public static void swap (int [] vet, int a, int b){
        int temp = vet[a];
        vet[a] = vet[b];
        vet[b] = temp;
    }

    public static void main (String [] args){
        int [] vet = {0, 101, 115, 30, 63, 47, 20};    // posicao 0 nao e usada
        int n = vet.length - 1;

        System.out.println ("Antes: " + Arrays.toString (vet));
        heapsort (vet, n);
        System.out.println ("Depois: " + Arrays.toString (vet));
    }
}
