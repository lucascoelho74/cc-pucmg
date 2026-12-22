// Hub de Estudos - Consulta de horários da monitoria (grade semanal e atendimento aberto)
// Só apresenta os horários. Eles são cadastrados na tela cadastro-horarios.html (Sprint 1).
// Os dados vêm do JSON Server (codigo/db/db.json). Para rodar: npm start, na raiz do repositório.
// Quem está logado vem do login comum da equipe (assets/js/sessao.js).

const URL_API = '';

const ROLE_ALUNO = 1;
const ROLE_MONITOR = 2;
const ROLE_PROFESSOR = 3;
const VINCULO_ATIVO = 2;

// a grade vai das 08h às 22h
const HORA_INICIAL = 8;
const HORA_FINAL = 22;

// dia_semana segue o esquema da equipe: 1 domingo, 2 segunda ... 7 sábado
const nomesDias = ['', 'Domingo', 'Segunda-feira', 'Terça-feira', 'Quarta-feira',
  'Quinta-feira', 'Sexta-feira', 'Sábado'];
const siglasDias = ['', 'dom', 'seg', 'ter', 'qua', 'qui', 'sex', 'sáb'];
const cabecalhosDias = ['', 'Dom', 'Seg', 'Ter', 'Qua', 'Qui', 'Sex', 'Sáb'];
const diasDaGrade = [2, 3, 4, 5, 6, 7];

let usuarios = [];
let turmas = [];
let materias = [];
let horarios = [];

let usuario = null;          // usuário logado
let minhasTurmas = [];       // turmas em que o usuário tem vínculo ativo (adm: todas)
let modo = 'grade';
let materiasLigadas = null;  // null = todas
let escolhidoId = null;

// "?agora=2026-10-21T18:40" fixa a data e a hora da tela (útil para testar);
// sem ele a tela usa o relógio do computador
const parametros = new URLSearchParams(location.search);
const inicioReal = Date.now();
const inicioFixo = parametros.get('agora') ? new Date(parametros.get('agora')) : null;


// ===== Funções de apoio =====

function agora() {
  if (inicioFixo && !isNaN(inicioFixo)) return new Date(inicioFixo.getTime() + (Date.now() - inicioReal));
  return new Date();
}

// Date.getDay() começa em 0 (domingo); o esquema começa em 1
function diaSemanaDe(data) {
  return data.getDay() + 1;
}

function emMinutos(hora) {
  const partes = hora.split(':');
  return Number(partes[0]) * 60 + Number(partes[1]);
}

function duasCasas(n) {
  return n < 10 ? '0' + n : String(n);
}

function formatarDuracao(minutos) {
  if (minutos >= 24 * 60) {
    const dias = Math.floor(minutos / (24 * 60));
    const horas = Math.floor((minutos % (24 * 60)) / 60);
    return `${dias} dia${dias > 1 ? 's' : ''}${horas > 0 ? ' e ' + horas + 'h' : ''}`;
  }
  const h = Math.floor(minutos / 60);
  const m = minutos % 60;
  if (h === 0) return `${m} min`;
  return m === 0 ? `${h}h` : `${h}h${duasCasas(m)}`;
}

function formatarDataCurta(data) {
  return `${duasCasas(data.getDate())}/${duasCasas(data.getMonth() + 1)}`;
}

function dataISO(data) {
  return `${data.getFullYear()}-${duasCasas(data.getMonth() + 1)}-${duasCasas(data.getDate())}`;
}

function buscarTurma(id) {
  return turmas.find(t => t.id == id);
}

function materiaDaTurma(turmaId) {
  const turma = buscarTurma(turmaId);
  return turma ? materias.find(m => m.id == turma.materiaId) : null;
}

function siglaDaTurma(turmaId) {
  const materia = materiaDaTurma(turmaId);
  return materia ? materia.sigla : '?';
}

function nomeDaTurma(turmaId) {
  const turma = buscarTurma(turmaId);
  return turma ? `${siglaDaTurma(turmaId)}, turma ${turma.identificacao}` : '?';
}

