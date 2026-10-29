/**
 * Pilha dinamica
 * 
 * @author Max do Val Machado
 * @version 2 01/2015
 */
public class Pilha {
	private Celula topo;

	// [ajuste: o javadoc dizia "cria uma fila" (erro de copiar e colar da Fila); e uma pilha — com o Claude (IA)]
	/**
	 * Construtor da classe que cria uma pilha sem elementos.
	 */
	public Pilha() {
		topo = null;
	}

	/**
	 * Insere elemento na pilha (politica FILO).
	 * 
	 * @param x int elemento a inserir.
	 */
	public void inserir(int x) {
		Celula tmp = new Celula(x);
		tmp.prox = topo;
		topo = tmp;
		tmp = null;
	}

	/**
	 * Remove elemento da pilha (politica FILO).
	 * 
	 * @return Elemento removido.
	 * @trhows Exception Se a sequencia nao contiver elementos.
	 */
	public int remover() throws Exception {
		if (topo == null) {
			throw new Exception("Erro ao remover!");
		}
		int resp = topo.elemento;
		Celula tmp = topo;
		topo = topo.prox;
		tmp.prox = null;
		tmp = null;
		return resp;
	}

	/**
	 * Mostra os elementos separados por espacos, comecando do topo.
	 */
	public void mostrar() {
		System.out.print("[ ");
		for (Celula i = topo; i != null; i = i.prox) {
			System.out.print(i.elemento + " ");
		}
		System.out.println("] ");
	}

	public int getSoma() {
		return getSoma(topo);
	}

	private int getSoma(Celula i) {
		int resp = 0;
		if (i != null) {
			resp += i.elemento + getSoma(i.prox);
		}
		return resp;
	}

	// [ajuste: javadoc e teste de pilha vazia acrescentados. Com a pilha vazia (topo == null),
	//  "topo.elemento" dava NullPointerException. Agora devolve -1, igual ao
	//  "int resp = -1; if (topo != null) {...}" do maior() do slide (Topico 3,
	//  Exercicio Resolvido (3)) — com o Claude (IA)]
	/**
	 * Retorna o maior elemento da pilha.
	 *
	 * @return maior elemento, ou -1 se a pilha estiver vazia (como o maior() do
	 *         slide T3, Exercicio Resolvido 3). Cuidado: -1 so funciona como
	 *         "pilha vazia" se a pilha guardar apenas valores >= 0.
	 */
	public int getMax() {
		if (topo == null) {
			return -1;
		}
		int max = topo.elemento;
		for (Celula i = topo.prox; i != null; i = i.prox) {
			if (i.elemento > max)
				max = i.elemento;
		}
		return max;
	}

	public void mostraPilha() {
		mostraPilha(topo);
	}

	private void mostraPilha(Celula i) {
		if (i != null) {
			mostraPilha(i.prox);
			System.out.println("" + i.elemento);
		}
	}

}
