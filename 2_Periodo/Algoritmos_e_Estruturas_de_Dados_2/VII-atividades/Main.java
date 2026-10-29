import java.util.*;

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

    void inserir(int x) {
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

    void inserirPai(int x) {
    }

    boolean pesquisar(int x) {
    }

    void caminharCentral() {
    }

    void caminharPre() {
    }

    void caminharPos() {
    }

    void remover(int x) {
    }
}

class Main {
    public static void main() {

    }
}