function nomeDoUsuario(id) {
  const pessoa = usuarios.find(u => u.id == id);
  return pessoa ? pessoa.nome : '?';
}

// cor da matéria: a mesma ordem das outras telas da equipe (--mat-1 ... --mat-6)
function corDaMateria(materiaId) {
  const posicao = materias.findIndex(m => m.id == materiaId);
  return `var(--mat-${(posicao % 6) + 1})`;
}

function escapar(texto) {
  const div = document.createElement('div');
  div.textContent = texto;
  return div.innerHTML;
}

function vinculoAtivo(turma, usuarioId) {
  return turma.usuarios.find(v => v.usuarioId == usuarioId && v.situacao === VINCULO_ATIVO);
}

// o cargo mais alto que a pessoa tem nas turmas (aluno < monitor < professor); adm conta como professor
function cargoDoUsuario() {
  if (Sessao.tem('adm')) return ROLE_PROFESSOR;
  let cargo = ROLE_ALUNO;
  for (const turma of minhasTurmas) {
    const vinculo = vinculoAtivo(turma, usuario.id);
    if (vinculo && vinculo.roleId > cargo) cargo = vinculo.roleId;
  }
  return cargo;
}

function horarioEhMeu(horario) {
  return horario.usuarioId == usuario.id;
}

function mostrarErroServidor() {
  const aviso = document.getElementById('aviso-servidor');
  aviso.innerHTML = `<div class="alert alert-danger mb-0" role="alert">
      <p class="fw-semibold mb-1">Não foi possível acessar o servidor</p>
      <p class="mb-0">Rode <code>npm start</code> na raiz do projeto e abra
      http://localhost:3000/modulos/horarios/consulta-horarios.html</p>
    </div>`;
  aviso.hidden = false;
}

function horariosVisiveis() {
  return horarios.filter(h => {
    const materia = materiaDaTurma(h.turmaId);
    return materiasLigadas === null || (materia && materiasLigadas.includes(materia.id));
  });
}

function ordenar(lista) {
  return lista.sort((a, b) => a.dia_semana - b.dia_semana || emMinutos(a.hora_inicio) - emMinutos(b.hora_inicio));
}

// próxima data (a partir de "data") em que o horário acontece; se já começou hoje e ainda
// não acabou, é hoje mesmo
function proximaOcorrencia(horario, data) {
  const resultado = new Date(data.getFullYear(), data.getMonth(), data.getDate());
  let dias = (horario.dia_semana - diaSemanaDe(data) + 7) % 7;
  const minutosAgora = data.getHours() * 60 + data.getMinutes();
  if (dias === 0 && minutosAgora >= emMinutos(horario.hora_fim)) dias = 7;
  resultado.setDate(resultado.getDate() + dias);
  const partes = horario.hora_inicio.split(':');
  resultado.setHours(Number(partes[0]), Number(partes[1]));
  return resultado;
}

function estaAbertoAgora(horario, data) {
  const minutos = data.getHours() * 60 + data.getMinutes();
  return horario.dia_semana === diaSemanaDe(data) &&
    minutos >= emMinutos(horario.hora_inicio) && minutos < emMinutos(horario.hora_fim);
}


// ===== Leitura dos dados (JSON Server) =====

async function buscar(caminho) {
  const resposta = await fetch(URL_API + caminho);
  if (!resposta.ok) throw new Error('Erro ' + resposta.status);
  return resposta.json();
}

// busca só os horários das turmas escolhidas (e do dia, se houver filtro)
async function carregarHorarios() {
  const turmaEscolhida = document.getElementById('filtro-turma').value;
  const dia = document.getElementById('filtro-dia').value;

  const ids = turmaEscolhida === 'todas' ? minhasTurmas.map(t => t.id) : [turmaEscolhida];
  if (ids.length === 0) {
    horarios = [];
  } else {
    let consulta = ids.map(id => 'turmaId=' + id).join('&');
    if (dia !== 'todos') consulta += '&dia_semana=' + dia;
    horarios = ordenar(await buscar('/horariosAtendimento?' + consulta));
  }
  if (!horarios.some(h => h.id == escolhidoId)) escolhidoId = null;
  desenharTudo();
}


