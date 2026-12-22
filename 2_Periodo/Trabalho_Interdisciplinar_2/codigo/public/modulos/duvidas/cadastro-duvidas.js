let usuarioLogado = 0;
if (Sessao.usuario()) {
  usuarioLogado = Sessao.usuario().id;
}
const horaAbre = 8;
const horaFecha = 22;

const tipos = {
  1: 'Dúvida de matéria',
  2: 'Pedido de material',
  3: 'Problema no site'
};

const situacoes = {
  1: 'Na fila',
  2: 'Aguardando resposta',
  3: 'Respondida',
  4: 'Resolvida',
  5: 'Fechada'
};

// só "Na fila" (enviada fora do horário) pede atenção e vira selo (hub.css);
// as outras situações são texto na cor do estado, com um ponto antes (.situacao no duvidas.css)
function marcaSituacao(situacao) {
  const nome = protegerTexto(situacoes[situacao] || 'Sem situação');
  if (situacao === 1) {
    return `<span class="selo selo--aviso">${nome}</span>`;
  }
  return `<span class="situacao sit-${situacao}">${nome}</span>`;
}

const palavrasIgnoradas = ['para', 'como', 'quando', 'qual', 'quais', 'porque', 'mais', 'menos', 'sobre', 'entre',
  'esse', 'essa', 'isso', 'este', 'esta', 'onde', 'tenho', 'muito', 'pouco', 'duvida', 'ajuda', 'preciso', 'alguem',
  'fazer', 'pela', 'pelo', 'numa', 'aula', 'lista', 'exercicio', 'questao'];

let usuarios = [];
let materias = [];
let temas = [];
let turmas = [];
let minhasDuvidas = [];
let duvidasRespondidas = [];

let tipoEscolhido = 1;
let filtroSituacao = 0;
let textoBusca = '';
let respostasAbertas = [];
let idEditando = null;
let idExcluindo = null;
let tempoParecidas = null;

const formulario = document.getElementById('form-duvida');
const campoTurma = document.getElementById('turma');
const campoTema = document.getElementById('tema');
const campoAssunto = document.getElementById('assunto');
const campoDescricao = document.getElementById('descricao');

async function buscarDados(url) {
  const resposta = await fetch(url);
  if (!resposta.ok) {
    const erro = new Error('Erro ' + resposta.status);
    erro.status = resposta.status;
    throw erro;
  }
  return await resposta.json();
}

async function enviarDados(url, metodo, dados) {
  const opcoes = {
    method: metodo,
    headers: { 'Content-Type': 'application/json' }
  };
  if (dados) {
    opcoes.body = JSON.stringify(dados);
  }
  const resposta = await fetch(url, opcoes);
  if (!resposta.ok) {
    const erro = new Error('Erro ' + resposta.status);
    erro.status = resposta.status;
    throw erro;
  }
  return await resposta.json();
}

function protegerTexto(texto) {
  return String(texto)
    .replaceAll('&', '&amp;')
    .replaceAll('<', '&lt;')
    .replaceAll('>', '&gt;')
    .replaceAll('"', '&quot;')
    .replaceAll("'", '&#39;');
}

function tirarAcentos(texto) {
  return texto.normalize('NFD').replace(/[̀-ͯ]/g, '').toLowerCase();
}

function separarPalavras(texto) {
  const lista = tirarAcentos(texto).split(/[^a-z0-9²]+/);
  const resultado = [];
  for (const palavra of lista) {
    if (palavra.length >= 4 && !palavrasIgnoradas.includes(palavra)) {
      resultado.push(palavra);
    }
  }
  return resultado;
}

function doisDigitos(numero) {
  return String(numero).padStart(2, '0');
}

function dataHoraAgora() {
  const d = new Date();
  return d.getFullYear() + '-' + doisDigitos(d.getMonth() + 1) + '-' + doisDigitos(d.getDate()) +
    'T' + doisDigitos(d.getHours()) + ':' + doisDigitos(d.getMinutes()) + ':' + doisDigitos(d.getSeconds());
}

