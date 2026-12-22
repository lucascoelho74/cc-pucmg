// Publicar estudos: grava no catálogo (coleção conteudos) estudos feitos de páginas HTML.
// O que sai daqui leva origem "publicar-estudo": é por ela que a lista do fim da página
// acha os estudos desta página no meio dos outros materiais do catálogo.

const ORIGEM = "publicar-estudo";
const TIPO_ESTUDO = 1;     // TIPOS do catálogo: 1 Estudo
const FORMATO_HTML = 2;    // FORMATOS do catálogo: 2 HTML
const MAX_PALAVRAS = 10;   // a mesma regra do cadastro de estudos
const MSG_SERVIDOR = "Confira se o servidor está rodando (npm start) e tente de novo.";

const estado = {
  materias: [],     // todas, na ordem do banco (a cor de cada matéria vem dessa ordem, como no catálogo)
  minhas: [],       // as que a pessoa pode usar: monitor ou professor; adm, todas
  publicados: null, // conteúdos desta página que a pessoa pode alterar (null até a lista chegar)
  autores: {},
  editandoId: null,
  prontos: []       // estudos do lote completos e ainda fora do catálogo
};

const $ = (id) => document.getElementById(id);

// ---------- API ----------

// o servidor explica a recusa em { erro }: a mensagem vai para a tela
async function api(caminho, opcoes = {}) {
  const resposta = await fetch(caminho, {
    headers: { "Content-Type": "application/json" },
    ...opcoes,
  });
  let corpo = null;
  try {
    corpo = await resposta.json();
  } catch {
    corpo = null;
  }
  if (!resposta.ok) {
    throw new Error((corpo && corpo.erro) || "o servidor respondeu " + resposta.status);
  }
  return corpo;
}

// ---------- pequenos utilitários ----------

function criarElemento(tag, texto, classe) {
  const elemento = document.createElement(tag);
  if (texto !== undefined) {
    elemento.textContent = texto; // textContent evita injeção de HTML
  }
  if (classe) {
    elemento.className = classe;
  }
  return elemento;
}

function criarCelula(linha, texto) {
  const celula = criarElemento("td", texto);
  linha.appendChild(celula);
  return celula;
}

function criarBotao(texto, classes, acao) {
  const botao = criarElemento("button", texto, classes);
  botao.type = "button";
  botao.addEventListener("click", acao);
  return botao;
}

// data e hora local no formato do esquema: AAAA-MM-DDTHH:MM:SS (igual ao cadastro)
function agoraISO() {
  const d = new Date();
  const p = (n) => String(n).padStart(2, "0");
  return `${d.getFullYear()}-${p(d.getMonth() + 1)}-${p(d.getDate())}T${p(d.getHours())}:${p(d.getMinutes())}:${p(d.getSeconds())}`;
}

// 06/10, com o ano no title, como no catálogo
function criarData(iso) {
  const [ano, mes, dia] = String(iso || "").slice(0, 10).split("-");
  const span = criarElemento("span", dia && mes ? dia + "/" + mes : "");
  if (ano) span.title = dia + "/" + mes + "/" + ano;
  return span;
}

const materia = (id) => estado.materias.find((m) => m.id === id);

// cor fixa por matéria (cor-mat-1 a 6), pela ordem da lista, igual ao catálogo
function corMateria(id) {
  const i = estado.materias.findIndex((m) => m.id === id);
  return "cor-mat-" + ((Math.max(i, 0) % 6) + 1);
}

function criarEtiqueta(id) {
  const m = materia(id);
  if (!m) return criarElemento("span", "Matéria removida", "text-secondary");
  const etiqueta = criarElemento("span", m.sigla, "etiqueta-mat " + corMateria(id));
  etiqueta.title = m.nome;
  return etiqueta;
}

// ---------- quem pode o quê (as mesmas regras do catálogo) ----------

function materiasQueCuido() {
  if (Sessao.tem("adm")) return estado.materias.slice();
  const ids = Sessao.usuario().turmas
    .filter((v) => v.cargo === "monitor" || v.cargo === "professor")
    .map((v) => v.materiaId);
  return estado.materias.filter((m) => ids.includes(m.id));
}

