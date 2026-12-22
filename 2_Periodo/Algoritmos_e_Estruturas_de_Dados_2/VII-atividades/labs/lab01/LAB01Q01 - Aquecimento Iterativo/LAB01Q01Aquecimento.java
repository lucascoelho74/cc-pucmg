import java.util.Scanner;

class LAB01Q01Aquecimento {

   public static boolean isMaiuscula (char c){
      return (c >= 'A' && c <= 'Z');
   }

   public static boolean isFim(String s){
      return (s.length() == 3 && s.charAt(0) == 'F' && s.charAt(1) == 'I' && s.charAt(2) == 'M');
   }

   public static int contarLetrasMaiusculas (String s){
      int resp = 0;
      for(int i = 0; i < s.length(); i++){
         if(isMaiuscula(s.charAt(i)) == true){
            resp++;
         }
      }
      return resp;
   }

   public static void main (String[] args){
      Scanner sc = new Scanner(System.in, "ISO-8859-1"); // charset do pub.in
      String[] entrada = new String[1000];
      int numEntrada = 0;

      //Leitura da entrada padrao
      do {
         entrada[numEntrada] = sc.nextLine();
      } while (isFim(entrada[numEntrada++]) == false);
      sc.close();
      numEntrada--;   //Desconsiderar ultima linha contendo a palavra FIM

      //Para cada linha de entrada, gerando uma de saida contendo o numero de letras maiusculas da entrada
      for(int i = 0; i < numEntrada; i++){
         System.out.println(contarLetrasMaiusculas(entrada[i]));
      }
   }
}
