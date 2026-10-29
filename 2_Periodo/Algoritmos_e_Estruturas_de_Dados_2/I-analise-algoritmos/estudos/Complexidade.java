class Complexidade {
    public static void main (String [] args){
        int [] tamanhos = {10, 100, 1000};

        for (int t = 0; t < tamanhos.length; t++){
            int n = tamanhos[t];
            int simples = 0, duplo = 0, triangulo = 0, metade = 0;

            // Laco simples: roda n vezes -> Theta(n)
            for (int i = 0; i < n; i++){
                simples++;
            }

            // Laco dentro de laco: n * n vezes -> Theta(n^2)
            for (int i = 0; i < n; i++){
                for (int j = 0; j < n; j++){
                    duplo++;
                }
            }

            // j comeca em i+1: n(n-1)/2 vezes -> ainda Theta(n^2)
            for (int i = 0; i < n; i++){
                for (int j = i + 1; j < n; j++){
                    triangulo++;
                }
            }

            // i cai pela metade: lg(n) + 1 vezes -> Theta(lg n)
            for (int i = n; i > 0; i /= 2){
                metade++;
            }

            // Saida
            System.out.println ("n = " + n);
            System.out.println ("  simples:   " + simples);
            System.out.println ("  duplo:     " + duplo);
            System.out.println ("  triangulo: " + triangulo);
            System.out.println ("  metade:    " + metade);
        }
    }
}
