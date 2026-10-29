class Celula {                              // usada pela Pilha, Fila e Lista encadeadas
    public int elemento;
    public Celula prox;                     // aponta pra outra Celula (autorreferencia)

    public Celula (){
        this (0);
    }

    public Celula (int elemento){
        this.elemento = elemento;
        this.prox = null;                   // ainda nao aponta pra ninguem
    }

    public static void main (String [] args){
        // Liga 3 celulas na mao: 1 -> 2 -> 3 -> null
        Celula primeira = new Celula (1);
        primeira.prox = new Celula (2);
        primeira.prox.prox = new Celula (3);

        // Anda pelas celulas seguindo o prox
        for (Celula i = primeira; i != null; i = i.prox){
            System.out.print (i.elemento + " ");
        }
        System.out.println ("");

        // Referencia: c e primeira apontam pro MESMO objeto
        Celula c = primeira;
        c.elemento = 99;
        System.out.println ("primeira.elemento: " + primeira.elemento);
    }
}