// ===== Usuário logado =====

// a sessão do login comum diz quem é; as turmas vêm do banco (vínculos ativos em turmas.usuarios)
function lerUsuarioLogado() {
  const sessao = Sessao.usuario();
  usuario = usuarios.find(u => u.id == sessao.id) || { id: sessao.id, nome: sessao.nome };
  minhasTurmas = Sessao.tem('adm') ? turmas : turmas.filter(t => vinculoAtivo(t, usuario.id));
  // monitor e professor também cadastram horários (tela da Sprint 1)
  document.getElementById('link-cadastro').hidden = !Sessao.tem('monitor', 'professor');
}

function montarFiltroDeTurmas() {
  const select = document.getElementById('filtro-turma');
  const cargo = cargoDoUsuario();
  const rotulo = Sessao.tem('adm') ? 'Todas as turmas'
    : cargo === ROLE_PROFESSOR ? 'Todas as turmas que ministro' : 'Todas as minhas turmas';
  let opcoes = `<option value="todas">${rotulo} (${minhasTurmas.length})</option>`;
  for (const turma of minhasTurmas) {
    const vinculo = vinculoAtivo(turma, usuario.id);
    const papel = vinculo ? vinculo.roleId : null;
    const marca = papel === ROLE_MONITOR ? ' (você monitora)' : papel === ROLE_PROFESSOR ? ' (você ministra)' : '';
    opcoes += `<option value="${turma.id}">${escapar(nomeDaTurma(turma.id))}${marca}</option>`;
  }
  select.innerHTML = opcoes;

  const intro = document.getElementById('intro');
  if (cargo === ROLE_MONITOR) {
    intro.textContent = 'Quando e onde os monitores das suas turmas atendem. Os seus horários aparecem marcados como "Meu horário".';
  } else if (Sessao.tem('adm')) {
    intro.textContent = 'Como adm, você vê as turmas do curso inteiro. O atendimento aberto agora aparece em destaque.';
  } else if (cargo === ROLE_PROFESSOR) {
    intro.textContent = 'Os monitores das suas turmas e quando cada um atende. O atendimento aberto agora aparece em destaque.';
  }
}


// ===== Desenho da tela =====

function desenharTudo() {
  const visiveis = horariosVisiveis();
  document.getElementById('vazio').hidden = visiveis.length > 0;
  if (minhasTurmas.length === 0) {
    document.getElementById('vazio-titulo').textContent = 'Você ainda não está em nenhuma turma';
    document.getElementById('vazio-texto').textContent = 'Os horários aparecem aqui quando você tiver vínculo ativo com uma turma.';
  }
  document.getElementById('grade').hidden = modo !== 'grade' || visiveis.length === 0;
  document.getElementById('lista').hidden = modo !== 'lista' || visiveis.length === 0;
  document.getElementById('titulo-horarios').textContent = modo === 'grade' ? 'Grade semanal' : 'Lista de horários';

  desenharGrade(visiveis);
  desenharLista(visiveis);
  desenharChips();
  desenharEscolhido();
  atualizarRelogio();
}

