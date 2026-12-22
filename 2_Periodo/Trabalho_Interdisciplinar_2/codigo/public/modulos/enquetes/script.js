// ===== Guilherme Lino de Castro Souza =====
// ===== Hub de Estudos - Enquetes de aulão =====
// Os dados ficam no JSON Server (db.json) e são acessados pela API REST:
//   GET    /enquetes        -> lista        PATCH  /enquetes/:id -> altera campos (votos, ativa)
//   GET    /enquetes/:id    -> uma enquete  DELETE /enquetes/:id -> exclui
//   POST   /enquetes        -> cria

const API = "/enquetes"; // endereço relativo: mesma origem (e porta) do JSON Server que serve a página
const JSON_HEADERS = { "Content-Type": "application/json" };

let enquetes = [];
let enqueteVotando = null;

// Resultado consolidado (Sprint 2)
const INTERVALO_ATUALIZACAO = 5000; // ms: a tela consolidada se atualiza sozinha (timer)
let consolidado = [];               // [{ materia, votos }]
let timerConsolidado = null;

// ========== Utilidades =========
const $ = (id) => document.getElementById(id);

function totalVotos(enquete) {
  return (enquete.opcoes || []).reduce((soma, o) => soma + (Number(o.votos) || 0), 0);
}

// quem votou fica no servidor (enquete.votantes): vale em qualquer navegador e um voto por pessoa
function jaVotou(enquete) {
  const eu = Sessao.usuario();
  return Boolean(eu) && (enquete.votantes || []).some((id) => String(id) === String(eu.id));
}

// excluir enquete é da equipe (o servidor confere o mesmo)
const podeExcluir = () => Sessao.tem("monitor", "professor");

function mostrarTela(id) {
  avisar("");
  if (id !== "tela-consolidado") pararAtualizacao(); // o timer só roda enquanto a tela consolidada está aberta
  ["tela-lista", "tela-criar", "tela-votar", "tela-resultado", "tela-consolidado"].forEach((t) => {
    $(t).hidden = t !== id;
  });
}

function el(tag, texto, classe) {
  const e = document.createElement(tag);
  if (texto !== undefined) e.textContent = texto; // textContent evita injeção de HTML
  if (classe) e.className = classe;
  return e;
}

// erro = true pinta o aviso de vermelho; sem ele, é só informação (ex.: "Você já votou nessa enquete.")
function avisar(mensagem, erro) {
  $("aviso").textContent = mensagem || "";
  $("aviso").className = "alert mt-3 mb-0 " + (erro ? "alert-danger" : "alert-info");
}

// confirmação de exclusão no modal do Bootstrap (#modal-excluir): resolve true se a pessoa confirmar
function confirmarExclusao(texto) {
  return new Promise((resolve) => {
    const janela = $("modal-excluir");
    const modal = bootstrap.Modal.getOrCreateInstance(janela);
    let confirmou = false;
    $("excluir-texto").textContent = texto;
    const aoConfirmar = () => {
      confirmou = true;
      modal.hide();
    };
    $("btn-confirmar-exclusao").addEventListener("click", aoConfirmar, { once: true });
    janela.addEventListener("hidden.bs.modal", () => {
      $("btn-confirmar-exclusao").removeEventListener("click", aoConfirmar);
      resolve(confirmou);
    }, { once: true });
    modal.show();
  });
}

// números do topo da lista (cartões de resumo)
function mostrarResumo() {
  const ativas = enquetes.filter((e) => e.ativa);
  $("ind-enquetes").textContent = enquetes.length;
  $("ind-ativas").textContent = ativas.length;
  $("ind-votos").textContent = enquetes.reduce((soma, e) => soma + totalVotos(e), 0);
  $("ind-pendentes").textContent = ativas.filter((e) => !jaVotou(e)).length;
  $("lista-contagem").textContent = enquetes.length === 0 ? "" :
    plural(ativas.length, "enquete ativa", "enquetes ativas") + " e " +
    plural(enquetes.length - ativas.length, "encerrada", "encerradas");
}

