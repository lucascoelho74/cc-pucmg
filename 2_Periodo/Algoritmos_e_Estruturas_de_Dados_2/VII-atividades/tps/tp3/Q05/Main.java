import java.util.Scanner;
import java.io.File;

// javac -d Q05 Q05/Main.java
// java -cp Q05 Main < Q05/pub.in > meu.out
// diff meu.out Q05/pub.out

class Data {
    private int ano;
    private int mes;
    private int dia;

    // gets
    public int getAno() {
        return ano;
    }

    public int getMes() {
        return mes;
    }

    public int getDia() {
        return dia;
    }

    // recebe no formato AAAA-MM-DD
    public static Data parseData(String s) {
        String[] partes = s.split("-");
        Data d = new Data();
        d.ano = Integer.parseInt(partes[0]);
        d.mes = Integer.parseInt(partes[1]);
        d.dia = Integer.parseInt(partes[2]);
        return d;
    } // end parseData

    // devolve no formato DD/MM/AAAA
    public String format() {
        return String.format("%02d/%02d/%04d", dia, mes, ano);
    } // end format

} // end class Data

class Veiculo {
    private int id;
    private String marca;
    private String modelo;
    private int ano;
    private String categoria;
    private String[] combustivel;
    private int cilindros;
    private double cilindrada;
    private String transmissao;
    private String tracao;
    private double consumoCidade;
    private double consumoEstrada;
    private double co2;
    private boolean turbo;
    private Data dataRegistro;

    // gets
    public int getId() {
        return id;
    }

    public String getMarca() {
        return marca;
    }

    public String getModelo() {
        return modelo;
    }

    public int getAno() {
        return ano;
    }

    public String getCategoria() {
        return categoria;
    }

    public String[] getCombustivel() {
        return combustivel;
    }

    public int getCilindros() {
        return cilindros;
    }

    public double getCilindrada() {
        return cilindrada;
    }

    public String getTransmissao() {
        return transmissao;
    }

    public String getTracao() {
        return tracao;
    }

    public double getConsumoCidade() {
        return consumoCidade;
    }

    public double getConsumoEstrada() {
        return consumoEstrada;
    }

    public double getCo2() {
        return co2;
    }

    public boolean getTurbo() {
        return turbo;
    }

    public Data getDataRegistro() {
        return dataRegistro;
    }

    // recebe uma linha do csv e monta o veiculo
    public static Veiculo parseVeiculo(String s) {
        String[] atributos = s.split(",");
        Veiculo v = new Veiculo();
        v.id = Integer.parseInt(atributos[0]);
        v.marca = atributos[1];
        v.modelo = atributos[2];
        v.ano = Integer.parseInt(atributos[3]);
        v.categoria = atributos[4];
        v.combustivel = atributos[5].split(";"); // pode ter mais de um, ex: Gasoline;Electricity
        v.cilindros = Integer.parseInt(atributos[6]);
        v.cilindrada = Double.parseDouble(atributos[7]);
        v.transmissao = atributos[8];
        v.tracao = atributos[9];
        v.consumoCidade = Double.parseDouble(atributos[10]);
        v.consumoEstrada = Double.parseDouble(atributos[11]);
        v.co2 = Double.parseDouble(atributos[12]);
        v.turbo = Boolean.parseBoolean(atributos[13]);
        v.dataRegistro = Data.parseData(atributos[14]);
        return v;
    } // end parseVeiculo

    // devolve o veiculo no formato pedido pelo enunciado
    public String format() {
        String combustiveis = combustivel[0];
        for (int i = 1; i < combustivel.length; i++) {
            combustiveis += "," + combustivel[i]; // demais combustiveis separados por virgula
        } // end for
        return "[" + id + " ## " + marca + " ## " + modelo + " ## " + ano + " ## " + categoria
                + " ## [" + combustiveis + "] ## " + cilindros + " ## " + cilindrada + " ## " + transmissao
                + " ## " + tracao + " ## " + String.format("%.2f", consumoCidade) + " ## "
                + String.format("%.2f", consumoEstrada) + " ## " + co2 + " ## " + turbo + " ## "
                + dataRegistro.format() + "]";
    } // end format

} // end class Veiculo