function desenharGrade(lista) {
  const grade = document.getElementById('grade');
  const hoje = diaSemanaDe(agora());

  let html = '<div></div>';
  for (const dia of diasDaGrade) {
    const ehHoje = dia === hoje;
    html += `<div class="grade__cab${ehHoje ? ' grade__cab--hoje' : ''}"><span>${cabecalhosDias[dia]}${ehHoje ? ', hoje' : ''}</span></div>`;
  }

  html += '<div class="grade__horas">';
  for (let h = HORA_INICIAL; h <= HORA_FINAL; h += 2) {
    html += `<span class="grade__hora" style="top: calc(${h - HORA_INICIAL} * var(--hora))">${duasCasas(h)}h</span>`;
  }
  html += '</div>';

  for (const dia of diasDaGrade) {
    html += `<div class="grade__dia${dia === hoje ? ' grade__dia--hoje' : ''}" data-dia="${dia}">`;
    for (const horario of lista.filter(h => h.dia_semana === dia)) {
      const topo = (emMinutos(horario.hora_inicio) - HORA_INICIAL * 60) / 60;
      const altura = (emMinutos(horario.hora_fim) - emMinutos(horario.hora_inicio)) / 60;
      const materia = materiaDaTurma(horario.turmaId);
      const classes = ['bloco'];
      if (horarioEhMeu(horario)) classes.push('bloco--meu');
      html += `<button type="button" class="${classes.join(' ')}" data-id="${horario.id}" data-materia="${materia ? materia.id : ''}"
          aria-pressed="${horario.id == escolhidoId}"
          style="top: calc(${topo} * var(--hora)); height: calc(${altura} * var(--hora) - 2px); --cor-mat: ${horarioEhMeu(horario) ? 'var(--acao)' : corDaMateria(materia && materia.id)}"
          title="${escapar(nomeDaTurma(horario.turmaId))}, com ${escapar(nomeDoUsuario(horario.usuarioId))}">
          <span class="bloco__hora">${horario.hora_inicio}–${horario.hora_fim}</span>
          <span class="bloco__info">${escapar(siglaDaTurma(horario.turmaId))}, ${horarioEhMeu(horario) ? 'Meu horário' : escapar(nomeDoUsuario(horario.usuarioId).split(' ')[0])}</span>
        </button>`;
    }
    html += '</div>';
  }
  grade.innerHTML = html;
}

function desenharLista(lista) {
  const corpo = document.getElementById('lista-corpo');
  corpo.innerHTML = lista.map(h => `
    <tr data-id="${h.id}" class="${h.id == escolhidoId ? 'linha--escolhida' : ''}">
      <td>${nomesDias[h.dia_semana]}</td>
      <td class="lista__hora">${h.hora_inicio}–${h.hora_fim}</td>
      <td>${escapar(nomeDaTurma(h.turmaId))}<span class="lista__sub">${escapar(materiaDaTurma(h.turmaId) ? materiaDaTurma(h.turmaId).nome : '')}</span></td>
      <td>${escapar(nomeDoUsuario(h.usuarioId))}${horarioEhMeu(h) ? ' <span class="lista__sub">Meu horário</span>' : ''}</td>
      <td>${escapar(h.local || '-')}</td>
    </tr>`).join('');
}

// um chip por matéria das turmas do usuário
function desenharChips() {
  const ids = [];
  minhasTurmas.forEach(t => { if (!ids.includes(t.materiaId)) ids.push(t.materiaId); });
  const doUsuario = materias.filter(m => ids.includes(m.id));

  let html = `<button type="button" class="chip" data-materia="todas" aria-pressed="${materiasLigadas === null}">Todas</button>`;
  for (const materia of doUsuario) {
    const ligada = materiasLigadas === null ? false : materiasLigadas.includes(materia.id);
    html += `<button type="button" class="chip" data-materia="${materia.id}" aria-pressed="${ligada}">
        <span class="chip__ponto" style="--cor-mat: ${corDaMateria(materia.id)}"></span>${escapar(materia.sigla)}</button>`;
  }
  document.getElementById('chips').innerHTML = html;
}

function desenharEscolhido() {
  const area = document.getElementById('escolhido');
  const horario = horarios.find(h => h.id == escolhidoId);
  if (!horario) {
    area.innerHTML = '<p class="painel__ajuda">Clique em um horário da grade ou da lista para ver os detalhes.</p>';
    return;
  }

  // as três próximas datas em que esse atendimento acontece
  const datas = [];
  let data = proximaOcorrencia(horario, agora());
  for (let i = 0; i < 3; i++) {
    datas.push(new Date(data));
    data.setDate(data.getDate() + 7);
  }

  const meu = horarioEhMeu(horario);
  // a dúvida vai pela tela de dúvidas da equipe (Arthur); o turmaId fica no endereço para quando ela passar a ler
  const acao = meu
    ? '<p class="escolhido__texto"><b>Este horário é seu.</b></p>'
    : `<a class="btn btn-primary" href="../duvidas/cadastro-duvidas.html?turmaId=${horario.turmaId}">Mandar dúvida ao monitor</a>`;
  area.innerHTML = `
    <p class="escolhido__titulo">${escapar(nomeDaTurma(horario.turmaId))}, com ${escapar(nomeDoUsuario(horario.usuarioId))}</p>
    <p class="escolhido__texto">${nomesDias[horario.dia_semana]}, das ${horario.hora_inicio} às ${horario.hora_fim}, ${escapar(horario.local || 'local a definir')}</p>
    <p class="escolhido__texto">Próximas datas: ${datas.map(d => `<time datetime="${dataISO(d)}">${formatarDataCurta(d)}</time>`).join(', ')}.</p>
    ${acao}`;
}

