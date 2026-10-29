class PesquisaBinaria {
    // Iterativa (slide)
    public static boolean pesquisar (int [] vet, int x){
        boolean resp = false;
        int esq = 0, dir = vet.length - 1, meio;

        while (esq <= dir){
            meio = (esq + dir) / 2;
            System.out.println ("  esq=" + esq + " dir=" + dir + " meio=" + meio + " vet[meio]=" + vet[meio]);
            if (x == vet[meio]){
                resp = true;
                esq = dir + 1;        // forca a saida do while
            } else if (x > vet[meio]){
                esq = meio + 1;       // descarta a metade da esquerda
            } else {
                dir = meio - 1;       // descarta a metade da direita
            }
        }
        return resp;
    }

    // Recursiva (professor): mesma ideia, o intervalo vai nos parametros
    public static boolean pesquisarRec (int [] vet, int x, int esq, int dir){
        boolean resp;
        int meio = (esq + dir) / 2;

        if (esq > dir){
            resp = false;             // intervalo vazio: nao achou
        } else if (x == vet[meio]){
            resp = true;
        } else if (x > vet[meio]){
            resp = pesquisarRec (vet, x, meio + 1, dir);
        } else {
            resp = pesquisarRec (vet, x, esq, meio - 1);
        }
        return resp;
    }

    public static void main (String [] args){
        int [] vet = {2, 3, 5, 7, 9, 11, 15, 17, 20, 21, 30, 43, 49, 70, 71, 82};   // PRECISA estar ordenado

        System.out.println ("Procurando 43:");
        System.out.println ("Achou? " + pesquisar (vet, 43));

        // n = 16 -> no maximo lg(16) + 1 = 5 voltas
        System.out.println ("Procurando 35:");
        System.out.println ("Achou? " + pesquisar (vet, 35));

        System.out.println ("Recursiva, 43: " + pesquisarRec (vet, 43, 0, vet.length - 1));
        System.out.println ("Recursiva, 35: " + pesquisarRec (vet, 35, 0, vet.length - 1));
    }
}