function plural(n, singular, varios) {
  return n + " " + (n === 1 ? singular : varios);
}

// =========== Comunicação com o JSON Server ============
async function requisicao(url, opcoes) {
  const resp = await fetch(url, opcoes);
  if (!resp.ok) {
    const erro = new Error("HTTP " + resp.status);
    // o servidor explica a recusa (ex.: "Você já votou nessa enquete.")
    try { erro.motivo = (await resp.json()).erro; } catch { /* resposta sem JSON */ }
    throw erro;
  }
  return resp.json();
}

// Trata falhas: 404 = a enquete foi excluída por outra pessoa; demais = servidor fora do ar
async function falhou(erro, naLista) {
  console.error(erro);
  if (erro.message === "HTTP 404" && naLista) {
    // 404 ao carregar a LISTA: a coleção não existe no db.json (não chamar voltarLista de novo, senão vira laço)
    avisar("O servidor não tem a lista de enquetes. Avise a equipe do Hub de Estudos.", true);
  } else if (erro.message === "HTTP 404") {
    await voltarLista("Essa enquete não existe mais. A lista foi atualizada.");
  } else if (erro.motivo) {
    await voltarLista();
    avisar(erro.motivo, true);
  } else if (/^HTTP \d+$/.test(erro.message)) {
    // o servidor respondeu, mas recusou a operação (ex.: erro 500)
    avisar("O servidor recusou a operação (" + erro.message + ") e nada foi alterado. Tente de novo.", true);
  } else {
    avisar("Não foi possível falar com o servidor. Confira se ele está rodando (npm start) e recarregue a página.", true);
  }
}

// ============ Tela: listagem ============
// Sempre busca os dados no servidor, para mostrar também os votos dos outros navegadores
async function voltarLista(mensagem) {
  let erro = null;
  try {
    enquetes = await requisicao(API);
  } catch (e) {
    erro = e;
  }

  if (erro) {
    $("lista").innerHTML = "";
    mostrarTela("tela-lista");
    await falhou(erro, true);
    return;
  }

  renderLista();
  mostrarTela("tela-lista");
  if (mensagem) avisar(mensagem);
}