const cuidaDaMateria = (id) => estado.minhas.some((m) => m.id === id);
const souAutor = (c) => c.autorId === Sessao.usuario().id;
// só quem publicou edita (adm também); quem cuida da matéria exclui, como na página do material
const podeEditar = (c) => souAutor(c) || Sessao.tem("adm");
const podeExcluir = (c) => souAutor(c) || cuidaDaMateria(c.materiaId);

// ---------- retorno para quem usa ----------

// erro do servidor: fica no alerta do topo até a próxima ação dar certo
function mostrarErro(texto) {
  const aviso = $("aviso");
  aviso.textContent = texto;
  aviso.hidden = false;
  aviso.focus();
}

function esconderErro() {
  $("aviso").hidden = true;
  $("aviso").textContent = "";
}

// sucesso: toast do Bootstrap sem o JS dele; o .show mostra e some sozinho depois de 4 s
let temporizadorToast;
function mostrarToast(texto) {
  const toast = $("toast");
  toast.querySelector(".toast-body").textContent = texto;
  toast.classList.add("show");
  clearTimeout(temporizadorToast);
  temporizadorToast = setTimeout(function () {
    toast.classList.remove("show");
  }, 4000);
}

// ---------- regras do estudo (formulário e lote) ----------

// "Logaritmo,  potência , logaritmo" -> ["logaritmo", "potência"]
function lerPalavras(texto) {
  const lista = [];
  String(texto || "").split(",").forEach(function (parte) {
    const palavra = parte.trim().replace(/\s+/g, " ").toLowerCase();
    if (palavra && !lista.includes(palavra)) lista.push(palavra);
  });
  return lista;
}

// cada link tem de ser http(s) e terminar em .html, porque a página do material só abre link completo
function lerEnderecos(valor) {
  const partes = Array.isArray(valor) ? valor : String(valor || "").split(",");
  const enderecos = [];
  for (let i = 0; i < partes.length; i++) {
    const endereco = String(partes[i] || "").trim();
    if (endereco === "") continue;
    let url;
    try {
      url = new URL(endereco);
    } catch {
      url = null;
    }
    if (!url || (url.protocol !== "https:" && url.protocol !== "http:")) {
      return { erro: "“" + endereco + "” não é um link completo. Use o endereço inteiro, começando com https://." };
    }
    if (!/\.html?$/i.test(url.pathname)) {
      return { erro: "“" + endereco + "” não é uma página HTML. O link precisa terminar em .html." };
    }
    enderecos.push(endereco);
  }
  return { enderecos: enderecos };
}

// o catálogo guarda um arquivo por material: a primeira página é o "arquivo" (o que o botão Abrir
// abre) e as outras ficam em "arquivosExtras", na mesma ordem
function montarArquivos(enderecos) {
  const arquivos = enderecos.map(function (endereco) {
    let nome = endereco;
    try {
      nome = decodeURIComponent(new URL(endereco).pathname.split("/").pop()) || endereco;
    } catch {
      // nome ilegível: fica o link
    }
    return { nome: nome, endereco: endereco };
  });
  if (!arquivos.length) return { arquivosExtras: [] };
  const principal = arquivos[0];
  return {
    arquivo: { nome: principal.nome, formato: FORMATO_HTML, endereco: principal.endereco },
    arquivosExtras: arquivos.slice(1),
  };
}

// o registro completo de um material novo, no formato do catálogo
function materialNovo(dados) {
  return {
    titulo: dados.titulo,
    descricao: dados.descricao,
    tipo: TIPO_ESTUDO,
    palavrasChave: dados.palavrasChave,
    materiaId: dados.materiaId,
    autorId: Sessao.usuario().id,
    revisorId: null,
    dataPublicacao: agoraISO(),
    ...montarArquivos(dados.enderecos),
    origem: ORIGEM,
    ...(dados.itemDoLote !== undefined ? { itemDoLote: dados.itemDoLote } : {}),
    interacoes: [],
    acessos: [],
    comentarios: [],
  };
}

// ---------- matérias ----------

