/**
 * Ponteiro
 * @author Max do Val Machado
 * @version 3 01/2016
 */
// (a classe Cliente esta em Cliente.java)
class Ponteiro07ObjetoClone {

   public static void main (String[] args){

      //Declarando tres ponteiros 
      Cliente c1 = null, c2 = null, c3 = null;
      System.out.println("ADDRs: c1(" + c1 + ")\tc2(" + c2 + ")\tc3(" + c3 + ")");

      //Alocando areas de memoria (ou inicializando objetos) e apontando os ponteiros para tais areas
      c1 = new Cliente(1, "aa");
      c2 = c1.clone();   // igual ao slide (Ex. Resolvido 8): c2 aponta para um objeto NOVO
      c3 = new Cliente(2, "bb");
      System.out.println("ADDRs: c1(" + c1 + ")\tc2(" + c2 + ")\tc3(" + c3 + ")");

      //Setando o codigo apontado por c1 e c2
      c2.setCodigo(3);
      System.out.println("ATRIBUTOs:");
      System.out.println("c1(" + c1.getCodigo() + " / " + c1.getNome()+")");
      System.out.println("c2(" + c2.getCodigo() + " / " + c2.getNome()+")");
      System.out.println("c3(" + c3.getCodigo() + " / " + c3.getNome()+")");

   }
}