function renderLista() {
  const lista = $("lista");
  lista.innerHTML = "";
  mostrarResumo();

  if (enquetes.length === 0) {
    // estado vazio: diz o que falta e oferece o botão de criar
    const vazio = el("div", undefined, "vazio col-12 w-100");
    const texto = el("div");
    texto.appendChild(el("p", "Nenhuma enquete ainda", "vazio__titulo"));
    texto.appendChild(el("p", "Crie a primeira para a turma escolher o tema do aulão.", "vazio__texto"));
    const acoes = el("div", undefined, "vazio__acoes");
    const btnCriar = el("button", "Nova enquete", "btn btn-primary btn-sm");
    btnCriar.type = "button";
    btnCriar.addEventListener("click", abrirCriar);
    acoes.appendChild(btnCriar);
    texto.appendChild(acoes);
    vazio.appendChild(texto);
    lista.appendChild(vazio);
    return;
  }

  enquetes.forEach((enq) => {
    // cada enquete é um card: matéria e situação em cima, título, votos e as ações embaixo
    const coluna = el("div", undefined, "col");
    const artigo = el("article", undefined, "card h-100");
    const card = el("div", undefined, "card-body d-flex flex-column");
    artigo.appendChild(card);
    coluna.appendChild(artigo);

    const topo = el("div", undefined, "d-flex flex-wrap align-items-center justify-content-between gap-2 mb-2");
    topo.appendChild(el("span", enq.materia, "etiqueta-mat"));
    topo.appendChild(el("span", enq.ativa ? "Ativa" : "Encerrada",
      enq.ativa ? "badge text-bg-success" : "badge text-bg-secondary"));
    card.appendChild(topo);

    card.appendChild(el("h3", enq.titulo, "h5 mb-1"));
    const votos = totalVotos(enq);
    card.appendChild(el("p", plural(votos, "voto", "votos") + ((enq.opcoes || []).length ? " em " + plural(enq.opcoes.length, "opção", "opções") : ""),
      "small text-body-secondary mb-3"));

    const acoes = el("div", undefined, "d-flex flex-wrap gap-2 mt-auto pt-3 border-top");

    if (enq.ativa) {
      const votou = jaVotou(enq);
      const btnVotar = el("button", votou ? "Você já votou" : "Votar", "btn btn-primary btn-sm");
      btnVotar.type = "button";
      btnVotar.disabled = votou;
      btnVotar.addEventListener("click", () => abrirVotar(enq.id));
      acoes.appendChild(btnVotar);
    }

    const btnRes = el("button", "Ver resultado", "btn btn-outline-primary btn-sm");
    btnRes.type = "button";
    btnRes.addEventListener("click", () => abrirResultado(enq.id));
    acoes.appendChild(btnRes);

    // PATCH: altera só o campo "ativa"
    const btnStatus = el("button", enq.ativa ? "Encerrar" : "Reabrir", "btn btn-outline-secondary btn-sm");
    btnStatus.type = "button";
    btnStatus.addEventListener("click", async () => {
      btnStatus.disabled = true; // evita duplo clique
      try {
        await requisicao(API + "/" + enq.id, {
          method: "PATCH",
          headers: JSON_HEADERS,
          body: JSON.stringify({ ativa: !enq.ativa })
        });
        await voltarLista();
      } catch (e) {
        await falhou(e);
      } finally {
        btnStatus.disabled = false;
      }
    });
    acoes.appendChild(btnStatus);

    // DELETE: só monitor e professor veem o botão
    if (!podeExcluir()) {
      card.appendChild(acoes);
      lista.appendChild(coluna);
      return;
    }
    const btnExcluir = el("button", "Excluir", "btn btn-outline-danger btn-sm ms-auto");
    btnExcluir.type = "button";
    btnExcluir.addEventListener("click", async () => {
      if (!(await confirmarExclusao("Excluir a enquete \"" + enq.titulo + "\"? Os votos dela também somem, e não dá para desfazer."))) return;
      btnExcluir.disabled = true; // evita duplo clique (o segundo DELETE daria 404)
      try {
        await requisicao(API + "/" + enq.id, { method: "DELETE" });
        await voltarLista();
      } catch (e) {
        await falhou(e);
      } finally {
        btnExcluir.disabled = false;
      }
    });
    acoes.appendChild(btnExcluir);

    card.appendChild(acoes);
    lista.appendChild(coluna);
  });
}

// ========== Tela: criar enquete ============
function adicionarCampoOpcao(valor) {
  const linha = el("div", undefined, "opcao-linha input-group");
  const input = document.createElement("input");
  input.type = "text";
  input.className = "form-control";
  input.maxLength = 80;
  input.placeholder = "Ex.: Recursividade";
  input.value = valor || "";
  input.setAttribute("aria-label", "Opção de tema");
  const remover = el("button", "Remover", "btn btn-outline-secondary");
  remover.type = "button";
  remover.setAttribute("aria-label", "Remover opção");
  remover.addEventListener("click", () => {
    if (document.querySelectorAll("#opcoes-campos .opcao-linha").length > 2) {
      linha.remove();
      $("erro").textContent = "";
    } else {
      $("erro").textContent = "A enquete precisa de pelo menos 2 opções.";
    }
  });
  linha.appendChild(input);
  linha.appendChild(remover);
  $("opcoes-campos").appendChild(linha);
}

function abrirCriar() {
  $("form-enquete").reset();
  $("opcoes-campos").innerHTML = "";
  $("erro").textContent = "";
  adicionarCampoOpcao();
  adicionarCampoOpcao();
  mostrarTela("tela-criar");
  $("titulo").focus();
}

function cancelarCriacao() {
  // descarta os dados preenchidos e volta para a tela anterior
  $("form-enquete").reset();
  $("opcoes-campos").innerHTML = "";
  $("erro").textContent = "";
  voltarLista();
}