// "Algoritmos e Estruturas de Dados II (AEDS2)"; a do estudo em edição entra mesmo se a pessoa não cuida mais dela
function preencherMaterias(select, escolhida, vazio) {
  const lista = estado.minhas.slice();
  if (escolhida && !lista.some((m) => m.id === escolhida) && materia(escolhida)) lista.push(materia(escolhida));
  lista.sort((a, b) => a.nome.localeCompare(b.nome, "pt-BR"));
  select.innerHTML = "";
  if (vazio) select.appendChild(new Option(vazio, ""));
  lista.forEach(function (m) {
    select.appendChild(new Option(m.nome + " (" + m.sigla + ")", String(m.id)));
  });
  select.value = escolhida ? String(escolhida) : "";
}

// ---------- lista de estudos publicados ----------

function mostrarAvisoTabela(texto, classe) {
  $("tabela-area").hidden = false;
  $("vazio").hidden = true;
  const tabela = $("tabela-estudos");
  tabela.innerHTML = "";
  const linha = document.createElement("tr");
  const celula = criarCelula(linha, texto);
  celula.colSpan = 5;
  celula.className = "text-center " + classe;
  tabela.appendChild(linha);
}

function paginasDo(c) {
  const paginas = [];
  if (c.arquivo && c.arquivo.endereco) paginas.push(c.arquivo);
  (Array.isArray(c.arquivosExtras) ? c.arquivosExtras : []).forEach((a) => paginas.push(a));
  return paginas;
}

function desenharTabela() {
  const lista = estado.publicados;
  if (lista === null) return;   // a lista ainda não chegou: fica o "Carregando"
  $("tabela-area").hidden = lista.length === 0;
  $("vazio").hidden = lista.length !== 0;
  const tabela = $("tabela-estudos");
  tabela.innerHTML = "";

  lista.forEach(function (c) {
    const linha = document.createElement("tr");
    if (c.id === estado.editandoId) linha.className = "table-active";

    // título com link para a página do material no catálogo, e a descrição embaixo
    const celulaEstudo = criarCelula(linha);
    celulaEstudo.className = "tabela__principal";
    if (c.titulo) {
      const link = criarElemento("a", c.titulo, "tabela__titulo");
      link.href = "../estudos/estudo.html?id=" + encodeURIComponent(c.id);
      celulaEstudo.appendChild(link);
    } else {
      celulaEstudo.appendChild(criarElemento("span", "Sem título", "selo selo--aviso"));
    }
    celulaEstudo.appendChild(criarElemento("span", c.descricao || "", "tabela__sub"));

    criarCelula(linha).appendChild(criarEtiqueta(c.materiaId));

    const celulaPaginas = criarCelula(linha);
    const paginas = paginasDo(c);
    if (!paginas.length) {
      // veio do lote sem link: o catálogo mostra o estudo, mas não tem o que abrir
      celulaPaginas.appendChild(criarElemento("span", "Sem página", "selo selo--aviso"));
    } else {
      const ul = criarElemento("ul", undefined, "arquivos");
      paginas.forEach(function (p) {
        ul.appendChild(criarElemento("li", p.nome || p.endereco));
      });
      celulaPaginas.appendChild(ul);
    }

    const celulaData = criarCelula(linha);
    celulaData.className = "text-nowrap";
    celulaData.appendChild(document.createTextNode((souAutor(c) ? "Você" : estado.autores[c.autorId] || "Autor desconhecido") + ", "));
    celulaData.appendChild(criarData(c.dataPublicacao));

    const celulaAcoes = criarCelula(linha);
    celulaAcoes.className = "text-end text-nowrap";
    const nome = c.titulo || "estudo";
    if (podeEditar(c)) {
      const editar = criarBotao("Editar", "btn btn-sm btn-outline-secondary me-1", () => prepararEdicao(c.id));
      editar.setAttribute("aria-label", "Editar “" + nome + "”");
      celulaAcoes.appendChild(editar);
    }
    const excluir = criarBotao("Excluir", "btn btn-sm btn-outline-danger", () => excluirEstudo(c));
    excluir.setAttribute("aria-label", "Excluir “" + nome + "”");
    celulaAcoes.appendChild(excluir);

    tabela.appendChild(linha);
  });
}

