// a chave vem do config.js, carregado antes deste arquivo no index.html
const URL_BASE = "https://api.themoviedb.org/3";
const URL_IMAGEM = "https://image.tmdb.org/t/p/w342";
const URL_FUNDO = "https://image.tmdb.org/t/p/w1280";

const campoBusca = document.getElementById("search");
const botaoBusca = document.getElementById("btnSearch");
const filtro = document.getElementById("filtro");
const lista = document.getElementById("movie-list");
const mensagem = document.getElementById("message");
const destaque = document.getElementById("destaque");

// busca os filmes na API: por texto, se tiver, ou pela lista do filtro
async function carregarFilmes() {
  if (typeof CHAVE_API === "undefined" || !CHAVE_API) {
    mensagem.textContent = "Chave da API não encontrada. Confira o config.js.";
    return;
  } // fim do if

  const termo = campoBusca.value.trim();
  let url;

  if (termo) {
    url = `${URL_BASE}/search/movie?api_key=${CHAVE_API}&language=pt-BR&query=${encodeURIComponent(termo)}`;
  } else {
    url = `${URL_BASE}/movie/${filtro.value}?api_key=${CHAVE_API}&language=pt-BR`;
  } // fim do if/else

  lista.innerHTML = "";
  mensagem.textContent = "Carregando...";

  try {
    const resposta = await fetch(url);
    if (!resposta.ok) {
      throw new Error(`a API respondeu com erro ${resposta.status}`);
    } // fim do if

    const dados = await resposta.json();
    mostrarFilmes(dados.results);
  } catch (erro) {
    mensagem.textContent =
      "Não foi possível carregar os filmes: " + erro.message;
  } // fim do try/catch
} // fim da função carregarFilmes

// monta um card para cada filme dentro do #movie-list
function mostrarFilmes(filmes) {
  if (filmes.length === 0) {
    mensagem.textContent = "Nenhum filme encontrado.";
    return;
  } // fim do if

  // usa o backdrop do primeiro filme como fundo do topo
  if (filmes[0].backdrop_path) {
    destaque.style.backgroundImage = `url(${URL_FUNDO + filmes[0].backdrop_path})`;
  } // fim do if

  mensagem.textContent = `${filmes.length} filmes`;
  lista.innerHTML = filmes
    .map(
      (filme) => `
    <div class="col">
      <article class="filme">
        <div class="poster">
          ${
            filme.poster_path
              ? `<img src="${URL_IMAGEM + filme.poster_path}" alt="${filme.title}" loading="lazy">`
              : '<div class="sem-poster">Sem pôster</div>'
          }
          <span class="nota">★ ${filme.vote_average.toFixed(1)}</span>
          <p class="sinopse">${filme.overview || "Sinopse indisponível em português."}</p>
        </div>
        <h2>${filme.title}</h2>
        <p class="ano">${(filme.release_date || "-").slice(0, 4)}</p>
      </article>
    </div>
  `,
    )
    .join("");
} // fim da função mostrarFilmes

// eventos
botaoBusca.addEventListener("click", carregarFilmes);

campoBusca.addEventListener("keydown", (evento) => {
  if (evento.key === "Enter") carregarFilmes();
}); // fim do listener de Enter

filtro.addEventListener("change", () => {
  campoBusca.value = "";
  carregarFilmes();
}); // fim do listener do filtro

carregarFilmes();
