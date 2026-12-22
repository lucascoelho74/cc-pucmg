class No {
    int elemento;
    No esq;
    No dir;

    No(int elemento) {
        this(elemento, null, null);
    }

    No(int elemento, No esq, No dir) {
        this.elemento = elemento;
        this.esq = esq;
        this.dir = dir;
    }
}

class ArvoreBinaria {
    No raiz;

    ArvoreBinaria() {
        raiz = null;
    }

    void inserir(int x) throws Exception {
        raiz = inserir(x, raiz);
    }

    No inserir(int x, No i) throws Exception {
        if (i == null) {
            i = new No(x);
        } else if (x < i.elemento) {
            i.esq = inserir(x, i.esq);
        } else if (x > i.elemento) {
            i.dir = inserir(x, i.dir);
        } else {
            throw new Exception("elemento existente");
        }
        return i;
    }

    void inserirPai(int x) throws Exception {
        if (raiz == null) {
            raiz = new No(x);
        } else {
            inserirPai(x, raiz, null);
        }
    }

    void inserirPai(int x, No i, No pai) throws Exception {
        if (i == null) {
            if (x < pai.elemento) {
                pai.esq = new No(x);
            } else {
                pai.dir = new No(x);
            }
        } else if (x < i.elemento) {
            inserirPai(x, i.esq, i);
        } else if (x > i.elemento) {
            inserirPai(x, i.dir, i);
        } else {
            throw new Exception("elemento existente");
        }
    }

    boolean pesquisar(int x) {
        return pesquisar(x, raiz);
    }

    boolean pesquisar(int x, No i) {
        boolean resp;
        if (i == null) {
            resp = false;
        } else if (x == i.elemento) {
            resp = true;
        } else if (x < i.elemento) {
            resp = pesquisar(x, i.esq);
        } else {
            resp = pesquisar(x, i.dir);
        }
        return resp;
    }

    void caminharCentral() {
        caminharCentral(raiz);
        System.out.println();
    }

    void caminharCentral(No i) {
        if (i != null) {
            caminharCentral(i.esq);
            System.out.print(i.elemento + " ");
            caminharCentral(i.dir);
        }
    }

    void caminharPre() {
        caminharPre(raiz);
        System.out.println();
    }

    void caminharPre(No i) {
        if (i != null) {
            System.out.print(i.elemento + " ");
            caminharPre(i.esq);
            caminharPre(i.dir);
        }
    }

    void caminharPos() {
        caminharPos(raiz);
        System.out.println();
    }

    void caminharPos(No i) {
        if (i != null) {
            caminharPos(i.esq);
            caminharPos(i.dir);
            System.out.print(i.elemento + " ");
        }
    }

    void remover(int x) throws Exception {
        raiz = remover(x, raiz);
    }

    No remover(int x, No i) throws Exception {
        if (i == null) {
            throw new Exception("elemento inexistente");
        } else if (x < i.elemento) {
            i.esq = remover(x, i.esq);
        } else if (x > i.elemento) {
            i.dir = remover(x, i.dir);
        } else if (i.dir == null) {
            i = i.esq;
        } else if (i.esq == null) {
            i = i.dir;
        } else {
            i.esq = maiorEsq(i, i.esq); // 2 filhos: troca pelo maior da esquerda
        }
        return i;
    }

    No maiorEsq(No i, No j) {
        if (j.dir == null) {
            i.elemento = j.elemento;
            j = j.esq;
        } else {
            j.dir = maiorEsq(i, j.dir);
        }
        return j;
    }
}

class Main {
    public static void main(String[] args) throws Exception {
        ArvoreBinaria arvore = new ArvoreBinaria();
        int[] valores = {3, 5, 1, 8, 2, 4};
        for (int i = 0; i < valores.length; i++) {
            arvore.inserir(valores[i]);
        }
        arvore.inserirPai(7);
        arvore.inserirPai(6);

        arvore.caminharCentral();
        arvore.caminharPre();
        arvore.caminharPos();
        System.out.println(arvore.pesquisar(7) + " " + arvore.pesquisar(9));

        arvore.remover(2); // folha
        arvore.remover(7); // 1 filho
        arvore.remover(3); // 2 filhos
        arvore.caminharCentral();
    }
}