async function carregarEstudos() {
  try {
    const conteudos = await api("/conteudos?origem=" + encodeURIComponent(ORIGEM) + "&_sort=dataPublicacao&_order=desc");
    estado.publicados = conteudos.filter(podeExcluir);
    // só os nomes de quem publicou e não é a pessoa logada
    const ids = [...new Set(estado.publicados.filter((c) => !souAutor(c)).map((c) => c.autorId))];
    const pessoas = ids.length ? await api("/usuarios?" + ids.map((id) => "id=" + encodeURIComponent(id)).join("&")) : [];
    estado.autores = Object.fromEntries(pessoas.map((p) => [p.id, p.nome]));
    desenharTabela();
  } catch (erro) {
    mostrarAvisoTabela("Não foi possível carregar os estudos (" + erro.message + "). " + MSG_SERVIDOR + " Depois clique em Atualizar lista.", "text-danger");
  }
}

// ---------- formulário ----------

const CAMPOS = ["titulo", "descricao", "materia", "palavras", "enderecos"];

function marcarErro(campo, mensagem) {
  $(campo).classList.add("is-invalid");
  $(campo).setAttribute("aria-invalid", "true");
  $(campo + "-erro").textContent = mensagem;
}

function limparErros() {
  CAMPOS.forEach(function (campo) {
    $(campo).classList.remove("is-invalid");
    $(campo).removeAttribute("aria-invalid");
    $(campo + "-erro").textContent = "";
  });
}

// devolve os dados do formulário, ou null depois de marcar os campos com erro
function lerFormulario() {
  limparErros();
  const titulo = $("titulo").value.trim();
  const descricao = $("descricao").value.trim();
  const materiaId = Number($("materia").value);
  const palavrasChave = lerPalavras($("palavras").value);
  const lidos = lerEnderecos($("enderecos").value);
  const erros = [];

  if (titulo.length < 3 || titulo.length > 100) erros.push(["titulo", "Escreva um título de 3 a 100 caracteres."]);
  if (descricao.length < 10) erros.push(["descricao", "Descreva o estudo em pelo menos 10 caracteres."]);
  if (!materia(materiaId)) erros.push(["materia", "Escolha a matéria do estudo."]);
  if (!palavrasChave.length) erros.push(["palavras", "Escreva pelo menos uma palavra-chave."]);
  else if (palavrasChave.length > MAX_PALAVRAS) erros.push(["palavras", "Use no máximo " + MAX_PALAVRAS + " palavras-chave."]);
  if (lidos.erro) erros.push(["enderecos", lidos.erro]);
  else if (!lidos.enderecos.length) erros.push(["enderecos", "Informe o link de pelo menos uma página do estudo."]);

  if (erros.length) {
    erros.forEach(([campo, mensagem]) => marcarErro(campo, mensagem));
    $(erros[0][0]).focus();
    return null;
  }
  return { titulo, descricao, materiaId, palavrasChave, enderecos: lidos.enderecos };
}

async function salvarEstudo(event) {
  // impede o formulário de recarregar a página no meio do envio
  event.preventDefault();
  const botao = $("btn-salvar");
  // trava o botão até o servidor responder, para o duplo clique não publicar duas vezes
  if (botao.disabled) return;
  const dados = lerFormulario();
  if (!dados) return;

  botao.disabled = true;
  try {
    if (estado.editandoId === null) {
      const criado = await api("/conteudos", { method: "POST", body: JSON.stringify(materialNovo(dados)) });
      mostrarToast("“" + criado.titulo + "” publicado no catálogo.");
    } else {
      // PATCH: autor, data, acessos e revisão continuam como estão
      const { arquivo, arquivosExtras } = montarArquivos(dados.enderecos);
      await api("/conteudos/" + encodeURIComponent(estado.editandoId), {
        method: "PATCH",
        body: JSON.stringify({
          titulo: dados.titulo,
          descricao: dados.descricao,
          materiaId: dados.materiaId,
          palavrasChave: dados.palavrasChave,
          arquivo,
          arquivosExtras,
        }),
      });
      mostrarToast("Alterações em “" + dados.titulo + "” salvas.");
    }
    esconderErro();
    limparFormulario();
  } catch (erro) {
    const acao = estado.editandoId === null ? "publicar o estudo" : "salvar as alterações";
    mostrarErro("Não foi possível " + acao + " (" + erro.message + "). " + MSG_SERVIDOR);
  } finally {
    botao.disabled = false;
    carregarEstudos();
  }
}