// partes que dependem da hora: atendimento aberto, próximos e a linha vermelha
function atualizarRelogio() {
  const momento = agora();
  const lista = horariosVisiveis();

  document.getElementById('agora-texto').textContent =
    `${nomesDias[diaSemanaDe(momento)]}, ${formatarDataCurta(momento)}, ${duasCasas(momento.getHours())}:${duasCasas(momento.getMinutes())}`;

  // linha vermelha da hora atual
  document.querySelectorAll('.grade__agora').forEach(l => l.remove());
  const minutos = momento.getHours() * 60 + momento.getMinutes();
  const colunaHoje = document.querySelector(`.grade__dia[data-dia="${diaSemanaDe(momento)}"]`);
  if (colunaHoje && minutos >= HORA_INICIAL * 60 && minutos <= HORA_FINAL * 60) {
    const linha = document.createElement('div');
    linha.className = 'grade__agora';
    linha.style.top = `calc(${(minutos - HORA_INICIAL * 60) / 60} * var(--hora))`;
    colunaHoje.appendChild(linha);
  }

  // atendimento aberto agora
  const abertos = lista.filter(h => estaAbertoAgora(h, momento));
  document.querySelectorAll('.bloco').forEach(b => b.classList.toggle('bloco--aberto', abertos.some(h => h.id == b.dataset.id)));

  const futuros = lista
    .filter(h => !estaAbertoAgora(h, momento))
    .map(h => ({ horario: h, quando: proximaOcorrencia(h, momento) }))
    .sort((a, b) => a.quando - b.quando);

  const cartao = document.getElementById('aberto');
  if (abertos.length > 0) {
    const h = abertos[0];
    const faltam = emMinutos(h.hora_fim) - minutos;
    cartao.className = 'caixa painel aberto';
    cartao.innerHTML = `
      <span class="selo selo--aberto">Atendimento aberto agora</span>
      <p class="aberto__titulo">${escapar(siglaDaTurma(h.turmaId))}, com ${escapar(nomeDoUsuario(h.usuarioId))}</p>
      <p class="aberto__texto">Hoje, das ${h.hora_inicio} às ${h.hora_fim}, ${escapar(h.local || 'local a definir')}</p>
      <p class="aberto__texto">Fecha em ${formatarDuracao(faltam)}.${abertos.length > 1 ? ` Há mais ${abertos.length - 1} ${abertos.length === 2 ? 'aberto' : 'abertos'}.` : ''}</p>`;
  } else if (futuros.length > 0) {
    const p = futuros[0];
    const faltam = Math.round((p.quando - momento) / 60000);
    cartao.className = 'caixa painel aberto aberto--fechado';
    cartao.innerHTML = `
      <p class="aberto__aviso">Nenhum atendimento aberto agora.</p>
      <p class="aberto__titulo">Próximo: ${escapar(siglaDaTurma(p.horario.turmaId))}, com ${escapar(nomeDoUsuario(p.horario.usuarioId))}</p>
      <p class="aberto__texto">${nomesDias[p.horario.dia_semana]}, das ${p.horario.hora_inicio} às ${p.horario.hora_fim}, ${escapar(p.horario.local || 'local a definir')}</p>
      <p class="aberto__texto">Abre em ${formatarDuracao(faltam)}</p>`;
  } else {
    cartao.className = 'caixa painel aberto aberto--fechado';
    cartao.innerHTML = '<p class="aberto__aviso">Nenhum atendimento aberto agora.</p><p class="aberto__texto">Não há horários para os filtros escolhidos.</p>';
  }

  // próximos atendimentos: os três seguintes, na ordem em que vão acontecer
  const proximos = futuros.slice(0, 3);
  document.getElementById('proximos').innerHTML = proximos.length === 0
    ? '<li><span></span><span>Nenhum atendimento nos filtros escolhidos.</span></li>'
    : proximos.map(p => `
      <li><b>${siglasDias[p.horario.dia_semana]} ${p.horario.hora_inicio}</b>
        <span>${escapar(siglaDaTurma(p.horario.turmaId))} com ${escapar(nomeDoUsuario(p.horario.usuarioId))}, ${escapar(p.horario.local || 'local a definir')}</span></li>`).join('');
}


