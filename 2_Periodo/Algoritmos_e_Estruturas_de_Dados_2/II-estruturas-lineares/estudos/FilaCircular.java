class FilaCircular {
    private int [] array;
    private int primeiro;                   // remove daqui
    private int ultimo;                     // insere aqui

    public FilaCircular (int tamanho){
        array = new int [tamanho + 1];      // +1: uma casa fica sempre vazia
        primeiro = ultimo = 0;
    }

    public void inserir (int x) throws Exception {
        // Cheia: o proximo do ultimo bateu no primeiro
        if ((ultimo + 1) % array.length == primeiro){
            throw new Exception ("Fila cheia!");
        }
        array[ultimo] = x;
        ultimo = (ultimo + 1) % array.length;   // % faz voltar pro 0 no fim do array
    }

    public int remover () throws Exception {
        // Vazia: os dois no mesmo lugar
        if (primeiro == ultimo){
            throw new Exception ("Fila vazia!");
        }
        int resp = array[primeiro];
        primeiro = (primeiro + 1) % array.length;   // nao desloca ninguem: so anda
        return resp;
    }

    public void mostrar (){
        System.out.print ("[ ");
        for (int i = primeiro; i != ultimo; i = (i + 1) % array.length){
            System.out.print (array[i] + " ");
        }
        System.out.println ("]");
    }

    public static void main (String [] args) throws Exception {
        FilaCircular fila = new FilaCircular (3);

        fila.inserir (1);
        fila.inserir (2);
        fila.inserir (3);
        fila.mostrar ();

        System.out.println ("removeu: " + fila.remover ());
        System.out.println ("removeu: " + fila.remover ());

        // Esses entram dando a volta no array
        fila.inserir (4);
        fila.inserir (5);
        fila.mostrar ();
    }
}