function prepararEdicao(id) {
  const c = (estado.publicados || []).find((x) => x.id === id);
  if (!c) return;
  esconderErro();
  limparErros();
  estado.editandoId = id;
  $("titulo").value = c.titulo || "";
  $("descricao").value = c.descricao || "";
  preencherMaterias($("materia"), c.materiaId, "Escolha a matéria");
  $("palavras").value = (c.palavrasChave || []).join(", ");
  $("enderecos").value = paginasDo(c).map((p) => p.endereco).join(", ");
  $("form-title").textContent = "Editar estudo";
  $("btn-salvar").textContent = "Salvar alterações";
  $("btn-cancelar").classList.remove("d-none");
  desenharTabela();
  $("form-title").scrollIntoView({ behavior: "smooth", block: "start" });
  $("titulo").focus({ preventScroll: true });
}

function limparFormulario() {
  $("form-estudo").reset();
  limparErros();
  estado.editandoId = null;
  preencherMaterias($("materia"), estado.minhas.length === 1 ? estado.minhas[0].id : null, "Escolha a matéria");
  $("form-title").textContent = "Novo estudo";
  $("btn-salvar").textContent = "Publicar estudo";
  $("btn-cancelar").classList.add("d-none");
  desenharTabela();
}

// confirmação de exclusão no modal do Bootstrap (#modal-excluir): resolve true se a pessoa confirmar
function confirmarExclusao(texto) {
  return new Promise(function (resolve) {
    const janela = $("modal-excluir");
    const modal = bootstrap.Modal.getOrCreateInstance(janela);
    let confirmou = false;
    $("excluir-texto").textContent = texto;
    function aoConfirmar() {
      confirmou = true;
      modal.hide();
    }
    $("btn-confirmar-exclusao").addEventListener("click", aoConfirmar, { once: true });
    janela.addEventListener("hidden.bs.modal", function () {
      $("btn-confirmar-exclusao").removeEventListener("click", aoConfirmar);
      resolve(confirmou);
    }, { once: true });
    modal.show();
  });
}

async function excluirEstudo(c) {
  const nome = c.titulo ? "“" + c.titulo + "”" : "este estudo";
  if (!(await confirmarExclusao("Excluir " + nome + "? Ele sai do catálogo de estudos e não dá para desfazer."))) return;
  try {
    await api("/conteudos/" + encodeURIComponent(c.id), { method: "DELETE" });
    esconderErro();
    mostrarToast((c.titulo ? "“" + c.titulo + "”" : "Estudo") + " excluído.");
    if (estado.editandoId === c.id) limparFormulario();
  } catch (erro) {
    mostrarErro("Não foi possível excluir o estudo (" + erro.message + "). " + MSG_SERVIDOR);
  }
  carregarEstudos();
}

// ---------- lote ----------

function mostrarTextoLote(texto, classe) {
  const caixa = $("log-box");
  caixa.innerHTML = "";
  caixa.appendChild(criarElemento("p", texto, classe || "sem-evento"));
}

