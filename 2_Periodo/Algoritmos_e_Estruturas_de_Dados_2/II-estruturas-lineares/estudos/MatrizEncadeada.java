class MatrizEncadeada {
    private CelulaMatriz inicio;            // canto de cima, na esquerda
    private int linha, coluna;

    public MatrizEncadeada (int linha, int coluna){
        this.linha = linha;
        this.coluna = coluna;
        inicio = new CelulaMatriz ();

        // 1a linha: liga pra direita (dir) e de volta (esq)
        CelulaMatriz i = inicio;
        for (int j = 1; j < coluna; j++){
            i.dir = new CelulaMatriz ();
            i.dir.esq = i;
            i = i.dir;
        }

        // Demais linhas: cria embaixo e liga tambem com a de cima
        i = inicio;
        for (int l = 1; l < linha; l++){
            i.inf = new CelulaMatriz ();
            i.inf.sup = i;
            CelulaMatriz atual = i.inf;     // celula nova
            CelulaMatriz acima = i;         // celula em cima dela

            for (int c = 1; c < coluna; c++){
                atual.dir = new CelulaMatriz ();
                atual.dir.esq = atual;
                acima = acima.dir;
                acima.inf = atual.dir;      // liga com a de cima
                atual.dir.sup = acima;
                atual = atual.dir;
            }
            i = i.inf;                      // desce pra proxima linha
        }
    }

    // Numera 1, 2, 3... andando linha por linha
    public void preencher (){
        int valor = 1;
        for (CelulaMatriz i = inicio; i != null; i = i.inf){        // desce
            for (CelulaMatriz j = i; j != null; j = j.dir){         // anda pra direita
                j.elemento = valor;
                valor++;
            }
        }
    }

    public void mostrar (){
        for (CelulaMatriz i = inicio; i != null; i = i.inf){
            for (CelulaMatriz j = i; j != null; j = j.dir){
                System.out.print (j.elemento + "\t");
            }
            System.out.println ("");
        }
    }

    // So faz sentido em matriz quadrada
    public void mostrarDiagonalPrincipal (){
        CelulaMatriz i = inicio;
        while (i != null){
            System.out.print (i.elemento + " ");
            if (i.inf == null){
                i = null;                   // estava na ultima linha
            } else {
                i = i.inf.dir;              // desce 1 e anda 1 pra direita
            }
        }
        System.out.println ("");
    }

    public static void main (String [] args){
        MatrizEncadeada m = new MatrizEncadeada (3, 3);

        m.preencher ();
        m.mostrar ();

        System.out.print ("Diagonal principal: ");
        m.mostrarDiagonalPrincipal ();
    }
}

class CelulaMatriz {
    public int elemento;
    public CelulaMatriz sup, inf, esq, dir; // vizinhas de cima, baixo, esquerda e direita

    public CelulaMatriz (){
        this.elemento = 0;
        this.sup = this.inf = this.esq = this.dir = null;
    }
}
