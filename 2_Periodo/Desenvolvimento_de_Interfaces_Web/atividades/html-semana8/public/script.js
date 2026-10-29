// ===== B.1 definição dos dados (JSON) =====
const catalogo = [
  {
    id: 1,
    titulo: "Interestelar",
    tipo: "filme",
    ano: 2014,
    generos: ["ficção científica", "drama"],
    nota: 9.2,
    assistido: true,
  },
  {
    id: 2,
    titulo: "Breaking Bad",
    tipo: "serie",
    ano: 2008,
    generos: ["drama", "crime"],
    nota: 9.5,
    assistido: true,
  },
  {
    id: 3,
    titulo: "Matrix",
    tipo: "filme",
    ano: 1999,
    generos: ["ação", "ficção científica"],
    nota: 8.7,
    assistido: false,
  },
  {
    id: 4,
    titulo: "Dark",
    tipo: "serie",
    ano: 2017,
    generos: ["suspense"],
    nota: 8.8,
    assistido: false,
  },
  {
    id: 5,
    titulo: "Cidade de Deus",
    tipo: "filme",
    ano: 2002,
    generos: ["drama", "crime"],
    nota: 8.6,
    assistido: true,
  },
  {
    id: 6,
    titulo: "The Office",
    tipo: "serie",
    ano: 2005,
    generos: ["comédia"],
    nota: 8.9,
    assistido: false,
  },
  {
    id: 7,
    titulo: "O Senhor dos Anéis",
    tipo: "filme",
    ano: 2001,
    generos: ["fantasia", "aventura", "ação"],
    nota: 9.0,
    assistido: true,
  },
];

// ===== B.2 acesso e leitura dos dados =====
console.log(catalogo);

console.log("Título do primeiro item:", catalogo[0].titulo);
console.log("Ano do último item:", catalogo[catalogo.length - 1]["ano"]);

const terceiroItem = catalogo[2];
if (terceiroItem.generos.length >= 2) {
  console.log(
    `Segundo gênero do terceiro item (${terceiroItem.titulo}):`,
    terceiroItem.generos[1],
  );
} else {
  console.log(
    `"${terceiroItem.titulo}" tem apenas um gênero, então não há segundo gênero para mostrar.`,
  );
} // fim if segundo gênero

// ===== B.3 iterações com iterators =====

// A) listagem com forEach
console.log("--- Listagem de títulos ---");
catalogo.forEach((item) => {
  console.log(`- [${item.tipo}] ${item.titulo} (${item.ano})`);
}); // fim forEach listagem

// B) transformação com map
const titulosEmCaixaAlta = catalogo.map((item) => item.titulo.toUpperCase());
console.log("Títulos em caixa alta:", titulosEmCaixaAlta);

// C) seleção com filter
const naoAssistidos = catalogo.filter((item) => item.assistido === false);
console.log(`Itens não assistidos: ${naoAssistidos.length}`);

// D) busca com find
const itemNotaAlta = catalogo.find((item) => item.nota >= 9);
if (itemNotaAlta) {
  console.log(
    `Primeiro item com nota >= 9: ${itemNotaAlta.titulo} (nota ${itemNotaAlta.nota})`,
  );
} else {
  console.log("Nenhum item com nota >= 9 no catálogo.");
} // fim if find

// E) agregação com reduce
const somaNotas = catalogo.reduce((soma, item) => soma + item.nota, 0);
const mediaGeral = somaNotas / catalogo.length;

const assistidos = catalogo.filter((item) => item.assistido);
const somaAssistidos = assistidos.reduce((soma, item) => soma + item.nota, 0);
// evita divisão por zero caso nenhum item esteja assistido
const mediaAssistidos =
  assistidos.length > 0 ? somaAssistidos / assistidos.length : 0;

console.log("--- Médias ---");
console.log(`Média geral das notas: ${mediaGeral.toFixed(2)}`);
console.log(`Média das notas dos assistidos: ${mediaAssistidos.toFixed(2)}`);

// F) checagens com some e every
const existeAntesDe2000 = catalogo.some((item) => item.ano < 2000);
const todosTemGenero = catalogo.every((item) => item.generos.length >= 1);

console.log("--- Checagens ---");
console.log(
  `Existe algum item com ano < 2000? ${existeAntesDe2000 ? "Sim" : "Não"}`,
);
console.log(
  `Todos os itens têm pelo menos 1 gênero? ${todosTemGenero ? "Sim" : "Não"}`,
);

// ===== B.4 saída na tela (DOM) =====
const qtdFilmes = catalogo.filter((item) => item.tipo === "filme").length;
const qtdSeries = catalogo.filter((item) => item.tipo === "serie").length;

// copia com spread antes do sort, porque sort altera o array original
const ranking = [...catalogo].sort((a, b) => b.nota - a.nota).slice(0, 3);

const itensRanking = ranking
  .map(
    (item, posicao) =>
      `<li>${posicao + 1}º ${item.titulo} — nota ${item.nota.toFixed(1)}</li>`,
  )
  .join("");

const saida = document.getElementById("output");
saida.innerHTML = `
  <h2>Resumo do catálogo</h2>
  <p>Total de itens: <strong>${catalogo.length}</strong></p>
  <p>Filmes: <strong>${qtdFilmes}</strong> | Séries: <strong>${qtdSeries}</strong></p>
  <p>Não assistidos: <strong>${naoAssistidos.length}</strong></p>
  <p>Média geral de notas: <strong>${mediaGeral.toFixed(2)}</strong></p>
  <h3>Top 3 notas</h3>
  <ol style="list-style: none; padding-left: 0;">${itensRanking}</ol>
`;
