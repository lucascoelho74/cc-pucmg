import java.util.Scanner;
import java.io.File;

// javac -d Q04 Q04/Main.java
// java -cp Q04 Main < Q04/pub.in > meu.out
// diff meu.out Q04/pub.out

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

class Insercao {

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

    // ordena os n primeiros veiculos do vetor pela marca usando insercao (estavel: empates
    // mantem a ordem de entrada)
    public static void ordenar(Veiculo[] vetor, int n) {
        for (int i = 1; i < n; i++) {
            Veiculo tmp = vetor[i]; // elemento a ser inserido
            int j = i - 1; // ultimo da parte ja ordenada

            // enquanto o da esquerda tiver marca MAIOR que a de tmp, desloca ele uma casa
            while (j >= 0 && compararIgnorandoCaixa(vetor[j].getMarca(), tmp.getMarca()) > 0) {
                vetor[j + 1] = vetor[j];
                j--;
            } // end while

            vetor[j + 1] = tmp; // encaixa tmp na posicao certa
        } // end for
    } // end ordenar

} // end class Insercao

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

    // devolve um vetor com o dobro da capacidade contendo os n primeiros veiculos do vetor
    private static Veiculo[] aumentar(Veiculo[] vetor, int n) {
        Veiculo[] maior = new Veiculo[vetor.length * 2 + 1];
        for (int i = 0; i < n; i++) {
            maior[i] = vetor[i];
        } // end for
        return maior;
    } // end aumentar

    // le os ids, ordena os veiculos encontrados pela marca e mostra o resultado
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
            if (v != null) {
                if (n == selecionados.length) {
                    selecionados = aumentar(selecionados, n); // entrada com ids repetidos
                } // end if
                selecionados[n] = v;
                n++;
            } // end if
            linha = sc.nextLine();
        } // end while
        sc.close();

        // 2) ordena pela marca
        Insercao.ordenar(selecionados, n);

        // 3) imprime ja ordenado
        for (int i = 0; i < n; i++) {
            System.out.println(selecionados[i].format());
        } // end for
    } // end main

} // end class Main