function mostrarDiaMes(dataHora) {
  const ano = dataHora.substring(0, 4);
  const mes = dataHora.substring(5, 7);
  const dia = dataHora.substring(8, 10);
  return `<span title="${protegerTexto(dia + '/' + mes + '/' + ano + ' às ' + dataHora.substring(11, 16))}">${protegerTexto(dia + '/' + mes)}</span>`;
}

function mostrarDataCompleta(dataHora) {
  return dataHora.substring(8, 10) + '/' + dataHora.substring(5, 7) + '/' + dataHora.substring(0, 4) +
    ' às ' + dataHora.substring(11, 16);
}

function monitoriaAberta() {
  const hora = new Date().getHours();
  return hora >= horaAbre && hora < horaFecha;
}

function acharTurma(id) {
  return turmas.find(t => t.id === id);
}

function acharMateria(id) {
  return materias.find(m => m.id === id);
}

function acharTema(id) {
  return temas.find(t => t.id === id);
}

function nomeDoUsuario(id) {
  const usuario = usuarios.find(u => u.id === id);
  if (usuario) {
    return usuario.nome;
  }
  return 'Monitor';
}

function materiaDaTurma(idTurma) {
  const turma = acharTurma(idTurma);
  if (!turma) {
    return null;
  }
  return acharMateria(turma.materiaId);
}

// cor fixa por matéria (cor-mat-1 a 6 = --mat-1 a --mat-6), pela ordem da lista, igual às outras telas
function classeDaMateria(idMateria) {
  const posicao = materias.findIndex(m => m.id === idMateria);
  if (posicao === -1) {
    return '';
  }
  return 'cor-mat-' + ((posicao % 6) + 1);
}

function etiquetaDaTurma(idTurma) {
  const materia = materiaDaTurma(idTurma);
  if (!materia) {
    return '';
  }
  const turma = acharTurma(idTurma);
  return `<span class="etiqueta-mat ${classeDaMateria(materia.id)}" title="${protegerTexto(materia.nome)}, turma ${protegerTexto(turma.identificacao)}">${protegerTexto(materia.sigla)}</span>`;
}

function podeEditar(duvida) {
  return (duvida.situacao === 1 || duvida.situacao === 2) && duvida.respostas.length === 0;
}

function tirarCamposVazios(duvida) {
  const copia = { ...duvida };
  if (copia.turmaId === null || copia.turmaId === undefined) {
    delete copia.turmaId;
  }
  if (copia.temaId === null || copia.temaId === undefined) {
    delete copia.temaId;
  }
  return copia;
}

function mostrarToast(mensagem) {
  document.getElementById('toast-texto').textContent = mensagem;
  bootstrap.Toast.getOrCreateInstance(document.getElementById('toast'), { delay: 4000 }).show();
}

function mostrarErroServidor() {
  const area = document.getElementById('aviso-servidor');
  area.hidden = false;
  area.innerHTML = `
    <div class="alert alert-danger" role="alert">
      <p class="fw-semibold mb-1">Não foi possível falar com o servidor</p>
      <p class="mb-0">Confira se o JSON Server está rodando (npm start, porta 3000) e recarregue a página.</p>
    </div>`;
}

function esconderErroServidor() {
  const area = document.getElementById('aviso-servidor');
  area.hidden = true;
  area.innerHTML = '';
}

// 404 quer dizer que a dúvida foi excluída em outra tela (ex.: no relatório do professor)
async function tratarErro(erro, id) {
  if (erro.status !== 404) {
    mostrarErroServidor();
    return;
  }
  mostrarToast('A dúvida #' + id + ' não existe mais: ela foi excluída.');
  if (idEditando === id) {
    limparFormulario();
  }
  try {
    await carregarDuvidas();
  } catch (erroDaLista) {
    mostrarErroServidor();
  }
}

