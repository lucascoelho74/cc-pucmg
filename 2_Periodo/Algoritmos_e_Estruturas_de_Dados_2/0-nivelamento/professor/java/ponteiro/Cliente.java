/**
 * Cliente — classe usada por TODOS os exemplos Ponteiro04..08 desta pasta.
 * (antes ela estava copiada dentro de cada PonteiroXX.java, e "javac *.java" dava
 *  "duplicate class: Cliente"; agora existe uma so)
 * @author Max do Val Machado
 * @version 3 01/2016
 */
class Cliente{
   private int codigo;
   private String nome;
   public Cliente(){
      this(0, "");
   }
   public Cliente(int codigo){
      this(codigo, "");
   }
   public Cliente(int codigo, String nome){
      this.codigo = codigo;
      this.nome = nome;
   }
   public int getCodigo(){
      return codigo;
   }
   public void setCodigo(int codigo){
      this.codigo = codigo;
   }
   public String getNome(){
      return nome;
   }
   public void setNome(String nome){
      this.nome = nome;
   }
   // cria um objeto NOVO (outro endereco) com o mesmo conteudo
   public Cliente clone(){
      return new Cliente(this.codigo, this.nome);
   }
}
