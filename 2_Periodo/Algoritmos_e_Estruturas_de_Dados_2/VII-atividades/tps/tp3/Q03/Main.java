import java.util.Scanner;
import java.io.File;

// javac -d Q03 Q03/Main.java
// java -cp Q03 Main < Q03/pub.in > meu.out
// diff meu.out Q03/pub.out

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

class Heapsort {

    // compara pelo co2 e, em caso de empate, pela transmissao; devolve < 0, 0 ou > 0
    private static int comparar(Veiculo a, Veiculo b) {
        int resp;
        if (a.getCo2() < b.getCo2()) {
            resp = -1;
        } else if (a.getCo2() > b.getCo2()) {
            resp = 1;
        } else {
            resp = a.getTransmissao().compareTo(b.getTransmissao()); // desempate pela transmissao
        } // end if
        return resp;
    } // end comparar

    // troca de lugar os veiculos das posicoes a e b do vetor
    private static void swap(Veiculo[] vetor, int a, int b) {
        Veiculo temp = vetor[a];
        vetor[a] = vetor[b];
        vetor[b] = temp;
    } // end swap

    // sobe o elemento da posicao tamHeap enquanto ele for maior que o pai
    private static void construir(Veiculo[] heap, int tamHeap) {
        for (int i = tamHeap; i > 1 && comparar(heap[i], heap[i / 2]) > 0; i /= 2) {
            swap(heap, i, i / 2);
        } // end for
    } // end construir

    // devolve a posicao do maior filho de i; se os dois filhos empatarem, fica com o da esquerda
    private static int getMaiorFilho(Veiculo[] heap, int i, int tamHeap) {
        int filho = 2 * i; // filho da esquerda
        if (filho < tamHeap && comparar(heap[filho + 1], heap[filho]) > 0) {
            filho++; // o da direita e maior
        } // end if
        return filho;
    } // end getMaiorFilho

    // desce a raiz trocando com o maior filho ate que ela fique maior que os dois filhos
    private static void reconstruir(Veiculo[] heap, int tamHeap) {
        int i = 1;
        while (i <= tamHeap / 2) {
            int filho = getMaiorFilho(heap, i, tamHeap);
            if (comparar(heap[i], heap[filho]) < 0) {
                swap(heap, i, filho);
                i = filho;
            } else {
                i = tamHeap; // ja esta no lugar certo: encerra o laco
            } // end if
        } // end while
    } // end reconstruir

    // ordena os n primeiros veiculos pelo co2 (desempate pela transmissao)
    public static void ordenar(Veiculo[] vetor, int n) {
        // copia para um vetor que comeca na posicao 1, assim os filhos de i ficam em 2i e 2i+1
        Veiculo[] heap = new Veiculo[n + 1];
        for (int i = 0; i < n; i++) {
            heap[i + 1] = vetor[i];
        } // end for

        // 1) construcao do heap: insere um elemento por vez
        for (int tamHeap = 2; tamHeap <= n; tamHeap++) {
            construir(heap, tamHeap);
        } // end for

        // 2) ordenacao: leva o maior para o fim e reconstroi o heap com os que sobraram
        int tamHeap = n;
        while (tamHeap > 1) {
            swap(heap, 1, tamHeap);
            tamHeap--;
            reconstruir(heap, tamHeap);
        } // end while

        // devolve para o vetor original, que comeca na posicao 0
        for (int i = 0; i < n; i++) {
            vetor[i] = heap[i + 1];
        } // end for
    } // end ordenar

} // end class Heapsort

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

    // le os ids, ordena os veiculos encontrados pelo co2 e mostra o resultado
    public static void main(String[] args) throws Exception {
        Veiculo[] veiculos = LeitorCsv.ler("/tmp/veiculos.csv"); // versao do Verde
        // Veiculo[] veiculos = LeitorCsv.ler("veiculos.csv"); -> versao local
        Scanner sc = new Scanner(System.in);

        Veiculo[] selecionados = new Veiculo[veiculos.length];
        int n = 0;

        // 1) guarda cada veiculo pesquisado
        String linha = sc.nextLine();
        while (!ehFim(linha)) {
            Veiculo v = pesquisar(veiculos, Integer.parseInt(linha));
            if (v != null && n < selecionados.length) {
                selecionados[n] = v;
                n++;
            } // end if
            linha = sc.nextLine();
        } // end while
        sc.close();

        // 2) ordena pelo co2
        Heapsort.ordenar(selecionados, n);

        // 3) imprime ja ordenado
        for (int i = 0; i < n; i++) {
            System.out.println(selecionados[i].format());
        } // end for
    } // end main

} // end class Main
