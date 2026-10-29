import java.util.Scanner;
import java.io.File;

// javac -d Q01 Q01/Main.java
// java -cp Q01 Main < Q01/pub.in > meu.out
// diff meu.out Q01/pub.out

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

class Mergesort {

    // compara pelo consumo na cidade e, em caso de empate, pela categoria; devolve < 0, 0 ou > 0
    private static int comparar(Veiculo a, Veiculo b) {
        int resp;
        if (a.getConsumoCidade() < b.getConsumoCidade()) {
            resp = -1;
        } else if (a.getConsumoCidade() > b.getConsumoCidade()) {
            resp = 1;
        } else {
            resp = a.getCategoria().compareTo(b.getCategoria()); // desempate pela categoria
        } // end if
        return resp;
    } // end comparar

    // intercala as duas metades ja ordenadas vetor[esq..meio] e vetor[meio+1..dir]
    private static void intercalar(Veiculo[] vetor, int esq, int meio, int dir) {
        int n1 = meio - esq + 1; // tamanho da metade da esquerda
        int n2 = dir - meio; // tamanho da metade da direita
        Veiculo[] a1 = new Veiculo[n1];
        Veiculo[] a2 = new Veiculo[n2];

        // copia cada metade para um vetor auxiliar
        for (int i = 0; i < n1; i++) {
            a1[i] = vetor[esq + i];
        } // end for
        for (int j = 0; j < n2; j++) {
            a2[j] = vetor[meio + 1 + j];
        } // end for

        // devolve para o vetor sempre o menor entre o proximo de a1 e o proximo de a2;
        // no empate total sai primeiro o da esquerda, mantendo a ordem de entrada (estavel)
        int i = 0;
        int j = 0;
        for (int k = esq; k <= dir; k++) {
            if (j >= n2 || (i < n1 && comparar(a1[i], a2[j]) <= 0)) {
                vetor[k] = a1[i];
                i++;
            } else {
                vetor[k] = a2[j];
                j++;
            } // end if
        } // end for
    } // end intercalar

    // ordena vetor[esq..dir]: divide ao meio, ordena cada metade e intercala as duas
    private static void mergesort(Veiculo[] vetor, int esq, int dir) {
        if (esq < dir) {
            int meio = (esq + dir) / 2;
            mergesort(vetor, esq, meio);
            mergesort(vetor, meio + 1, dir);
            intercalar(vetor, esq, meio, dir);
        } // end if
    } // end mergesort

    // ordena os n primeiros veiculos pelo consumo na cidade (desempate pela categoria)
    public static void ordenar(Veiculo[] vetor, int n) {
        mergesort(vetor, 0, n - 1);
    } // end ordenar

} // end class Mergesort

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

    // le os ids, ordena os veiculos encontrados pelo consumo na cidade e mostra o resultado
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

        // 2) ordena pelo consumo na cidade
        Mergesort.ordenar(selecionados, n);

        // 3) imprime ja ordenado
        for (int i = 0; i < n; i++) {
            System.out.println(selecionados[i].format());
        } // end for
    } // end main

} // end class Main