// o que falta num estudo do lote, ou null se ele está completo. Título e descrição seguem a regra do
// formulário; matéria, palavras-chave e páginas são opcionais no lote, mas, se vierem, têm de servir
function problemaDoItem(item) {
  if (!item || typeof item !== "object") return { selo: "Fora do formato", texto: "Este item não é um estudo." };
  const titulo = typeof item.titulo === "string" ? item.titulo.trim() : "";
  const descricao = typeof item.descricao === "string" ? item.descricao.trim() : "";
  if (!titulo) return { selo: "Sem título", texto: "Este estudo fica de fora até ganhar um título." };
  if (titulo.length < 3 || titulo.length > 100) return { selo: "Título fora do tamanho", texto: titulo + ": o título precisa ter de 3 a 100 caracteres." };
  if (descricao.length < 10) return { selo: "Descrição curta", texto: titulo + ": a descrição precisa ter pelo menos 10 caracteres." };
  if (item.materiaId !== undefined && !cuidaDaMateria(Number(item.materiaId))) {
    return { selo: "Outra matéria", texto: titulo + ": você não é monitor nem professor da matéria deste estudo." };
  }
  if (lerPalavras([].concat(item.palavrasChave || []).join(",")).length > MAX_PALAVRAS) {
    return { selo: "Palavras-chave demais", texto: titulo + ": use no máximo " + MAX_PALAVRAS + " palavras-chave." };
  }
  const lidos = lerEnderecos(item.arquivos || item.ArquivoPath || []);
  if (lidos.erro) return { selo: "Página inválida", texto: titulo + ": " + lidos.erro };
  return null;
}

function dadosDoItem(item, materiaPadrao) {
  return {
    titulo: item.titulo.trim(),
    descricao: item.descricao.trim(),
    materiaId: item.materiaId !== undefined ? Number(item.materiaId) : materiaPadrao,
    palavrasChave: lerPalavras([].concat(item.palavrasChave || []).join(",")),
    enderecos: lerEnderecos(item.arquivos || item.ArquivoPath || []).enderecos,
    itemDoLote: item.id,
  };
}

function desenharLote(lote, publicados) {
  const caixa = $("log-box");
  caixa.innerHTML = "";
  estado.prontos = [];
  $("lote-publicar").hidden = true;

  if (!Array.isArray(lote)) {
    mostrarTextoLote("O lote não está no formato esperado (uma lista de estudos). Avise quem preparou o lote.", "mb-0 text-danger");
    return;
  }
  if (lote.length === 0) {
    mostrarTextoLote("O lote está vazio: não há estudos para publicar.");
    return;
  }

  let completos = 0;
  let noCatalogo = 0;
  const itens = criarElemento("ul", undefined, "lote__lista");

  lote.forEach(function (item) {
    const linha = criarElemento("li", undefined, "lote__item");
    const problema = problemaDoItem(item);
    if (problema) {
      linha.appendChild(criarElemento("span", problema.selo, "selo selo--aviso"));
      linha.appendChild(criarElemento("span", problema.texto));
      itens.appendChild(linha);
      return;
    }

    completos++;
    const texto = criarElemento("span", item.titulo.trim() + ": " + item.descricao.trim());
    const jaPublicado = publicados.find((c) => c.itemDoLote !== undefined && String(c.itemDoLote) === String(item.id));
    if (jaPublicado) {
      // publicar de novo duplicaria o estudo no catálogo
      noCatalogo++;
      linha.appendChild(criarElemento("span", "No catálogo", "lote__feito"));
      linha.appendChild(texto);
      const link = criarElemento("a", "Ver no catálogo", "lote__link");
      link.href = "../estudos/estudo.html?id=" + encodeURIComponent(jaPublicado.id);
      texto.appendChild(document.createTextNode(" "));
      texto.appendChild(link);
    } else {
      estado.prontos.push(item);
      linha.appendChild(criarElemento("span", "Completo", "lote__ok"));
      linha.appendChild(texto);
      if (!lerEnderecos(item.arquivos || item.ArquivoPath || []).enderecos.length) {
        texto.appendChild(criarElemento("span", "Sem link de página: acrescente depois, em Editar, na lista de estudos publicados.", "lote__nota"));
      }
    }
    itens.appendChild(linha);
  });

  caixa.appendChild(itens);
  let resumo = completos + " de " + lote.length + (lote.length === 1 ? " estudo completo." : " estudos completos.");
  if (noCatalogo) resumo += " " + (noCatalogo === 1 ? "1 já está no catálogo." : noCatalogo + " já estão no catálogo.");
  caixa.appendChild(criarElemento("p", resumo, "lote__resumo"));

  // o botão só aparece quando há o que publicar e a pessoa cuida de alguma matéria
  if (estado.prontos.length && estado.minhas.length) {
    const select = $("lote-materia");
    const antes = Number(select.value) || estado.minhas[0].id;
    preencherMaterias(select, cuidaDaMateria(antes) ? antes : estado.minhas[0].id);
    $("btn-publicar-lote").textContent = estado.prontos.length === 1
      ? "Publicar o estudo completo no catálogo"
      : "Publicar os " + estado.prontos.length + " completos no catálogo";
    $("lote-publicar").hidden = false;
  }
}