function mostrarHorario() {
  const caixa = document.getElementById('horario');
  if (monitoriaAberta()) {
    caixa.className = 'alert alert-success mb-3';
    caixa.innerHTML = `
      <p class="fw-semibold mb-1">Monitoria atendendo agora</p>
      <p class="small mb-0">Os monitores atendem das ${horaAbre} h às ${horaFecha} h. Sua dúvida chega para eles assim que você enviar.</p>`;
  } else {
    caixa.className = 'alert alert-warning mb-3';
    caixa.innerHTML = `
      <p class="fw-semibold mb-1">Monitoria fechada agora</p>
      <p class="small mb-0">Os monitores atendem das ${horaAbre} h às ${horaFecha} h. Você pode enviar agora: a dúvida entra na fila e é atendida quando a monitoria abrir.</p>`;
  }
}

function escolherTipo(tipo) {
  tipoEscolhido = tipo;
  const botoes = document.querySelectorAll('#tipo button');
  for (const botao of botoes) {
    const escolhido = Number(botao.dataset.tipo) === tipo;
    botao.setAttribute('aria-pressed', escolhido ? 'true' : 'false');
    botao.classList.toggle('active', escolhido);
  }

  document.getElementById('linha-turma').hidden = tipo === 3;
  document.getElementById('turma-rotulo').textContent = tipo === 1 ? 'Turma *' : 'Turma';

  if (tipo === 3) {
    campoTurma.value = '';
    preencherTemas(null);
  }
  limparErro(campoTurma);
  procurarParecidas();
}

function preencherTurmas() {
  let opcoes = '<option value="">Escolha a turma</option>';
  const minhasTurmas = turmas.filter(turma =>
    acharMateria(turma.materiaId) && turma.usuarios.some(u => u.usuarioId === usuarioLogado && u.situacao === 2)
  );
  minhasTurmas.sort((a, b) => acharMateria(a.materiaId).sigla.localeCompare(acharMateria(b.materiaId).sigla));

  for (const turma of minhasTurmas) {
    const materia = acharMateria(turma.materiaId);
    opcoes += `<option value="${turma.id}">${protegerTexto(materia.sigla)} · ${protegerTexto(materia.nome)}, turma ${protegerTexto(turma.identificacao)}</option>`;
  }
  campoTurma.innerHTML = opcoes;
}

function preencherTemas(idTurma, idTemaEscolhido) {
  const turma = acharTurma(idTurma);
  if (!turma) {
    campoTema.innerHTML = '<option value="">Primeiro a turma</option>';
    campoTema.disabled = true;
    return;
  }

  let opcoes = '<option value="">Sem tema</option>';
  const temasDaMateria = temas.filter(t => t.materiaId === turma.materiaId);
  temasDaMateria.sort((a, b) => a.ordem - b.ordem);
  for (const tema of temasDaMateria) {
    opcoes += `<option value="${tema.id}">${protegerTexto(tema.titulo)}</option>`;
  }
  campoTema.innerHTML = opcoes;
  campoTema.disabled = false;
  campoTema.value = idTemaEscolhido ? String(idTemaEscolhido) : '';
}

function procurarParecidas() {
  clearTimeout(tempoParecidas);
  tempoParecidas = setTimeout(mostrarParecidas, 250);
}

function acharParecidas() {
  const palavrasAssunto = separarPalavras(campoAssunto.value);
  if (palavrasAssunto.length === 0 || idEditando) {
    return [];
  }

  const materiaEscolhida = materiaDaTurma(Number(campoTurma.value));
  const encontradas = [];

  for (const duvida of duvidasRespondidas) {
    if (duvida.autorId === usuarioLogado || duvida.respostas.length === 0) {
      continue;
    }
    if (materiaEscolhida) {
      const materiaDaDuvida = materiaDaTurma(duvida.turmaId);
      if (!materiaDaDuvida || materiaDaDuvida.id !== materiaEscolhida.id) {
        continue;
      }
    }

    const tema = acharTema(duvida.temaId);
    const textoDuvida = separarPalavras(duvida.assunto + ' ' + duvida.descricao + ' ' + (tema ? tema.titulo : ''));
    let pontos = 0;
    for (const palavra of palavrasAssunto) {
      if (textoDuvida.includes(palavra)) {
        pontos++;
      }
    }
    if (pontos > 0) {
      encontradas.push({ duvida: duvida, pontos: pontos });
    }
  }

  encontradas.sort((a, b) => {
    if (b.pontos !== a.pontos) {
      return b.pontos - a.pontos;
    }
    return b.duvida.marcacoesUteis.length - a.duvida.marcacoesUteis.length;
  });

  return encontradas.slice(0, 3).map(item => item.duvida);
}