async function criarEnquete(evento) {
  evento.preventDefault();
  const titulo = $("titulo").value.trim();
  const materia = $("materia").value;
  const temas = Array.from(document.querySelectorAll("#opcoes-campos input"))
    .map((i) => i.value.trim())
    .filter((t) => t !== "");

  // Validações
  if (titulo.length < 5) return ($("erro").textContent = "Informe um título com pelo menos 5 caracteres.");
  if (!materia) return ($("erro").textContent = "Selecione a matéria.");
  if (temas.length < 2) return ($("erro").textContent = "Informe pelo menos 2 opções de tema.");
  const minusculas = temas.map((t) => t.toLowerCase());
  if (new Set(minusculas).size !== minusculas.length) {
    return ($("erro").textContent = "Existem opções de tema repetidas.");
  }

  // O "id" da enquete é gerado pelo próprio JSON Server
  const nova = {
    titulo: titulo,
    materia: materia,
    opcoes: temas.map((tema, i) => ({ id: i + 1, tema: tema, votos: 0 })),
    ativa: true
  };

  const botao = evento.submitter || evento.target.querySelector("button[type=submit]");
  if (botao.disabled) return; // já está enviando (duplo clique ou Enter repetido)
  botao.disabled = true;
  $("erro").textContent = "";
  try {
    // POST
    await requisicao(API, { method: "POST", headers: JSON_HEADERS, body: JSON.stringify(nova) });
    await voltarLista();
  } catch (e) {
    await falhou(e);
  } finally {
    botao.disabled = false;
  }
}

// ========= Tela: votar ==============
async function abrirVotar(id) {
  try {
    // GET: dados atualizados da enquete
    enqueteVotando = await requisicao(API + "/" + id);
  } catch (e) {
    await falhou(e);
    return;
  }

  if (!enqueteVotando.ativa) {
    await voltarLista("Essa enquete foi encerrada.");
    return;
  }
  if (jaVotou(enqueteVotando)) {
    await voltarLista("Você já votou nessa enquete.");
    return;
  }

  $("votar-titulo").textContent = enqueteVotando.titulo;
  $("votar-materia").textContent = enqueteVotando.materia;
  $("erro-voto").textContent = "";

  const area = $("votar-opcoes");
  area.innerHTML = "";
  (enqueteVotando.opcoes || []).forEach((o) => {
    const label = el("label", undefined, "opcao-voto");
    const radio = document.createElement("input");
    radio.type = "radio";
    radio.name = "opcao";
    radio.value = o.id;
    radio.className = "form-check-input";
    label.appendChild(radio);
    label.appendChild(el("span", o.tema));
    area.appendChild(label);
  });
  mostrarTela("tela-votar");
}

async function confirmarVoto(evento) {
  evento.preventDefault();
  const marcada = document.querySelector("#votar-opcoes input:checked");
  if (!marcada) return ($("erro-voto").textContent = "Escolha uma opção para votar.");

  const botao = evento.submitter || evento.target.querySelector("button[type=submit]");
  if (botao.disabled) return; // já está enviando (duplo clique ou Enter repetido)
  botao.disabled = true;
  $("erro-voto").textContent = "";
  try {
    // Busca a enquete de novo: outras pessoas podem ter votado desde que a tela abriu.
    // Assim o voto é somado ao total mais recente e não sobrescreve os votos dos outros.
    const atual = await requisicao(API + "/" + enqueteVotando.id);
    if (jaVotou(atual)) {
      await voltarLista("Você já votou nessa enquete.");
      return;
    }
    if (!atual.ativa) {
      await voltarLista("Essa enquete foi encerrada.");
      return;
    }

    const opcao = (atual.opcoes || []).find((o) => o.id === Number(marcada.value));
    if (!opcao) {
      await voltarLista("As opções dessa enquete mudaram. Abra a enquete de novo para votar.");
      return;
    }
    opcao.votos = (Number(opcao.votos) || 0) + 1;

    // PATCH: envia só o campo "opcoes" com a contagem atualizada; o servidor anota quem votou
    await requisicao(API + "/" + atual.id, {
      method: "PATCH",
      headers: JSON_HEADERS,
      body: JSON.stringify({ opcoes: atual.opcoes })
    });

    await abrirResultado(atual.id);
  } catch (e) {
    await falhou(e);
  } finally {
    botao.disabled = false;
  }
}

