class FilaEncadeada {
    private Celula primeiro;                // celula-cabeca: nao guarda dado
    private Celula ultimo;

    public FilaEncadeada (){
        primeiro = new Celula ();
        ultimo = primeiro;                  // vazia: os dois na cabeca
    }

    // Insere no fim
    public void inserir (int x){
        ultimo.prox = new Celula (x);
        ultimo = ultimo.prox;
    }

    // Remove do inicio
    public int remover () throws Exception {
        if (primeiro == ultimo){
            throw new Exception ("Fila vazia!");
        }
        Celula tmp = primeiro;
        primeiro = primeiro.prox;           // a 1a de verdade vira a nova cabeca
        int resp = primeiro.elemento;
        tmp.prox = null;
        return resp;
    }

    public void mostrar (){
        System.out.print ("[ ");
        for (Celula i = primeiro.prox; i != null; i = i.prox){   // pula a cabeca
            System.out.print (i.elemento + " ");
        }
        System.out.println ("]");
    }

    public static void main (String [] args) throws Exception {
        FilaEncadeada fila = new FilaEncadeada ();

        fila.inserir (1);
        fila.inserir (2);
        fila.inserir (3);
        fila.mostrar ();

        System.out.println ("removeu: " + fila.remover ());   // o primeiro que entrou
        fila.mostrar ();
    }
}