function mostrarParecidas() {
  const lista = acharParecidas();
  document.getElementById('parecidas').hidden = lista.length === 0;

  let html = '';
  for (const duvida of lista) {
    const resposta = duvida.respostas[duvida.respostas.length - 1];
    const uteis = duvida.marcacoesUteis.length;
    let textoUteis = uteis + ' pessoas acharam útil';
    if (uteis === 0) {
      textoUteis = 'Ninguém marcou como útil ainda';
    } else if (uteis === 1) {
      textoUteis = '1 pessoa achou útil';
    }

    html += `
      <li class="list-group-item px-0 bg-transparent">
        <div class="d-flex align-items-center gap-2">${etiquetaDaTurma(duvida.turmaId)}<span class="fw-semibold">${protegerTexto(duvida.assunto)}</span></div>
        <p class="corpo-menor text-secondary my-2"><b class="text-body">${protegerTexto(nomeDoUsuario(resposta.autorId))}:</b> ${protegerTexto(resposta.texto)}</p>
        <div class="d-flex flex-wrap align-items-center justify-content-between gap-2">
          <span class="legenda text-secondary">${textoUteis}</span>
          <button class="btn btn-outline-primary btn-sm" type="button" data-resolveu="${duvida.id}">Isso resolveu minha dúvida</button>
        </div>
      </li>`;
  }
  document.getElementById('parecidas-lista').innerHTML = html;
}

async function respostaParecidaResolveu(id, botao) {
  const duvida = duvidasRespondidas.find(d => d.id === id);
  botao.disabled = true;
  try {
    const jaMarcou = duvida.marcacoesUteis.some(m => m.usuarioId === usuarioLogado);
    if (!jaMarcou) {
      const novasMarcacoes = [...duvida.marcacoesUteis, { usuarioId: usuarioLogado }];
      await enviarDados('/duvidas/' + id, 'PATCH', { marcacoesUteis: novasMarcacoes });
      duvida.marcacoesUteis = novasMarcacoes;
    }
    limparFormulario();
    mostrarToast('Que bom que resolveu. A dúvida não foi enviada e a resposta ganhou mais um “útil”.');
  } catch (erro) {
    botao.disabled = false;
    await tratarErro(erro, id);
  }
}

function mostrarErro(campo, mensagem) {
  const grupo = campo.parentElement;
  campo.classList.add('is-invalid');
  campo.setAttribute('aria-invalid', 'true');
  let erro = grupo.querySelector('.invalid-feedback');
  if (!erro) {
    erro = document.createElement('div');
    erro.className = 'invalid-feedback d-block';
    grupo.appendChild(erro);
  }
  erro.textContent = mensagem;
}

function limparErro(campo) {
  const grupo = campo.parentElement;
  campo.classList.remove('is-invalid');
  campo.removeAttribute('aria-invalid');
  const erro = grupo.querySelector('.invalid-feedback');
  if (erro) {
    erro.remove();
  }
}

function validarFormulario() {
  limparErro(campoTurma);
  limparErro(campoAssunto);
  limparErro(campoDescricao);

  let primeiroComErro = null;
  const assunto = campoAssunto.value.trim();
  const descricao = campoDescricao.value.trim();

  if (tipoEscolhido === 1 && campoTurma.value === '') {
    mostrarErro(campoTurma, 'Escolha a turma da dúvida. Ela diz quais monitores vão responder.');
    primeiroComErro = primeiroComErro || campoTurma;
  }
  if (assunto.length < 5 || assunto.length > 120) {
    mostrarErro(campoAssunto, 'Escreva um assunto de 5 a 120 letras.');
    primeiroComErro = primeiroComErro || campoAssunto;
  }
  if (descricao.length < 10) {
    mostrarErro(campoDescricao, 'Explique a dúvida em pelo menos 10 letras.');
    primeiroComErro = primeiroComErro || campoDescricao;
  }

  if (primeiroComErro) {
    primeiroComErro.focus();
    return false;
  }
  return true;
}

