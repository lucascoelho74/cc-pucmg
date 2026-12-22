import java.util.Scanner;

class LAB01Q02Aquecimento {

   public static boolean isMaiuscula (char c){
      return (c >= 'A' && c <= 'Z');
   }

   public static boolean isFim(String s){
      return (s.length() == 3 && s.charAt(0) == 'F' && s.charAt(1) == 'I' && s.charAt(2) == 'M');
   }

   public static int contarLetrasMaiusculas (String s, int pos){
      int resp = 0; 
      if(pos < s.length()){
         if(isMaiuscula(s.charAt(pos)) == true){
            resp = 1 + contarLetrasMaiusculas (s, pos + 1);
         } else {
            resp = contarLetrasMaiusculas (s, pos + 1);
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
         System.out.println(contarLetrasMaiusculas(entrada[i],0));
      }
   }
}
