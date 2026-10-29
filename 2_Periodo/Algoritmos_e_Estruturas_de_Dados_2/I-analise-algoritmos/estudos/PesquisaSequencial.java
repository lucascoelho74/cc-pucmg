class PesquisaSequencial {
    public static boolean pesquisar (int [] vet, int x){
        boolean resp = false;
        int n = vet.length;

        for (int i = 0; i < n; i++){
            System.out.println ("  olhou vet[" + i + "] = " + vet[i]);
            if (vet[i] == x){
                resp = true;
                i = n;            // forca a saida do for
            }
        }
        return resp;
    }

    public static void main (String [] args){
        int [] vet = {7, 3, 9, 1, 5};   // nao precisa estar ordenado

        // Melhor caso: x e o primeiro -> 1 comparacao
        System.out.println ("Procurando 7:");
        System.out.println ("Achou? " + pesquisar (vet, 7));

        // Pior caso: x nao existe -> n comparacoes
        System.out.println ("Procurando 8:");
        System.out.println ("Achou? " + pesquisar (vet, 8));
    }
}
