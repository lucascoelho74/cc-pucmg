class PilhaEncadeada {
    private Celula topo;                    // sem celula-cabeca: comeca null

    public PilhaEncadeada (){
        topo = null;
    }

    // Empilhar: a nova vira o topo
    public void inserir (int x){
        Celula tmp = new Celula (x);
        tmp.prox = topo;                    // nova aponta pro topo antigo
        topo = tmp;                         // topo passa a ser a nova
    }

    // Desempilhar: tira o topo
    public int remover () throws Exception {
        if (topo == null){
            throw new Exception ("Pilha vazia!");
        }
        int resp = topo.elemento;
        Celula tmp = topo;
        topo = topo.prox;                   // topo desce 1
        tmp.prox = null;                    // solta a antiga (o Java recolhe)
        return resp;
    }

    public void mostrar (){
        System.out.print ("[ ");
        for (Celula i = topo; i != null; i = i.prox){
            System.out.print (i.elemento + " ");
        }
        System.out.println ("]");
    }

    public static void main (String [] args) throws Exception {
        PilhaEncadeada pilha = new PilhaEncadeada ();

        pilha.inserir (1);
        pilha.inserir (2);
        pilha.inserir (3);
        pilha.mostrar ();                   // mostra a partir do topo

        System.out.println ("removeu: " + pilha.remover ());   // o ultimo que entrou
        pilha.mostrar ();
    }
}