class LeitorCsv {

    // le o csv inteiro e devolve um vetor so com os veiculos lidos
    public static Veiculo[] ler(String caminhoArquivo) throws Exception {
        Scanner sc = new Scanner(new File(caminhoArquivo));
        Veiculo[] lidos = new Veiculo[1000];
        int n = 0;
        sc.nextLine(); // pula o cabecalho
        while (sc.hasNextLine()) {
            lidos[n] = Veiculo.parseVeiculo(sc.nextLine());
            n++;
        } // end while
        sc.close();

        // copia para um vetor do tamanho certo, assim veiculos.length = quantidade lida
        Veiculo[] veiculos = new Veiculo[n];
        for (int i = 0; i < n; i++) {
            veiculos[i] = lidos[i];
        } // end for
        return veiculos;
    } // end ler

} // end class LeitorCsv

class CelulaDupla {
    public Veiculo elemento; // veiculo guardado na celula
    public CelulaDupla ant; // celula anterior
    public CelulaDupla prox; // proxima celula

    // cria uma celula vazia (usada como cabeca da lista)
    public CelulaDupla() {
        this(null);
    } // end CelulaDupla

    // cria uma celula guardando o veiculo informado
    public CelulaDupla(Veiculo elemento) {
        this.elemento = elemento;
        this.ant = null;
        this.prox = null;
    } // end CelulaDupla

} // end class CelulaDupla

class ListaDupla {
    private CelulaDupla primeiro; // celula cabeca: nao guarda veiculo, so marca o inicio
    private CelulaDupla ultimo; // ultima celula da lista

    // cria a celula cabeca e deixa a lista vazia
    public ListaDupla() {
        primeiro = new CelulaDupla();
        ultimo = primeiro;
    } // end ListaDupla

    // insere o veiculo na ultima posicao da lista
    public void inserirFim(Veiculo veiculo) {
        ultimo.prox = new CelulaDupla(veiculo);
        ultimo.prox.ant = ultimo;
        ultimo = ultimo.prox;
    } // end inserirFim

    // devolve quantos veiculos existem na lista
    public int tamanho() {
        int tamanho = 0;
        for (CelulaDupla i = primeiro; i != ultimo; i = i.prox) {
            tamanho++;
        } // end for
        return tamanho;
    } // end tamanho

    // mostra os veiculos da lista do primeiro ao ultimo, um por linha
    public void mostrar() {
        for (CelulaDupla i = primeiro.prox; i != null; i = i.prox) {
            System.out.println(i.elemento.format());
        } // end for
    } // end mostrar

    // Ordenacao

    // converte uma letra maiuscula para minuscula; outros caracteres ficam iguais
    private static char minusculo(char c) {
        if (c >= 'A' && c <= 'Z') {
            c = (char) (c + ('a' - 'A'));
        } // end if
        return c;
    } // end minusculo

    // compara duas strings ignorando maiusculas/minusculas; devolve < 0, 0 ou > 0, como o compareTo
    private static int compararIgnorandoCaixa(String a, String b) {
        int resp = 0;
        int i = 0;
        while (resp == 0 && i < a.length() && i < b.length()) {
            resp = minusculo(a.charAt(i)) - minusculo(b.charAt(i));
            i++;
        } // end while
        if (resp == 0) {
            resp = a.length() - b.length(); // se uma e prefixo da outra, a menor vem antes
        } // end if
        return resp;
    } // end compararIgnorandoCaixa

