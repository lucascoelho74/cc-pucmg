import java.util.*;

class Mergesort {
    public static void mergesort (int [] vet, int esq, int dir){
        if (esq < dir){                         // 1 elemento sozinho ja esta ordenado
            int meio = (esq + dir) / 2;
            mergesort (vet, esq, meio);         // ordena a metade da esquerda
            mergesort (vet, meio + 1, dir);     // ordena a metade da direita
            intercalar (vet, esq, meio, dir);   // junta as duas metades ordenadas
        }
    }

    public static void intercalar (int [] vet, int esq, int meio, int dir){
        int nEsq = (meio + 1) - esq;
        int nDir = dir - meio;
        int [] vetEsq = new int [nEsq + 1];     // +1 para a sentinela
        int [] vetDir = new int [nDir + 1];

        // Copia as duas metades
        for (int i = 0; i < nEsq; i++){
            vetEsq[i] = vet[esq + i];
        }
        for (int i = 0; i < nDir; i++){
            vetDir[i] = vet[(meio + 1) + i];
        }

        // Sentinela: maior int possivel, nunca ganha a comparacao
        vetEsq[nEsq] = vetDir[nDir] = 0x7FFFFFFF;

        // Pega sempre o menor da frente de cada metade
        int iEsq = 0, iDir = 0;
        for (int i = esq; i <= dir; i++){
            if (vetEsq[iEsq] <= vetDir[iDir]){  // <= mantem estavel
                vet[i] = vetEsq[iEsq];
                iEsq++;
            } else {
                vet[i] = vetDir[iDir];
                iDir++;
            }
        }
        System.out.println ("intercalou " + esq + ".." + dir + ": " + Arrays.toString (vet));
    }

    public static void main (String [] args){
        int [] vet = {38, 27, 43, 3, 9, 82, 10};

        System.out.println ("Antes: " + Arrays.toString (vet));
        mergesort (vet, 0, vet.length - 1);
        System.out.println ("Depois: " + Arrays.toString (vet));
    }
}
