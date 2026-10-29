class ListaEncadeada {
    private Celula primeiro;                // celula-cabeca
    private Celula ultimo;

    public ListaEncadeada (){
        primeiro = new Celula ();
        ultimo = primeiro;
    }

    public void inserirInicio (int x){
        Celula tmp = new Celula (x);
        tmp.prox = primeiro.prox;           // nova aponta pra antiga 1a
        primeiro.prox = tmp;                // cabeca aponta pra nova
        if (primeiro == ultimo){            // lista estava vazia
            ultimo = tmp;
        }
    }

    public void inserirFim (int x){
        ultimo.prox = new Celula (x);
        ultimo = ultimo.prox;
    }

    public int removerInicio () throws Exception {
        if (primeiro == ultimo){
            throw new Exception ("Lista vazia!");
        }
        Celula tmp = primeiro;
        primeiro = primeiro.prox;           // igual a fila
        int resp = primeiro.elemento;
        tmp.prox = null;
        return resp;
    }

    public int removerFim () throws Exception {
        if (primeiro == ultimo){
            throw new Exception ("Lista vazia!");
        }
        // Anda ate a penultima (nao da pra voltar do ultimo)
        Celula i;
        for (i = primeiro; i.prox != ultimo; i = i.prox);
        int resp = ultimo.elemento;
        ultimo = i;
        ultimo.prox = null;
        return resp;
    }

    public void inserir (int x, int pos) throws Exception {
        int tamanho = tamanho ();
        if (pos < 0 || pos > tamanho){
            throw new Exception ("Posicao invalida!");
        } else if (pos == 0){
            inserirInicio (x);
        } else if (pos == tamanho){
            inserirFim (x);
        } else {
            // Anda ate a celula ANTES da posicao
            Celula i = primeiro;
            for (int j = 0; j < pos; j++){
                i = i.prox;
            }
            Celula tmp = new Celula (x);
            tmp.prox = i.prox;              // 1o a nova aponta pra frente
            i.prox = tmp;                   // depois a de tras aponta pra nova
        }
    }

    public int remover (int pos) throws Exception {
        int tamanho = tamanho ();
        int resp;
        if (primeiro == ultimo || pos < 0 || pos >= tamanho){
            throw new Exception ("Posicao invalida!");
        } else if (pos == 0){
            resp = removerInicio ();
        } else if (pos == tamanho - 1){
            resp = removerFim ();
        } else {
            Celula i = primeiro;
            for (int j = 0; j < pos; j++){
                i = i.prox;
            }
            Celula tmp = i.prox;            // quem vai sair
            resp = tmp.elemento;
            i.prox = tmp.prox;              // pula por cima dela
            tmp.prox = null;
        }
        return resp;
    }

    public int tamanho (){
        int tamanho = 0;
        for (Celula i = primeiro; i != ultimo; i = i.prox){
            tamanho++;
        }
        return tamanho;
    }

    public void mostrar (){
        System.out.print ("[ ");
        for (Celula i = primeiro.prox; i != null; i = i.prox){
            System.out.print (i.elemento + " ");
        }
        System.out.println ("]");
    }

    public static void main (String [] args) throws Exception {
        ListaEncadeada lista = new ListaEncadeada ();

        lista.inserirFim (1);
        lista.inserirFim (2);
        lista.inserirInicio (0);
        lista.inserir (9, 1);
        lista.mostrar ();

        System.out.println ("removeu do inicio: " + lista.removerInicio ());
        System.out.println ("removeu do fim: " + lista.removerFim ());
        System.out.println ("removeu da pos 0: " + lista.remover (0));
        lista.mostrar ();
    }
}