function lerFormulario() {
  let turmaId = null;
  let temaId = null;
  if (tipoEscolhido !== 3 && campoTurma.value !== '') {
    turmaId = Number(campoTurma.value);
    if (campoTema.value !== '') {
      temaId = Number(campoTema.value);
    }
  }
  return {
    tipo: tipoEscolhido,
    turmaId: turmaId,
    temaId: temaId,
    assunto: campoAssunto.value.trim(),
    descricao: campoDescricao.value.trim()
  };
}

function limparFormulario() {
  formulario.reset();
  document.getElementById('descricao-contagem').textContent = '0';
  preencherTemas(null);
  limparErro(campoTurma);
  limparErro(campoAssunto);
  limparErro(campoDescricao);
  sairDaEdicao();
  escolherTipo(1);
  document.getElementById('parecidas').hidden = true;
}

function editarDuvida(id) {
  const duvida = minhasDuvidas.find(d => d.id === id);
  if (!duvida || !podeEditar(duvida)) {
    return;
  }

  limparFormulario();
  idEditando = id;

  escolherTipo(duvida.tipo);
  campoTurma.value = duvida.turmaId ? String(duvida.turmaId) : '';
  preencherTemas(duvida.turmaId, duvida.temaId);
  campoAssunto.value = duvida.assunto;
  campoDescricao.value = duvida.descricao;
  document.getElementById('descricao-contagem').textContent = duvida.descricao.length;

  document.getElementById('titulo-form').textContent = 'Editar dúvida #' + id;
  document.getElementById('btn-salvar').textContent = 'Salvar alterações';
  document.getElementById('btn-limpar').textContent = 'Cancelar edição';
  document.getElementById('parecidas').hidden = true;

  mostrarTabela();
  document.getElementById('titulo-form').scrollIntoView({ behavior: 'smooth', block: 'start' });
  campoAssunto.focus({ preventScroll: true });
}

function sairDaEdicao() {
  idEditando = null;
  document.getElementById('titulo-form').textContent = 'Nova dúvida';
  document.getElementById('btn-salvar').textContent = 'Enviar dúvida';
  document.getElementById('btn-limpar').textContent = 'Limpar';
  mostrarTabela();
}

async function salvarDuvida(evento) {
  evento.preventDefault();
  if (!validarFormulario()) {
    return;
  }

  const dados = lerFormulario();
  const botao = document.getElementById('btn-salvar');
  botao.disabled = true;

  try {
    if (idEditando) {
      const atual = await buscarDados('/duvidas/' + idEditando);
      if (!podeEditar(atual)) {
        mostrarToast('A dúvida #' + atual.id + ' já foi respondida e não pode mais ser editada.');
      } else {
        const alterada = tirarCamposVazios({ ...atual, ...dados });
        await enviarDados('/duvidas/' + idEditando, 'PUT', alterada);
        mostrarToast('Alterações na dúvida #' + idEditando + ' salvas.');
      }
    } else {
      const aberta = monitoriaAberta();
      const novaDuvida = tirarCamposVazios({
        autorId: usuarioLogado,
        tipo: dados.tipo,
        turmaId: dados.turmaId,
        temaId: dados.temaId,
        assunto: dados.assunto,
        descricao: dados.descricao,
        dataHoraAbertura: dataHoraAgora(),
        situacao: aberta ? 2 : 1,
        resolvida: null,
        respostas: [],
        marcacoesUteis: []
      });
      const criada = await enviarDados('/duvidas', 'POST', novaDuvida);
      if (aberta) {
        mostrarToast('Dúvida #' + criada.id + ' enviada. Os monitores da turma foram avisados.');
      } else {
        mostrarToast('Dúvida #' + criada.id + ' enviada. Ela está na fila e será atendida a partir das ' + horaAbre + ' h.');
      }
    }
    limparFormulario();
    await carregarDuvidas();
  } catch (erro) {
    if (idEditando) {
      await tratarErro(erro, idEditando);
    } else {
      mostrarErroServidor();
    }
  }
  botao.disabled = false;
}