// ============ Tela: resultado ============
// Uma linha do gráfico, igual às barras do "Dúvidas por tema" do relatório (.grafico-temas, hub.css):
// nome | barra | "N votos (P%)" (a barra só repete o número)
function linhaGrafico(nome, votos, pct) {
  const linha = el("div", undefined, "grafico-temas__item");
  const rotulo = el("span", nome, "grafico-temas__nome");
  rotulo.title = nome;
  linha.appendChild(rotulo);

  const trilho = el("span", undefined, "grafico-temas__trilha");
  trilho.setAttribute("aria-hidden", "true");
  const barra = el("span", undefined, "grafico-temas__barra");
  barra.style.width = pct + "%";
  trilho.appendChild(barra);
  linha.appendChild(trilho);

  linha.appendChild(el("span", plural(votos, "voto", "votos") + " (" + Math.round(pct) + "%)", "grafico-temas__valor"));
  return linha;
}

async function abrirResultado(id) {
  let enq;
  try {
    // GET: sempre os votos mais recentes, inclusive os de outros navegadores
    enq = await requisicao(API + "/" + id);
  } catch (e) {
    await falhou(e);
    return;
  }
  const total = totalVotos(enq);

  $("res-titulo").textContent = enq.titulo;
  $("res-materia").textContent = enq.materia;
  $("res-total").textContent = plural(total, "voto", "votos");

  const grafico = $("res-grafico");
  grafico.innerHTML = "";

  (enq.opcoes || []).forEach((o) => {
    const votosOpcao = Number(o.votos) || 0;
    const pct = total === 0 ? 0 : (votosOpcao / total) * 100;
    grafico.appendChild(linhaGrafico(o.tema, votosOpcao, pct));
  });

  mostrarTela("tela-resultado");
}

// ============ Tela: resultado consolidado por matéria ============
// Soma os votos de todas as enquetes de cada matéria
function consolidarPorMateria(lista) {
  const porMateria = {};
  lista.forEach((enq) => {
    porMateria[enq.materia] = (porMateria[enq.materia] || 0) + totalVotos(enq);
  });
  return Object.keys(porMateria).map((m) => ({ materia: m, votos: porMateria[m] }));
}

// Monta (via DOM) o resumo, o gráfico de barras e a matéria mais votada
function renderConsolidado() {
  const totalGeral = consolidado.reduce((soma, m) => soma + m.votos, 0);
  $("cons-enquetes").textContent = plural(enquetes.length, "enquete", "enquetes");
  $("cons-votos").textContent = plural(totalGeral, "voto", "votos");

  // ordenação escolhida pelo usuário
  const itens = consolidado.slice();
  const porNome = (a, b) => a.materia.localeCompare(b.materia, "pt-BR");
  if ($("cons-ordem").value === "nome") itens.sort(porNome);
  else itens.sort((a, b) => b.votos - a.votos || porNome(a, b));

  const grafico = $("cons-grafico");
  grafico.innerHTML = "";
  if (itens.length === 0) grafico.appendChild(el("p", "Nenhuma enquete ainda. Crie uma para os votos aparecerem aqui.", "sem-evento"));

  itens.forEach((m) => {
    const pct = totalGeral === 0 ? 0 : (m.votos / totalGeral) * 100; // sem votos = 0%, sem dividir por zero
    grafico.appendChild(linhaGrafico(m.materia, m.votos, pct));
  });

  // matéria mais votada (em caso de empate, mostra todas)
  const maior = Math.max(0, ...itens.map((m) => m.votos));
  const lideres = itens.filter((m) => m.votos === maior).map((m) => m.materia);
  let texto;
  if (itens.length === 0 || maior === 0) texto = "Ainda não há votos em nenhuma matéria.";
  else if (lideres.length === 1) texto = "Matéria mais votada: " + lideres[0];
  else texto = "Matérias mais votadas, empatadas: " + lideres.join(", ");
  $("cons-lider").textContent = texto;

  $("cons-atualizacao").textContent = "Atualizado às " + new Date().toLocaleTimeString("pt-BR") +
    ". Os votos novos aparecem sozinhos a cada " + INTERVALO_ATUALIZACAO / 1000 + " segundos.";
}

