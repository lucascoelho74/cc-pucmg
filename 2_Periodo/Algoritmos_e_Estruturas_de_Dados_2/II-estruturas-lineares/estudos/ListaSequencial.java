class ListaSequencial {
    private int [] array;
    private int n;                          // quantos elementos tem agora

    public ListaSequencial (int tamanho){
        array = new int [tamanho];
        n = 0;
    }

    public void inserirInicio (int x) throws Exception {
        if (n >= array.length){
            throw new Exception ("Lista cheia!");
        }
        // Empurra todo mundo 1 casa pra direita
        for (int i = n; i > 0; i--){
            array[i] = array[i - 1];
        }
        array[0] = x;
        n++;
    }

    public void inserirFim (int x) throws Exception {
        if (n >= array.length){
            throw new Exception ("Lista cheia!");
        }
        array[n] = x;                       // n e a 1a posicao livre
        n++;
    }

    public void inserir (int x, int pos) throws Exception {
        if (n >= array.length || pos < 0 || pos > n){
            throw new Exception ("Erro ao inserir!");
        }
        // Empurra pra direita so quem esta de pos em diante
        for (int i = n; i > pos; i--){
            array[i] = array[i - 1];
        }
        array[pos] = x;
        n++;
    }

    public int removerInicio () throws Exception {
        if (n == 0){
            throw new Exception ("Lista vazia!");
        }
        int resp = array[0];
        n--;
        // Puxa todo mundo 1 casa pra esquerda
        for (int i = 0; i < n; i++){
            array[i] = array[i + 1];
        }
        return resp;
    }

    public int removerFim () throws Exception {
        if (n == 0){
            throw new Exception ("Lista vazia!");
        }
        n--;
        return array[n];                    // nao precisa apagar: n ja diminuiu
    }

    public int remover (int pos) throws Exception {
        if (n == 0 || pos < 0 || pos >= n){
            throw new Exception ("Erro ao remover!");
        }
        int resp = array[pos];
        n--;
        for (int i = pos; i < n; i++){
            array[i] = array[i + 1];
        }
        return resp;
    }

    public void mostrar (){
        System.out.print ("[ ");
        for (int i = 0; i < n; i++){
            System.out.print (array[i] + " ");
        }
        System.out.println ("]");
    }

    public static void main (String [] args) throws Exception {
        ListaSequencial lista = new ListaSequencial (6);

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
