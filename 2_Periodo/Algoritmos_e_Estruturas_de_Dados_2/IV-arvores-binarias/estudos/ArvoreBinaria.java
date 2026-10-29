class ArvoreBinaria {
    private No raiz;                        // vazia: raiz = null

    public ArvoreBinaria (){
        raiz = null;
    }

    // Inserir: menor vai pra esquerda, maior vai pra direita
    public void inserir (int x) throws Exception {
        raiz = inserir (x, raiz);
    }

    private No inserir (int x, No i) throws Exception {
        if (i == null){
            i = new No (x);                 // achou o lugar vazio
        } else if (x < i.elemento){
            i.esq = inserir (x, i.esq);     // quem chamou grava o no devolvido
        } else if (x > i.elemento){
            i.dir = inserir (x, i.dir);
        } else {
            throw new Exception ("Elemento repetido!");
        }
        return i;
    }

    // Pesquisar: a cada no descarta um lado inteiro
    public boolean pesquisar (int x){
        return pesquisar (x, raiz);
    }

    private boolean pesquisar (int x, No i){
        boolean resp;
        if (i == null){
            resp = false;
        } else if (x == i.elemento){
            resp = true;
        } else if (x < i.elemento){
            resp = pesquisar (x, i.esq);
        } else {
            resp = pesquisar (x, i.dir);
        }
        return resp;
    }

    // Central: esq, no, dir -> sai em ordem crescente
    private void caminharCentral (No i){
        if (i != null){
            caminharCentral (i.esq);
            System.out.print (i.elemento + " ");
            caminharCentral (i.dir);
        }
    }

    // Pre: no, esq, dir
    private void caminharPre (No i){
        if (i != null){
            System.out.print (i.elemento + " ");
            caminharPre (i.esq);
            caminharPre (i.dir);
        }
    }

    // Pos: esq, dir, no
    private void caminharPos (No i){
        if (i != null){
            caminharPos (i.esq);
            caminharPos (i.dir);
            System.out.print (i.elemento + " ");
        }
    }

    // Altura: o maior caminho da raiz ate uma folha
    public int getAltura (){
        return getAltura (raiz);
    }

    private int getAltura (No i){
        int resp;
        if (i == null){
            resp = -1;                      // arvore vazia
        } else {
            int altEsq = getAltura (i.esq);
            int altDir = getAltura (i.dir);
            resp = 1 + Math.max (altEsq, altDir);
        }
        return resp;
    }

    // Remover: 3 casos (folha, 1 filho, 2 filhos)
    public void remover (int x) throws Exception {
        raiz = remover (x, raiz);
    }

    private No remover (int x, No i) throws Exception {
        if (i == null){
            throw new Exception ("Elemento nao existe!");
        } else if (x < i.elemento){
            i.esq = remover (x, i.esq);
        } else if (x > i.elemento){
            i.dir = remover (x, i.dir);
        } else if (i.dir == null){
            i = i.esq;                      // sem filho na direita: sobe o da esquerda
        } else if (i.esq == null){
            i = i.dir;                      // sem filho na esquerda: sobe o da direita
        } else {
            i.esq = maiorEsq (i, i.esq);    // 2 filhos: troca pelo maior da esquerda
        }
        return i;
    }

    // Anda tudo pra direita na subarvore da esquerda
    private No maiorEsq (No i, No j){
        if (j.dir == null){
            i.elemento = j.elemento;        // copia o maior pro no removido
            j = j.esq;                      // e tira o maior do lugar dele
        } else {
            j.dir = maiorEsq (i, j.dir);
        }
        return j;
    }

    public void mostrar (){
        System.out.print ("central: ");
        caminharCentral (raiz);
        System.out.print ("\npre:     ");
        caminharPre (raiz);
        System.out.print ("\npos:     ");
        caminharPos (raiz);
        System.out.println ("");
    }

    public static void main (String [] args) throws Exception {
        ArvoreBinaria arvore = new ArvoreBinaria ();
        int [] valores = {3, 5, 1, 8, 2, 4, 7, 6};

        for (int i = 0; i < valores.length; i++){
            arvore.inserir (valores[i]);
        }
        arvore.mostrar ();
        System.out.println ("altura: " + arvore.getAltura ());
        System.out.println ("tem o 7? " + arvore.pesquisar (7));
        System.out.println ("tem o 9? " + arvore.pesquisar (9));

        // Um de cada caso
        arvore.remover (2);                 // folha
        arvore.remover (7);                 // 1 filho (o 6)
        arvore.remover (3);                 // 2 filhos (e a raiz): vira o 1
        System.out.println ("\nDepois de remover 2, 7 e 3:");
        arvore.mostrar ();
    }
}

class No {
    public int elemento;
    public No esq, dir;                     // filho da esquerda e da direita

    public No (int elemento){
        this.elemento = elemento;
        this.esq = this.dir = null;
    }
}
