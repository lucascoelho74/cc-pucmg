import java.util.Scanner;
import java.io.File;

// javac -d Q13 Q13/Main.java
// java -cp Q13 Main < Q13/pub.in > meu.out
// diff meu.out Q13/pub.out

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

    // insere o veiculo na primeira posicao da lista
    public void inserirInicio(Veiculo veiculo) {
        CelulaDupla tmp = new CelulaDupla(veiculo);
        tmp.ant = primeiro;
        tmp.prox = primeiro.prox;
        primeiro.prox = tmp;
        if (primeiro == ultimo) {
            ultimo = tmp; // lista estava vazia: a nova celula tambem e a ultima
        } else {
            tmp.prox.ant = tmp;
        } // end if
        tmp = null;
    } // end inserirInicio

    // insere o veiculo na ultima posicao da lista
    public void inserirFim(Veiculo veiculo) {
        ultimo.prox = new CelulaDupla(veiculo);
        ultimo.prox.ant = ultimo;
        ultimo = ultimo.prox;
    } // end inserirFim

    // insere o veiculo na posicao informada (0 = inicio)
    public void inserir(Veiculo veiculo, int posicao) throws Exception {
        int tamanho = tamanho();
        if (posicao < 0 || posicao > tamanho) {
            throw new Exception("Erro ao inserir: posicao " + posicao + " invalida!");
        } else if (posicao == 0) {
            inserirInicio(veiculo);
        } else if (posicao == tamanho) {
            inserirFim(veiculo);
        } else {
            // caminha ate a celula anterior a posicao de insercao
            CelulaDupla i = primeiro;
            for (int j = 0; j < posicao; j++) {
                i = i.prox;
            } // end for

            CelulaDupla tmp = new CelulaDupla(veiculo);
            tmp.ant = i;
            tmp.prox = i.prox;
            tmp.ant.prox = tmp;
            tmp.prox.ant = tmp;
            tmp = null;
            i = null;
        } // end if
    } // end inserir

    // remove e devolve o primeiro veiculo da lista
    public Veiculo removerInicio() throws Exception {
        if (primeiro == ultimo) {
            throw new Exception("Erro ao remover (vazia)!");
        } // end if

        // a primeira celula com veiculo vira a nova cabeca e a cabeca antiga e descartada
        CelulaDupla tmp = primeiro;
        primeiro = primeiro.prox;
        Veiculo resp = primeiro.elemento;
        tmp.prox = null;
        primeiro.ant = null;
        tmp = null;
        return resp;
    } // end removerInicio

    // remove e devolve o ultimo veiculo da lista
    public Veiculo removerFim() throws Exception {
        if (primeiro == ultimo) {
            throw new Exception("Erro ao remover (vazia)!");
        } // end if

        Veiculo resp = ultimo.elemento;
        ultimo = ultimo.ant;
        ultimo.prox.ant = null;
        ultimo.prox = null;
        return resp;
    } // end removerFim

    // remove e devolve o veiculo da posicao informada (0 = inicio)
    public Veiculo remover(int posicao) throws Exception {
        Veiculo resp;
        int tamanho = tamanho();

        if (primeiro == ultimo) {
            throw new Exception("Erro ao remover (vazia)!");
        } else if (posicao < 0 || posicao >= tamanho) {
            throw new Exception("Erro ao remover: posicao " + posicao + " invalida!");
        } else if (posicao == 0) {
            resp = removerInicio();
        } else if (posicao == tamanho - 1) {
            resp = removerFim();
        } else {
            // caminha ate a celula que sera removida
            CelulaDupla i = primeiro.prox;
            for (int j = 0; j < posicao; j++) {
                i = i.prox;
            } // end for

            i.ant.prox = i.prox;
            i.prox.ant = i.ant;
            resp = i.elemento;
            i.prox = null;
            i.ant = null;
            i = null;
        } // end if

        return resp;
    } // end remover

    // mostra os veiculos da lista do primeiro ao ultimo, um por linha
    public void mostrar() {
        for (CelulaDupla i = primeiro.prox; i != null; i = i.prox) {
            System.out.println(i.elemento.format());
        } // end for
    } // end mostrar

    // indica se existe na lista algum veiculo com o id informado
    public boolean pesquisar(int id) {
        boolean resp = false;
        for (CelulaDupla i = primeiro.prox; i != null && !resp; i = i.prox) {
            resp = (i.elemento.getId() == id);
        } // end for
        return resp;
    } // end pesquisar

    // devolve quantos veiculos existem na lista
    public int tamanho() {
        int tamanho = 0;
        for (CelulaDupla i = primeiro; i != ultimo; i = i.prox) {
            tamanho++;
        } // end for
        return tamanho;
    } // end tamanho

} // end class ListaDupla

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

    // executa um comando da segunda parte (II, I*, IF, RI, R*, RF); comandos invalidos sao ignorados
    private static void executarComando(ListaDupla lista, Veiculo[] veiculos, String linha) {
        String[] partes = linha.split(" ");
        String comando = partes[0];
        try {
            if (comando.equals("II")) {
                Veiculo v = pesquisar(veiculos, Integer.parseInt(partes[1]));
                if (v != null) {
                    lista.inserirInicio(v);
                } // end if
            } else if (comando.equals("I*")) {
                Veiculo v = pesquisar(veiculos, Integer.parseInt(partes[2]));
                if (v != null) {
                    lista.inserir(v, Integer.parseInt(partes[1]));
                } // end if
            } else if (comando.equals("IF")) {
                Veiculo v = pesquisar(veiculos, Integer.parseInt(partes[1]));
                if (v != null) {
                    lista.inserirFim(v);
                } // end if
            } else if (comando.equals("RI")) {
                mostrarRemovido(lista.removerInicio());
            } else if (comando.equals("R*")) {
                mostrarRemovido(lista.remover(Integer.parseInt(partes[1])));
            } else if (comando.equals("RF")) {
                mostrarRemovido(lista.removerFim());
            } // end if
        } catch (Exception e) {
            // lista vazia ou posicao invalida: o comando e ignorado
        } // end try
    } // end executarComando

    // le os ids e os comandos, aplica na lista dupla e mostra a lista no final
    public static void main(String[] args) throws Exception {
        Veiculo[] veiculos = LeitorCsv.ler("/tmp/veiculos.csv"); // versao do Verde
        // Veiculo[] veiculos = LeitorCsv.ler("veiculos.csv"); -> versao local
        Scanner sc = new Scanner(System.in);
        ListaDupla lista = new ListaDupla();

        // 1) primeira parte: insere no fim da lista cada veiculo pesquisado
        String linha = sc.nextLine();
        while (!ehFim(linha)) {
            Veiculo v = pesquisar(veiculos, Integer.parseInt(linha));
            if (v != null) {
                lista.inserirFim(v);
            } // end if
            linha = sc.nextLine();
        } // end while

        // 2) segunda parte: quantidade de comandos e, em seguida, um comando por linha
        int quantidade = Integer.parseInt(sc.nextLine());
        for (int i = 0; i < quantidade && sc.hasNextLine(); i++) {
            executarComando(lista, veiculos, sc.nextLine());
        } // end for
        sc.close();

        // 3) mostra a lista do primeiro ao ultimo
        lista.mostrar();
    } // end main

} // end class Main
