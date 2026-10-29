class MaxMin {
    static int comp;   // conta as comparacoes entre elementos

    public static void maxMin (int [] vet){
        int n = vet.length;
        int max, min;
        comp = 0;

        // Os 2 primeiros: 1 comparacao
        comp++;
        if (vet[0] > vet[1]){
            max = vet[0];
            min = vet[1];
        } else {
            max = vet[1];
            min = vet[0];
        }

        // O resto: 1 ou 2 comparacoes por elemento
        for (int i = 2; i < n; i++){
            comp++;
            if (vet[i] > max){
                max = vet[i];
            } else {
                comp++;              // so testa o min se nao era maior
                if (vet[i] < min){
                    min = vet[i];
                }
            }
        }
        System.out.println ("max: " + max + "  min: " + min + "  comparacoes: " + comp);
    }

    public static void main (String [] args){
        int [] crescente   = {1, 2, 3, 4, 5, 6};
        int [] decrescente = {6, 5, 4, 3, 2, 1};

        // Melhor caso: todo mundo e maior que o max -> 1 + (n-2) = 5
        maxMin (crescente);

        // Pior caso: ninguem e maior que o max -> 1 + 2(n-2) = 9
        maxMin (decrescente);
    }
}