function aplicarConsolidado(dados) {
  enquetes = dados;
  consolidado = consolidarPorMateria(dados);
  renderConsolidado();
}

async function abrirConsolidado() {
  try {
    aplicarConsolidado(await requisicao(API)); // GET
  } catch (e) {
    await falhou(e);
    return;
  }
  mostrarTela("tela-consolidado");
  pararAtualizacao();
  timerConsolidado = setInterval(atualizarConsolidado, INTERVALO_ATUALIZACAO);
}

// Chamada pelo timer: busca os dados de novo para refletir votos de outros navegadores
async function atualizarConsolidado() {
  try {
    const dados = await requisicao(API);
    if ($("tela-consolidado").hidden) return; // o usuário saiu da tela durante a requisição
    aplicarConsolidado(dados);
    avisar("");
  } catch (e) {
    if (!$("tela-consolidado").hidden) await falhou(e);
  }
}

function pararAtualizacao() {
  if (timerConsolidado !== null) {
    clearInterval(timerConsolidado);
    timerConsolidado = null;
  }
}

// ============= Baixar as enquetes ============
// cópia das enquetes em um arquivo .json, para guardar ou abrir em outra ferramenta
async function exportarJSON() {
  try {
    const dados = await requisicao(API);
    const blob = new Blob([JSON.stringify(dados, null, 2)], { type: "application/json" });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = "enquetes.json";
    document.body.appendChild(a); // alguns navegadores só baixam se o link estiver na página
    a.click();
    a.remove();
    setTimeout(() => URL.revokeObjectURL(url), 1000); // revogar na hora pode cancelar o download
    avisar("Arquivo enquetes.json baixado com " + plural(dados.length, "enquete.", "enquetes."));
  } catch (e) {
    await falhou(e);
  }
}

// ============= Inicialização ============
document.addEventListener("DOMContentLoaded", async () => {
  if (!Sessao.liberada) return; // a página está indo para o login (assets/js/sessao.js)

  $("btn-nova").addEventListener("click", abrirCriar);
  // baixar o arquivo das enquetes é ferramenta da equipe: só o professor vê o botão
  $("btn-exportar").hidden = !Sessao.tem("professor");
  $("btn-exportar").addEventListener("click", exportarJSON);
  $("btn-consolidado").addEventListener("click", abrirConsolidado);
  $("btn-cons-voltar").addEventListener("click", () => voltarLista());
  $("cons-ordem").addEventListener("change", renderConsolidado);
  $("btn-add-opcao").addEventListener("click", () => adicionarCampoOpcao());
  $("btn-cancelar").addEventListener("click", cancelarCriacao);
  $("form-enquete").addEventListener("submit", criarEnquete);
  $("form-voto").addEventListener("submit", confirmarVoto);
  $("btn-votar-voltar").addEventListener("click", () => voltarLista());
  $("btn-res-voltar").addEventListener("click", () => voltarLista());

  await carregarMaterias();
  await voltarLista();
});

// matérias do formulário: as mesmas do resto do site (GET /materias); a enquete guarda a sigla
async function carregarMaterias() {
  try {
    const materias = await requisicao("/materias");
    const select = $("materia");
    select.length = 1; // fica só "Escolha a matéria"
    materias
      .slice()
      .sort((a, b) => a.sigla.localeCompare(b.sigla, "pt-BR"))
      .forEach((m) => select.appendChild(new Option(m.sigla + " · " + m.nome, m.sigla)));
  } catch (e) {
    console.error(e); // sem a lista, o formulário mostra só "Escolha a matéria" e a validação avisa
  }
}