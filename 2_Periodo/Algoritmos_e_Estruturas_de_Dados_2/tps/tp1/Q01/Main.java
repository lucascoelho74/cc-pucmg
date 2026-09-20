import java.util.Scanner;
import java.io.File;

// javac Q01/Main.java
// java -cp Q01 Main < Q01/pub.in > meu.out
// diff meu.out Q01/pub.out

class Data {
    private int ano;
    private int mes;
    private int dia;

    public Data() {
    } // end Data

    public Data(int dia, int mes, int ano) {
        this.dia = dia;
        this.mes = mes;
        this.ano = ano;
    } // end Data

    public int getDia() {
        return dia;
    } // end getDia

    public int getMes() {
        return mes;
    } // end getMes

    public int getAno() {
        return ano;
    } // end getAno

    // recebe AAAA-MM-DD
    public static Data parseData(String s) {
        String[] partes = s.split("-");
        int ano = Integer.parseInt(partes[0]);
        int mes = Integer.parseInt(partes[1]);
        int dia = Integer.parseInt(partes[2]);
        return new Data(dia, mes, ano);
    } // end parseData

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

    public Veiculo() {
    } // end Veiculo

    public Veiculo(int id, String marca, String modelo, int ano, String categoria,
            String[] combustivel, int cilindros, double cilindrada,
            String transmissao, String tracao, double consumoCidade,
            double consumoEstrada, double co2, boolean turbo, Data dataRegistro) {
        this.id = id;
        this.marca = marca;
        this.modelo = modelo;
        this.ano = ano;
        this.categoria = categoria;
        this.combustivel = combustivel;
        this.cilindros = cilindros;
        this.cilindrada = cilindrada;
        this.transmissao = transmissao;
        this.tracao = tracao;
        this.consumoCidade = consumoCidade;
        this.consumoEstrada = consumoEstrada;
        this.co2 = co2;
        this.turbo = turbo;
        this.dataRegistro = dataRegistro;
    } // end Veiculo

    public int getId() {
        return id;
    } // end getId

    public String getMarca() {
        return marca;
    } // end getMarca

    public String getModelo() {
        return modelo;
    } // end getModelo

    public int getAno() {
        return ano;
    } // end getAno

    public String getCategoria() {
        return categoria;
    } // end getCategoria

    public String[] getCombustivel() {
        return combustivel;
    } // end getCombustivel

    public int getCilindros() {
        return cilindros;
    } // end getCilindros

    public double getCilindrada() {
        return cilindrada;
    } // end getCilindrada

    public String getTransmissao() {
        return transmissao;
    } // end getTransmissao

    public String getTracao() {
        return tracao;
    } // end getTracao

    public double getConsumoCidade() {
        return consumoCidade;
    } // end getConsumoCidade

    public double getConsumoEstrada() {
        return consumoEstrada;
    } // end getConsumoEstrada

    public double getCo2() {
        return co2;
    } // end getCo2

    public boolean getTurbo() {
        return turbo;
    } // end getTurbo

    public Data getDataRegistro() {
        return dataRegistro;
    } // end getDataRegistro

    public static Veiculo parseVeiculo(String s) {
        String[] campos = s.split(",");
        return new Veiculo(
                Integer.parseInt(campos[0]), campos[1], campos[2],
                Integer.parseInt(campos[3]), campos[4], campos[5].split(";"),
                Integer.parseInt(campos[6]),
                Double.parseDouble(campos[7]), campos[8], campos[9],
                Double.parseDouble(campos[10]),
                Double.parseDouble(campos[11]),
                Double.parseDouble(campos[12]),
                Boolean.parseBoolean(campos[13]),
                Data.parseData(campos[14]));
    } // end parseVeiculo

    private String formatCombustivel() {
        String resp = "[";
        for (int i = 0; i < combustivel.length; i++) {
            if (i > 0) {
                resp = resp + ",";
            } // end if
            resp = resp + combustivel[i];
        } // end for
        return resp + "]";
    } // end formatCombustivel

    public String format() {
        String resp = "[" + id;
        resp = resp + " ## " + marca;
        resp = resp + " ## " + modelo;
        resp = resp + " ## " + ano;
        resp = resp + " ## " + categoria;
        resp = resp + " ## " + formatCombustivel();
        resp = resp + " ## " + cilindros;
        resp = resp + " ## " + cilindrada;
        resp = resp + " ## " + transmissao;
        resp = resp + " ## " + tracao;
        resp = resp + " ## " + String.format("%.2f", consumoCidade);
        resp = resp + " ## " + String.format("%.2f", consumoEstrada);
        resp = resp + " ## " + co2;
        resp = resp + " ## " + turbo;
        resp = resp + " ## " + dataRegistro.format();
        resp = resp + "]";
        return resp;
    } // end format
} // end class Veiculo

class LeitorCsv {
    public static Veiculo[] ler(String caminhoArquivo) throws Exception {
        Scanner sc = new Scanner(new File(caminhoArquivo));
        sc.nextLine();

        Veiculo[] buffer = new Veiculo[1000];
        int cont = 0;
        while (sc.hasNextLine()) {
            String linha = sc.nextLine();
            if (linha.length() > 0) {
                buffer[cont] = Veiculo.parseVeiculo(linha);
                cont++;
            } // end if
        } // end while
        sc.close();

        Veiculo[] veiculos = new Veiculo[cont];
        for (int i = 0; i < cont; i++) {
            veiculos[i] = buffer[i];
        } // end for
        return veiculos;
    } // end ler
} // end class LeitorCsv

public class Main {

    private static boolean ehFim(String texto) {
        return (texto.length() == 2 && texto.charAt(0) == '-' && texto.charAt(1) == '1');
    } // end ehFim

    private static int pesquisar(Veiculo[] veiculos, int id) {
        for (int i = 0; i < veiculos.length; i++) {
            if (veiculos[i].getId() == id) {
                return i;
            } // end if
        } // end for
        return -1;
    } // end pesquisar

    public static void main(String[] args) throws Exception {
        Veiculo[] veiculos = LeitorCsv.ler("veiculos.csv");
        // Veiculo[] veiculos = LeitorCsv.ler("/tmp/veiculos.csv"); // <- versao do
        // Verde

        Scanner sc = new Scanner(System.in);
        String linha = "";

        linha = sc.nextLine();
        while (!ehFim(linha)) {
            int pos = pesquisar(veiculos, Integer.parseInt(linha));
            if (pos != -1) {
                System.out.println(veiculos[pos].format());
            } // end if
            linha = sc.nextLine();
        } // end while
        sc.close();
    } // end main
} // end class