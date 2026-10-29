class ListaDupla {
    private CelulaDupla primeiro;           // celula-cabeca
    private CelulaDupla ultimo;

    public ListaDupla (){
        primeiro = new CelulaDupla ();
        ultimo = primeiro;
    }

    public void inserirInicio (int x){
        CelulaDupla tmp = new CelulaDupla (x);
        tmp.ant = primeiro;
        tmp.prox = primeiro.prox;
        primeiro.prox = tmp;
        if (primeiro == ultimo){
            ultimo = tmp;
        } else {
            tmp.prox.ant = tmp;             // a antiga 1a volta pra nova
        }
    }

    public void inserirFim (int x){
        ultimo.prox = new CelulaDupla (x);
        ultimo.prox.ant = ultimo;           // a nova volta pro antigo ultimo
        ultimo = ultimo.prox;
    }

    public int removerInicio () throws Exception {
        if (primeiro == ultimo){
            throw new Exception ("Lista vazia!");
        }
        CelulaDupla tmp = primeiro;
        primeiro = primeiro.prox;
        int resp = primeiro.elemento;
        tmp.prox = null;
        primeiro.ant = null;
        return resp;
    }

    // Aqui a dupla ganha: volta pelo ant, sem andar a lista toda
    public int removerFim () throws Exception {
        if (primeiro == ultimo){
            throw new Exception ("Lista vazia!");
        }
        int resp = ultimo.elemento;
        ultimo = ultimo.ant;
        ultimo.prox.ant = null;
        ultimo.prox = null;
        return resp;
    }

    public void mostrar (){
        System.out.print ("[ ");
        for (CelulaDupla i = primeiro.prox; i != null; i = i.prox){
            System.out.print (i.elemento + " ");
        }
        System.out.println ("]");
    }

    public void mostrarInverso (){
        System.out.print ("[ ");
        for (CelulaDupla i = ultimo; i != primeiro; i = i.ant){
            System.out.print (i.elemento + " ");
        }
        System.out.println ("]");
    }

    public static void main (String [] args) throws Exception {
        ListaDupla lista = new ListaDupla ();

        lista.inserirFim (1);
        lista.inserirFim (2);
        lista.inserirInicio (0);
        lista.mostrar ();
        lista.mostrarInverso ();

        System.out.println ("removeu do fim: " + lista.removerFim ());
        lista.mostrar ();
    }
}

class CelulaDupla {
    public int elemento;
    public CelulaDupla ant;                 // aponta pra de tras
    public CelulaDupla prox;                // aponta pra da frente

    public CelulaDupla (){
        this (0);
    }

    public CelulaDupla (int elemento){
        this.elemento = elemento;
        this.ant = this.prox = null;
    }
}