// ===== Eventos =====

function escolher(id) {
  escolhidoId = Number(id);
  desenharTudo();
}

function configurarEventos() {
  document.getElementById('filtro-turma').addEventListener('change', () => carregarHorarios().catch(mostrarErroServidor));
  document.getElementById('filtro-dia').addEventListener('change', () => carregarHorarios().catch(mostrarErroServidor));

  document.getElementById('ver-grade').addEventListener('click', () => trocarModo('grade'));
  document.getElementById('ver-lista').addEventListener('click', () => trocarModo('lista'));

  const grade = document.getElementById('grade');
  grade.addEventListener('click', e => {
    const bloco = e.target.closest('.bloco');
    if (bloco) escolher(bloco.dataset.id);
  });
  // ao passar o mouse num bloco, os horários da mesma matéria ficam destacados
  grade.addEventListener('mouseover', e => {
    const bloco = e.target.closest('.bloco');
    grade.classList.toggle('grade--destacando', !!bloco);
    document.querySelectorAll('.bloco').forEach(b => b.classList.toggle('bloco--par', !!bloco && b.dataset.materia === bloco.dataset.materia));
  });
  grade.addEventListener('mouseleave', () => {
    grade.classList.remove('grade--destacando');
    document.querySelectorAll('.bloco--par').forEach(b => b.classList.remove('bloco--par'));
  });

  document.getElementById('lista-corpo').addEventListener('click', e => {
    const linha = e.target.closest('tr');
    if (linha) escolher(linha.dataset.id);
  });

  document.getElementById('chips').addEventListener('click', e => {
    const chip = e.target.closest('.chip');
    if (!chip) return;
    if (chip.dataset.materia === 'todas') {
      materiasLigadas = null;
    } else {
      const id = Number(chip.dataset.materia);
      if (materiasLigadas === null) materiasLigadas = [];
      materiasLigadas = materiasLigadas.includes(id) ? materiasLigadas.filter(m => m !== id) : [...materiasLigadas, id];
      if (materiasLigadas.length === 0) materiasLigadas = null;
    }
    desenharTudo();
  });
}

function trocarModo(novo) {
  modo = novo;
  const grade = document.getElementById('ver-grade');
  const lista = document.getElementById('ver-lista');
  grade.setAttribute('aria-pressed', modo === 'grade');
  lista.setAttribute('aria-pressed', modo === 'lista');
  grade.classList.toggle('active', modo === 'grade');
  lista.classList.toggle('active', modo === 'lista');
  desenharTudo();
}


// ===== Início =====

async function iniciar() {
  configurarEventos();
  try {
    [usuarios, turmas, materias] = await Promise.all([buscar('/usuarios'), buscar('/turmas'), buscar('/materias')]);
    lerUsuarioLogado();
    montarFiltroDeTurmas();
    // no celular a tela começa na lista, que é mais fácil de ler
    if (window.matchMedia('(max-width: 640px)').matches) trocarModo('lista');
    await carregarHorarios();
  } catch (erro) {
    mostrarErroServidor();
    return;
  }
  // o atendimento aberto, os próximos e a linha da hora se atualizam sozinhos a cada minuto
  setInterval(atualizarRelogio, 60000);
}

// sem login, o sessao.js leva para a tela de login e a página não carrega nada
if (Sessao.liberada) window.addEventListener('load', iniciar);