// chip de filtro (duvidas.css): o escolhido fica cheio, com aria-pressed
function botaoFiltro(situacao, nome, quantidade) {
  const escolhido = filtroSituacao === situacao;
  return `<button class="chip" type="button" data-situacao="${situacao}" aria-pressed="${escolhido}">${nome} <span class="chip__conta">${quantidade}</span></button>`;
}

function mostrarFiltros() {
  let html = botaoFiltro(0, 'Todas', minhasDuvidas.length);
  for (let situacao = 1; situacao <= 5; situacao++) {
    const quantidade = minhasDuvidas.filter(d => d.situacao === situacao).length;
    if (quantidade > 0 || situacao === filtroSituacao) {
      html += botaoFiltro(situacao, situacoes[situacao], quantidade);
    }
  }
  document.getElementById('filtro-situacao').innerHTML = html;
}

function duvidasDaTabela() {
  const busca = tirarAcentos(textoBusca.trim());
  const resultado = [];
  for (const duvida of minhasDuvidas) {
    if (filtroSituacao !== 0 && duvida.situacao !== filtroSituacao) {
      continue;
    }
    if (busca !== '') {
      const texto = tirarAcentos(duvida.assunto + ' ' + duvida.descricao);
      if (!texto.includes(busca)) {
        continue;
      }
    }
    resultado.push(duvida);
  }
  return resultado;
}

function linhaDaResposta(duvida) {
  let respostas = '';
  for (const resposta of duvida.respostas) {
    respostas += `
      <div class="resposta mb-3">
        <p class="legenda text-secondary mb-1"><b class="text-body">${protegerTexto(nomeDoUsuario(resposta.autorId))}</b> respondeu em ${protegerTexto(mostrarDataCompleta(resposta.dataHora))}</p>
        <p class="mb-0">${protegerTexto(resposta.texto)}</p>
      </div>`;
  }
  if (respostas === '') {
    respostas = '<p class="corpo-menor text-secondary">Ainda sem resposta.</p>';
  }

  let pergunta = '';
  if (duvida.situacao === 3) {
    pergunta = `
      <div class="d-flex flex-wrap align-items-center justify-content-between gap-2">
        <p class="fw-semibold mb-0">A resposta resolveu sua dúvida?</p>
        <div class="d-flex gap-2">
          <button class="btn btn-primary btn-sm" type="button" data-acao="resolveu" data-id="${duvida.id}">Sim, resolveu</button>
          <button class="btn btn-outline-secondary btn-sm" type="button" data-acao="nao-resolveu" data-id="${duvida.id}">Não resolveu</button>
        </div>
      </div>`;
  } else if (duvida.situacao === 4) {
    pergunta = '<p class="corpo-menor text-secondary mb-0">Você marcou que a resposta resolveu.</p>';
  }

  return `
    <tr class="linha-detalhe" id="detalhe-${duvida.id}">
      <td colspan="5">
        <p class="corpo-menor mb-3"><b>Sua pergunta:</b> ${protegerTexto(duvida.descricao)}</p>
        ${respostas}
        ${pergunta}
      </td>
    </tr>`;
}