async function conferirLote() {
  mostrarTextoLote("Lendo o lote...");
  $("lote-publicar").hidden = true;
  try {
    const [lote, publicados] = await Promise.all([
      api("/importEstudos"),
      api("/conteudos?origem=" + encodeURIComponent(ORIGEM)),
    ]);
    desenharLote(lote, publicados);
  } catch (erro) {
    mostrarTextoLote("Não foi possível ler o lote de estudos (" + erro.message + "). " + MSG_SERVIDOR, "mb-0 text-danger");
  }
}

// um por vez: se o servidor recusar um, os de antes já entraram e a conferência mostra quais
async function publicarLote() {
  const botao = $("btn-publicar-lote");
  if (botao.disabled || !estado.prontos.length) return;
  const materiaId = Number($("lote-materia").value);
  if (!cuidaDaMateria(materiaId)) return;

  botao.disabled = true;
  let publicados = 0;
  try {
    for (const item of estado.prontos) {
      await api("/conteudos", { method: "POST", body: JSON.stringify(materialNovo(dadosDoItem(item, materiaId))) });
      publicados++;
    }
    esconderErro();
    mostrarToast(publicados === 1 ? "1 estudo publicado no catálogo." : publicados + " estudos publicados no catálogo.");
  } catch (erro) {
    mostrarErro("O lote parou no " + (publicados + 1) + "º estudo (" + erro.message + "). "
      + (publicados ? "Os " + publicados + " de antes já estão no catálogo. " : "") + MSG_SERVIDOR);
  } finally {
    botao.disabled = false;
    await conferirLote();
    carregarEstudos();
  }
}

// ---------- início ----------

async function iniciar() {
  $("form-estudo").addEventListener("submit", salvarEstudo);
  $("btn-cancelar").addEventListener("click", function () {
    esconderErro();
    limparFormulario();
  });
  $("btn-importar").addEventListener("click", conferirLote);
  $("btn-publicar-lote").addEventListener("click", publicarLote);
  $("btn-recarregar").addEventListener("click", carregarEstudos);
  // o erro de um campo some quando a pessoa mexe nele
  CAMPOS.forEach(function (campo) {
    $(campo).addEventListener($(campo).tagName === "SELECT" ? "change" : "input", function () {
      $(campo).classList.remove("is-invalid");
      $(campo).removeAttribute("aria-invalid");
      $(campo + "-erro").textContent = "";
    });
  });

  try {
    estado.materias = await api("/materias");
  } catch (erro) {
    $("materia").innerHTML = "";
    $("materia").appendChild(new Option("Não foi possível carregar as matérias", ""));
    mostrarErro("Não foi possível carregar as matérias (" + erro.message + "). " + MSG_SERVIDOR + " Depois recarregue a página.");
    mostrarAvisoTabela("Os estudos aparecem aqui quando as matérias carregarem.", "text-secondary");
    return;
  }
  estado.minhas = materiasQueCuido();
  limparFormulario();
  await carregarEstudos();
  // vindo de "Editar" no cadastro ou na página do material: abre o estudo já em edição (se a pessoa pode editar)
  const editar = Number(new URLSearchParams(location.search).get("editar"));
  const alvo = (estado.publicados || []).find((c) => c.id === editar);
  if (alvo && podeEditar(alvo)) prepararEdicao(alvo.id);
  // a lista carregou, mas o estudo do link não está nela ou é de outro autor: avisa em vez de abrir calado como novo
  else if (editar && Array.isArray(estado.publicados)) mostrarErro("Este estudo não foi encontrado ou só quem o publicou pode editar.");
}

// só monitor e professor publicam; se a página está indo para o login, não busca nada
if (Sessao.liberada) {
  iniciar();
}
