console.log("ok");
// lê um número, repetindo o prompt enquanto não for válido
function lerNumero(mensagem) {
  let valor = Number(prompt(mensagem));
  while (isNaN(valor)) {
    valor = Number(prompt("Valor inválido! " + mensagem));
  } // fim while
  return valor;
} // fim lerNumero
// isNaN significa: is not-a-number
// Number significa: is a number
const nome = prompt("Qual é o seu nome?");
const renda = lerNumero("Qual é a sua renda mensal?");
let qtd = lerNumero("Quantas despesas você vai informar? (1 a 5)");

// limita a quantidade entre 1 e 5
if (qtd < 1) {
  qtd = 1;
} else if (qtd > 5) {
  qtd = 5;
} // fim if

// Lançamento de despesas
const despesas = []; // array vazio, cresce sozinho
let total = 0;

for (let i = 0; i < qtd; i++) {
  const valor = lerNumero("Despesa " + (i + 1) + ":");
  despesas.push(valor);
  total += valor;
} // fim for

const sobra = renda - total;
let classificacao;

if (total > renda) {
  classificacao = "Atenção: você gastou mais do que ganhou.";
} else {
  if (sobra >= renda * 0.3) {
    classificacao = "Ótimo: boa margem de sobra ";
  } else {
    classificacao = "Ok: dá para melhorar a sobra.";
  } // fim if
} // fim if

// Saída final
const resultado =
  "===== ORÇAMENTO PESSOAL =====\n" +
  "Nome: " +
  nome +
  "\n" +
  "Renda: R$ " +
  renda.toFixed(2) +
  "\n" +
  "Total de despesas: R$ " +
  total.toFixed(2) +
  "\n" +
  "Sobra: R$ " +
  sobra.toFixed(2) +
  "\n" +
  "Classificação: " +
  classificacao;

alert(resultado);
console.log(resultado);
