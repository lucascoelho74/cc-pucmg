import java.util.Scanner;
import java.io.File;

// javac -d Q12 Q12/Main.java
// java -cp Q12 Main < Q12/pub.in > meu.out
// diff meu.out Q12/pub.out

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

class Celula {
    public Veiculo elemento; // veiculo guardado na celula
    public Celula prox; // celula logo abaixo na pilha

    // cria uma celula vazia
    public Celula() {
        this(null);
    } // end Celula

    // cria uma celula guardando o veiculo informado
    public Celula(Veiculo elemento) {
        this.elemento = elemento;
        this.prox = null;
    } // end Celula

} // end class Celula

class Pilha {
    private Celula topo; // ultima celula empilhada

    // cria uma pilha vazia
    public Pilha() {
        topo = null;
    } // end Pilha

    // empilha o veiculo: a nova celula passa a ser o topo
    public void inserir(Veiculo veiculo) {
        Celula tmp = new Celula(veiculo);
        tmp.prox = topo;
        topo = tmp;
        tmp = null;
    } // end inserir

    // desempilha e devolve o veiculo do topo
    public Veiculo remover() throws Exception {
        if (topo == null) {
            throw new Exception("Erro ao remover!");
        } // end if

        Veiculo resp = topo.elemento;
        Celula tmp = topo;
        topo = topo.prox;
        tmp.prox = null;
        tmp = null;
        return resp;
    } // end remover

    // mostra os veiculos da pilha a partir do topo, um por linha
    public void mostrar() {
        for (Celula i = topo; i != null; i = i.prox) {
            System.out.println(i.elemento.format());
        } // end for
    } // end mostrar

} // end class Pilha

class Main {

    // indica se chegou no fim da primeira parte da entrada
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

    // mostra a marca e o modelo do veiculo removido
    private static void mostrarRemovido(Veiculo veiculo) {
        System.out.println("(R)" + veiculo.getMarca() + " " + veiculo.getModelo());
    } // end mostrarRemovido

    // executa um comando da segunda parte (I empilha, R desempilha); comandos invalidos sao ignorados
    private static void executarComando(Pilha pilha, Veiculo[] veiculos, String linha) {
        String[] partes = linha.split(" ");
        String comando = partes[0];
        try {
            if (comando.equals("I")) {
                Veiculo v = pesquisar(veiculos, Integer.parseInt(partes[1]));
                if (v != null) {
                    pilha.inserir(v);
                } // end if
            } else if (comando.equals("R")) {
                mostrarRemovido(pilha.remover());
            } // end if
        } catch (Exception e) {
            // pilha vazia: o comando e ignorado
        } // end try
    } // end executarComando

    // le os ids e os comandos, aplica na pilha e mostra a pilha no final
    public static void main(String[] args) throws Exception {
        Veiculo[] veiculos = LeitorCsv.ler("/tmp/veiculos.csv"); // versao do Verde
        // Veiculo[] veiculos = LeitorCsv.ler("veiculos.csv"); -> versao local
        Scanner sc = new Scanner(System.in);
        Pilha pilha = new Pilha();

        // 1) primeira parte: empilha cada veiculo pesquisado
        String linha = sc.nextLine();
        while (!ehFim(linha)) {
            Veiculo v = pesquisar(veiculos, Integer.parseInt(linha));
            if (v != null) {
                pilha.inserir(v);
            } // end if
            linha = sc.nextLine();
        } // end while

        // 2) segunda parte: quantidade de comandos e, em seguida, um comando por linha
        int quantidade = Integer.parseInt(sc.nextLine());
        for (int i = 0; i < quantidade && sc.hasNextLine(); i++) {
            executarComando(pilha, veiculos, sc.nextLine());
        } // end for
        sc.close();

        // 3) mostra a pilha a partir do topo
        pilha.mostrar();
    } // end main

} // end class Main