function mostrarTabela() {
  const lista = duvidasDaTabela();
  const total = minhasDuvidas.length;

  document.getElementById('contador').textContent = total === 1 ? '1 dúvida' : total + ' dúvidas';
  document.getElementById('tabela-area').hidden = lista.length === 0;
  document.getElementById('vazio').hidden = lista.length !== 0;

  if (total > 0 && lista.length === 0) {
    document.getElementById('vazio-titulo').textContent = 'Nenhuma dúvida com esse filtro';
    document.getElementById('vazio-texto').textContent = 'Troque a situação escolhida ou apague o texto da busca.';
  } else {
    document.getElementById('vazio-titulo').textContent = 'Você ainda não enviou nenhuma dúvida';
    document.getElementById('vazio-texto').textContent = 'Preencha o formulário ao lado. A dúvida aparece aqui com a situação de cada pedido.';
  }

  let html = '';
  for (const duvida of lista) {
    const tema = acharTema(duvida.temaId);
    const assunto = protegerTexto(duvida.assunto);
    const aberta = respostasAbertas.includes(duvida.id);

    let detalhes = '';
    if (duvida.turmaId) {
      detalhes += etiquetaDaTurma(duvida.turmaId);
    }
    // "Dúvida de matéria sobre Árvores AVL": uma frase só, que corre ao lado da etiqueta
    let tipoTema = protegerTexto(tipos[duvida.tipo] || 'Pedido');
    if (tema) {
      tipoTema += ' sobre ' + protegerTexto(tema.titulo);
    }
    detalhes += tipoTema;

    let botoes = '';
    if (podeEditar(duvida)) {
      botoes = `
        <button class="btn btn-outline-secondary btn-sm" type="button" data-acao="editar" data-id="${duvida.id}">Editar</button>
        <button class="btn btn-outline-danger btn-sm" type="button" data-acao="excluir" data-id="${duvida.id}">Excluir</button>`;
    } else {
      const classe = duvida.situacao === 3 ? 'btn btn-primary btn-sm' : 'btn btn-outline-secondary btn-sm';
      botoes = `<button class="${classe}" type="button" data-acao="ver" data-id="${duvida.id}" aria-expanded="${aberta}">${aberta ? 'Fechar' : 'Ver resposta'}</button>`;
    }

    html += `
      <tr${duvida.id === idEditando ? ' class="table-active fw-semibold"' : ''}>
        <td class="text-nowrap text-secondary numero">#${duvida.id}</td>
        <td>${assunto}<span class="d-block duvida__detalhes legenda text-secondary mt-1">${detalhes}</span></td>
        <td>${marcaSituacao(duvida.situacao)}</td>
        <td class="text-nowrap">${mostrarDiaMes(duvida.dataHoraAbertura)}</td>
        <td><div class="d-flex flex-nowrap gap-1 justify-content-end">${botoes}</div></td>
      </tr>`;

    if (aberta) {
      html += linhaDaResposta(duvida);
    }
  }
  document.getElementById('tabela-corpo').innerHTML = html;
}

function abrirOuFecharResposta(id) {
  if (respostasAbertas.includes(id)) {
    respostasAbertas = respostasAbertas.filter(item => item !== id);
  } else {
    respostasAbertas.push(id);
  }
  mostrarTabela();
}

async function responderSeResolveu(id, resolveu, botao) {
  botao.disabled = true;
  try {
    if (resolveu) {
      await enviarDados('/duvidas/' + id, 'PATCH', { situacao: 4, resolvida: true });
      mostrarToast('Dúvida #' + id + ' marcada como resolvida.');
    } else {
      await enviarDados('/duvidas/' + id, 'PATCH', { situacao: 2, resolvida: false });
      mostrarToast('Dúvida #' + id + ' voltou para os monitores com a situação “Aguardando resposta”.');
    }
    await carregarDuvidas();
  } catch (erro) {
    botao.disabled = false;
    await tratarErro(erro, id);
  }
}

function abrirExclusao(id) {
  const duvida = minhasDuvidas.find(d => d.id === id);
  if (!duvida || !podeEditar(duvida)) {
    return;
  }
  idExcluindo = id;
  document.getElementById('modal-texto').textContent = 'A dúvida #' + id + ' “' + duvida.assunto + '” sai da fila dos monitores. Não dá para desfazer.';
  bootstrap.Modal.getOrCreateInstance(document.getElementById('modal-excluir')).show();
}

function fecharExclusao() {
  bootstrap.Modal.getOrCreateInstance(document.getElementById('modal-excluir')).hide();
  idExcluindo = null;
}

async function confirmarExclusao() {
  const id = idExcluindo;
  const botao = document.getElementById('btn-confirmar-exclusao');
  if (!id || botao.disabled) {
    return;
  }
  // desligado até acabar: um segundo clique mandaria outro DELETE para a mesma dúvida
  botao.disabled = true;
  try {
    const atual = await buscarDados('/duvidas/' + id);
    if (!podeEditar(atual)) {
      fecharExclusao();
      mostrarToast('A dúvida #' + id + ' já foi respondida e não pode mais ser excluída.');
      botao.disabled = false;
      await carregarDuvidas();
      return;
    }
    await enviarDados('/duvidas/' + id, 'DELETE');
    if (idEditando === id) {
      limparFormulario();
    }
    fecharExclusao();
    await carregarDuvidas();
    mostrarToast('Dúvida #' + id + ' excluída.');
  } catch (erro) {
    fecharExclusao();
    await tratarErro(erro, id);
  }
  botao.disabled = false;
}