    // compara pelo consumo na estrada e, em caso de empate, pela marca; devolve < 0, 0 ou > 0
    private static int comparar(Veiculo a, Veiculo b) {
        int resp;
        if (a.getConsumoEstrada() < b.getConsumoEstrada()) {
            resp = -1;
        } else if (a.getConsumoEstrada() > b.getConsumoEstrada()) {
            resp = 1;
        } else {
            resp = compararIgnorandoCaixa(a.getMarca(), b.getMarca()); // desempate pela marca
        } // end if
        return resp;
    } // end comparar

    // troca os veiculos guardados nas celulas a e b (as celulas continuam no mesmo lugar)
    private void swap(CelulaDupla a, CelulaDupla b) {
        Veiculo temp = a.elemento;
        a.elemento = b.elemento;
        b.elemento = temp;
    } // end swap

    // ordena a lista pelo consumo na estrada (desempate pela marca) usando quicksort
    public void quicksort() {
        int n = tamanho();
        if (n > 1) {
            quicksort(primeiro.prox, 0, ultimo, n - 1);
        } // end if
    } // end quicksort

    // mesmo quicksort do vetor, mas i e j sao celulas: i avanca pelo prox e j volta pelo ant;
    // posI e posJ guardam as posicoes de i e j para saber quando eles se cruzam
    private void quicksort(CelulaDupla esq, int posEsq, CelulaDupla dir, int posDir) {
        CelulaDupla i = esq;
        CelulaDupla j = dir;
        int posI = posEsq;
        int posJ = posDir;

        // o pivo e o veiculo da celula do meio
        CelulaDupla meio = esq;
        for (int k = posEsq; k < (posEsq + posDir) / 2; k++) {
            meio = meio.prox;
        } // end for
        Veiculo pivo = meio.elemento;

        while (posI <= posJ) {
            // procura pela esquerda alguem que nao seja menor que o pivo
            while (comparar(i.elemento, pivo) < 0) {
                i = i.prox;
                posI++;
            } // end while

            // procura pela direita alguem que nao seja maior que o pivo
            while (comparar(j.elemento, pivo) > 0) {
                j = j.ant;
                posJ--;
            } // end while

            if (posI <= posJ) {
                swap(i, j);
                i = i.prox;
                posI++;
                j = j.ant;
                posJ--;
            } // end if
        } // end while

        if (posEsq < posJ) {
            quicksort(esq, posEsq, j, posJ);
        } // end if
        if (posI < posDir) {
            quicksort(i, posI, dir, posDir);
        } // end if
    } // end quicksort

} // end class ListaDupla

class Main {

    // indica se chegou no fim da entrada
    private static boolean ehFim(String texto) {
        return texto.equals("-1");
    } // end ehFim

    // pesquisa sequencial pelo id, devolve null se nao encontrar
    public static Veiculo pesquisar(Veiculo[] veiculos, int id) {
        Veiculo resp = null;
        for (int i = 0; i < veiculos.length && resp == null; i++) {
            if (veiculos[i].getId() == id) {
                resp = veiculos[i];
            } // end if
        } // end for
        return resp;
    } // end pesquisar

    // le os ids, ordena a lista dupla pelo consumo na estrada e mostra o resultado
    public static void main(String[] args) throws Exception {
        Veiculo[] veiculos = LeitorCsv.ler("/tmp/veiculos.csv"); // versao do Verde
        // Veiculo[] veiculos = LeitorCsv.ler("veiculos.csv"); -> versao local
        Scanner sc = new Scanner(System.in);
        ListaDupla lista = new ListaDupla();

        // 1) insere no fim da lista cada veiculo pesquisado
        String linha = sc.nextLine();
        while (!ehFim(linha)) {
            Veiculo v = pesquisar(veiculos, Integer.parseInt(linha));
            if (v != null) {
                lista.inserirFim(v);
            } // end if
            linha = sc.nextLine();
        } // end while
        sc.close();

        // 2) ordena pelo consumo na estrada
        lista.quicksort();

        // 3) mostra a lista ja ordenada, do primeiro ao ultimo
        lista.mostrar();
    } // end main

} // end class Main