async function carregarDuvidas() {
  minhasDuvidas = await buscarDados('/duvidas?autorId=' + usuarioLogado + '&_sort=id&_order=desc');
  duvidasRespondidas = await buscarDados('/duvidas?situacao=3&situacao=4');
  esconderErroServidor();
  mostrarFiltros();
  mostrarTabela();
}

document.getElementById('tipo').addEventListener('click', evento => {
  const botao = evento.target.closest('button[data-tipo]');
  if (botao) {
    escolherTipo(Number(botao.dataset.tipo));
  }
});

campoTurma.addEventListener('change', () => {
  limparErro(campoTurma);
  preencherTemas(Number(campoTurma.value));
  procurarParecidas();
});

campoAssunto.addEventListener('input', () => {
  limparErro(campoAssunto);
  procurarParecidas();
});

campoDescricao.addEventListener('input', () => {
  limparErro(campoDescricao);
  document.getElementById('descricao-contagem').textContent = campoDescricao.value.length;
});

document.getElementById('parecidas-lista').addEventListener('click', evento => {
  const botao = evento.target.closest('[data-resolveu]');
  if (botao) {
    respostaParecidaResolveu(Number(botao.dataset.resolveu), botao);
  }
});

formulario.addEventListener('submit', salvarDuvida);
document.getElementById('btn-limpar').addEventListener('click', limparFormulario);

document.getElementById('filtro-situacao').addEventListener('click', evento => {
  const chip = evento.target.closest('[data-situacao]');
  if (chip) {
    filtroSituacao = Number(chip.dataset.situacao);
    mostrarFiltros();
    mostrarTabela();
  }
});

document.getElementById('busca').addEventListener('input', evento => {
  textoBusca = evento.target.value;
  mostrarTabela();
});

document.getElementById('tabela-corpo').addEventListener('click', evento => {
  const botao = evento.target.closest('button[data-acao]');
  if (!botao) {
    return;
  }
  const id = Number(botao.dataset.id);
  const acao = botao.dataset.acao;

  if (acao === 'editar') {
    editarDuvida(id);
  } else if (acao === 'excluir') {
    abrirExclusao(id);
  } else if (acao === 'ver') {
    abrirOuFecharResposta(id);
  } else if (acao === 'resolveu') {
    responderSeResolveu(id, true, botao);
  } else if (acao === 'nao-resolveu') {
    responderSeResolveu(id, false, botao);
  }
});

document.getElementById('btn-confirmar-exclusao').addEventListener('click', confirmarExclusao);

document.getElementById('modal-excluir').addEventListener('shown.bs.modal', () => {
  document.getElementById('btn-cancelar-exclusao').focus();
});

document.getElementById('modal-excluir').addEventListener('hidden.bs.modal', () => {
  idExcluindo = null;
});

async function iniciar() {
  mostrarHorario();
  setInterval(mostrarHorario, 30000);
  try {
    usuarios = await buscarDados('/usuarios');
    materias = await buscarDados('/materias');
    temas = await buscarDados('/temas');
    turmas = await buscarDados('/turmas');

    preencherTurmas();
    escolherTipo(1);
    await carregarDuvidas();
  } catch (erro) {
    mostrarErroServidor();
    document.getElementById('tabela-area').hidden = true;
  }
}

// links que só alguns cargos abrem (o relatório da turma é do professor);
// o nome, as iniciais e o Sair do cabeçalho vêm do sessao.js
for (const item of document.querySelectorAll('[data-so-cargos]')) {
  item.hidden = !Sessao.tem(...item.dataset.soCargos.split(' '));
}

if (Sessao.liberada) {
  iniciar();
}
