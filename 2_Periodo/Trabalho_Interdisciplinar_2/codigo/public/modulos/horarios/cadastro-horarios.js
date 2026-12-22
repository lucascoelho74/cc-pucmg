// Hub de Estudos - Cadastro de horários de atendimento da monitoria
// Os dados ficam no JSON Server (codigo/db/db.json). Para rodar: npm start, na raiz do repositório.
// Os endereços abaixo são relativos ("/horariosAtendimento"): a página e a API saem do mesmo servidor.

const URL_API = '';

// desde a Sprint 2, quem usa a tela vem do login comum da equipe (assets/js/sessao.js).
// Em cada turma: monitor cadastra só os próprios horários; professor, os de qualquer monitor da turma; adm, todos.
const USUARIO_ATUAL = Sessao.usuario()?.id;

const ROLE_MONITOR = 2;
const VINCULO_ATIVO = 2;
const HORA_MINIMA = '08:00';
const HORA_MAXIMA = '22:00';

// dia_semana segue o esquema da equipe: 1 domingo, 2 segunda ... 7 sábado
const nomesDias = ['', 'Domingo', 'Segunda-feira', 'Terça-feira', 'Quarta-feira',
  'Quinta-feira', 'Sexta-feira', 'Sábado'];
const diasDaGrade = [2, 3, 4, 5, 6, 7];
const nomesTurnos = { 1: 'manhã', 2: 'tarde', 3: 'noite' };

let monitores = [];
let turmas = [];
let materias = [];
let horarios = [];
let filtro = 'todos';
let idParaExcluir = null;


// ===== Funções de apoio =====

function buscarTurma(id) {
  return turmas.find(t => t.id == id);
}

function nomeDaTurma(id) {
  const turma = buscarTurma(id);
  if (!turma) return '?';
  const materia = materias.find(m => m.id == turma.materiaId);
  const sigla = materia ? materia.sigla : '?';
  return `${sigla}, turma ${turma.identificacao} (${nomesTurnos[turma.turno]})`;
}

function nomeDoMonitor(id) {
  const monitor = monitores.find(m => m.id == id);
  return monitor ? monitor.nome : '?';
}

// a pessoa é monitora da turma quando tem o vínculo ativo com o cargo monitor (turmas.usuarios[])
function ehMonitorDaTurma(usuarioId, turma) {
  return turma.usuarios.some(v => v.usuarioId == usuarioId && v.roleId === ROLE_MONITOR && v.situacao === VINCULO_ATIVO);
}

// quem está logado pode cadastrar horário desse monitor nessa turma? (o cargo vale por turma)
function podeCadastrarPara(usuarioId, turma) {
  if (Sessao.tem('adm')) return true;
  const cargo = Sessao.cargoNaTurma(turma.id);
  return cargo === 'professor' || (cargo === 'monitor' && usuarioId == USUARIO_ATUAL);
}

function turmasDoMonitor(usuarioId) {
  return turmas.filter(t => ehMonitorDaTurma(usuarioId, t) && podeCadastrarPara(usuarioId, t));
}

function podeEditar(horario) {
  const turma = buscarTurma(horario.turmaId);
  return !!turma && podeCadastrarPara(horario.usuarioId, turma);
}

// evita que o texto digitado vire HTML na tela
function escapar(texto) {
  const div = document.createElement('div');
  div.textContent = texto;
  return div.innerHTML;
}

// toast do Bootstrap sem o JS dele, como nas outras telas da equipe: o .show mostra, e some sozinho
function mostrarToast(mensagem) {
  const toast = document.getElementById('toast');
  toast.querySelector('.toast-body').textContent = mensagem;
  toast.classList.add('show');
  clearTimeout(mostrarToast.tempo);
  mostrarToast.tempo = setTimeout(() => toast.classList.remove('show'), 3500);
}

const ICONE_ERRO = '<svg class="ic ic--16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="12" cy="12" r="9"/><path d="M12 8v5"/><path d="M12 16.5v.01"/></svg>';
const camposComErro = ['turma', 'dia-semana', 'hora-inicio', 'hora-fim'];

// erro no padrão do Bootstrap: .is-invalid no campo e .invalid-feedback embaixo dele
function mostrarErro(idCampo, mensagem) {
  const campo = document.getElementById(idCampo);
  const grupo = campo.closest('.campo-grupo');
  campo.classList.add('is-invalid');
  campo.setAttribute('aria-invalid', 'true');
  let erro = grupo.querySelector('.invalid-feedback');
  if (!erro) {
    erro = document.createElement('div');
    erro.className = 'invalid-feedback d-flex align-items-center gap-1';
    erro.id = idCampo + '-erro';
    grupo.appendChild(erro);
  }
  erro.innerHTML = `${ICONE_ERRO} ${escapar(mensagem)}`;
  campo.setAttribute('aria-describedby', erro.id);
}

function limparErros() {
  camposComErro.forEach(idCampo => {
    const campo = document.getElementById(idCampo);
    campo.classList.remove('is-invalid');
    campo.removeAttribute('aria-invalid');
    campo.removeAttribute('aria-describedby');
    const erro = campo.closest('.campo-grupo').querySelector('.invalid-feedback');
    if (erro) erro.remove();
  });
}

function avisoServidor() {
  const aviso = document.getElementById('aviso-servidor');
  aviso.innerHTML = `<div class="alert alert-danger mb-0" role="alert">
      <p class="fw-semibold mb-1">Não foi possível acessar o servidor</p>
      <p class="mb-0">Rode <code>npm start</code> na raiz do projeto e abra
      http://localhost:3000/modulos/horarios/cadastro-horarios.html</p>
    </div>`;
  aviso.hidden = false;
}

// horários na ordem: dia da semana e depois hora inicial
function ordenar(lista) {
  return lista.sort((a, b) => {
    if (a.dia_semana !== b.dia_semana) return a.dia_semana - b.dia_semana;
    return a.hora_inicio > b.hora_inicio ? 1 : -1;
  });
}

function horariosFiltrados() {
  return ordenar(horarios.filter(h => podeEditar(h) && (filtro === 'todos' || h.usuarioId == filtro)));
}


// ===== Comunicação com o JSON Server =====

// carrega as tabelas de apoio (usuários, turmas e matérias) e depois os horários
function carregarDados() {
  Promise.all([
    fetch(URL_API + '/usuarios').then(r => r.json()),
    fetch(URL_API + '/turmas').then(r => r.json()),
    fetch(URL_API + '/materias').then(r => r.json())
  ])
    .then(([usuarios, listaTurmas, listaMaterias]) => {
      turmas = listaTurmas;
      materias = listaMaterias;
      // só entra na lista quem é monitor de pelo menos uma turma que a pessoa logada gerencia
      monitores = usuarios.filter(u => turmasDoMonitor(u.id).length > 0);
      montarSelects();
      carregarHorarios();
    })
    .catch(erro => {
      console.log(erro);
      avisoServidor();
      document.getElementById('tabela-area').hidden = true;
    });
}

// READ - busca todos os horários e redesenha a tela
function carregarHorarios() {
  fetch(URL_API + '/horariosAtendimento')
    .then(resposta => resposta.json())
    .then(dados => {
      horarios = dados;
      montarGrade();
      montarLista();
    });
}

// CREATE
function incluirHorario(horario) {
  fetch(URL_API + '/horariosAtendimento', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(horario)
  })
    .then(resposta => resposta.json())
    .then(() => {
      limparFormulario();
      mostrarToast('Horário cadastrado!');
      carregarHorarios();
    });
}

// UPDATE
function alterarHorario(id, horario) {
  fetch(URL_API + '/horariosAtendimento/' + id, {
    method: 'PUT',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(horario)
  })
    .then(resposta => resposta.json())
    .then(() => {
      limparFormulario();
      mostrarToast('Horário alterado!');
      carregarHorarios();
    });
}

// DELETE (chamado depois da confirmação no modal)
function excluirHorario(id) {
  fetch(URL_API + '/horariosAtendimento/' + id, { method: 'DELETE' })
    .then(() => {
      fecharModal();
      limparFormulario();
      mostrarToast('Horário excluído!');
      carregarHorarios();
    });
}


// ===== Montagem da tela =====

function montarSelects() {
  let opcoesMonitor = '';
  let opcoesFiltro = '<option value="todos">Todos os monitores</option>';
  monitores.forEach(m => {
    opcoesMonitor += `<option value="${m.id}">${escapar(m.nome)}</option>`;
    opcoesFiltro += `<option value="${m.id}">${escapar(m.nome)}</option>`;
  });
  document.getElementById('monitor').innerHTML = opcoesMonitor;
  document.getElementById('filtro-monitor').innerHTML = opcoesFiltro;
  selecionarUsuarioAtual();
  montarTurmas();
}

// o formulário começa com quem está usando a tela, se a pessoa for monitora
function selecionarUsuarioAtual() {
  if (monitores.some(m => m.id === USUARIO_ATUAL)) {
    document.getElementById('monitor').value = USUARIO_ATUAL;
  }
}

// a lista de turmas muda conforme o monitor escolhido
function montarTurmas() {
  const usuarioId = document.getElementById('monitor').value;
  let opcoes = '';
  turmasDoMonitor(usuarioId).forEach(t => {
    opcoes += `<option value="${t.id}">${escapar(nomeDaTurma(t.id))}</option>`;
  });
  document.getElementById('turma').innerHTML = opcoes;
}

function montarGrade() {
  const selecionado = document.getElementById('horario-id').value;
  const lista = horariosFiltrados();
  let html = '';

  diasDaGrade.forEach(dia => {
    let blocos = '';
    lista.filter(h => h.dia_semana === dia).forEach(h => {
      blocos += `<button class="bloco-horario" type="button" aria-pressed="${h.id == selecionado}" onclick="editarHorario('${h.id}')">
                   <span class="bloco-horario__hora">${h.hora_inicio}–${h.hora_fim}</span>
                   <span class="bloco-horario__quem">${escapar(nomeDoMonitor(h.usuarioId))}</span>
                   <span class="bloco-horario__turma">${escapar(nomeDaTurma(h.turmaId))}</span>
                 </button>`;
    });
    if (blocos === '') {
      blocos = '<p class="grade-semana__vazio">sem horário</p>';
    }
    html += `<div class="grade-semana__dia">
               <p class="grade-semana__nome">${nomesDias[dia]}</p>
               ${blocos}
             </div>`;
  });

  document.getElementById('grade').innerHTML = html;
}

function montarLista() {
  const selecionado = document.getElementById('horario-id').value;
  const lista = horariosFiltrados();
  let html = '';

  lista.forEach(h => {
    const classe = h.id == selecionado ? 'linha--editando' : '';
    html += `<tr class="${classe}">
               <td>${escapar(nomeDoMonitor(h.usuarioId))}</td>
               <td>${escapar(nomeDaTurma(h.turmaId))}</td>
               <td>${nomesDias[h.dia_semana]}</td>
               <td class="lista__hora">${h.hora_inicio}–${h.hora_fim}</td>
               <td>${h.local ? escapar(h.local) : '<span class="lista__sub">não informado</span>'}</td>
               <td>
                 <div class="d-flex gap-2">
                   <button class="btn btn-outline-secondary btn-sm" type="button" onclick="editarHorario('${h.id}')">Editar</button>
                   <button class="btn btn-outline-danger btn-sm" type="button" onclick="pedirExclusao('${h.id}')">Excluir</button>
                 </div>
               </td>
             </tr>`;
  });

  // sem horários: troca a tabela pelo aviso de lista vazia
  const vazio = lista.length === 0;
  document.getElementById('tabela-area').hidden = vazio;
  document.getElementById('vazio').hidden = !vazio;
  document.getElementById('vazio-titulo').textContent = horarios.length === 0
    ? 'Nenhum horário cadastrado' : 'Este monitor ainda não tem horário';

  document.getElementById('tabela-corpo').innerHTML = html;
  document.getElementById('contador').textContent = `${lista.length} ${lista.length === 1 ? 'horário' : 'horários'} na lista`;
}


// ===== Formulário =====

// preenche o formulário com o horário escolhido (para alterar ou excluir)
function editarHorario(id) {
  const h = horarios.find(item => item.id == id);
  document.getElementById('horario-id').value = h.id;
  document.getElementById('monitor').value = h.usuarioId;
  montarTurmas();
  document.getElementById('turma').value = h.turmaId;
  document.getElementById('dia-semana').value = h.dia_semana;
  document.getElementById('hora-inicio').value = h.hora_inicio;
  document.getElementById('hora-fim').value = h.hora_fim;
  document.getElementById('local').value = h.local || '';

  document.getElementById('titulo-form').textContent = 'Editar horário';
  document.getElementById('btn-salvar').textContent = 'Salvar alterações';
  document.getElementById('btn-excluir').hidden = false;
  limparErros();
  montarGrade();
  montarLista();
  document.getElementById('monitor').focus();
}

function limparFormulario() {
  document.getElementById('form-horario').reset();
  document.getElementById('horario-id').value = '';
  selecionarUsuarioAtual();
  montarTurmas();
  document.getElementById('titulo-form').textContent = 'Novo horário';
  document.getElementById('btn-salvar').textContent = 'Salvar horário';
  document.getElementById('btn-excluir').hidden = true;
  limparErros();
  montarGrade();
  montarLista();
}

// devolve { campo, mensagem } do primeiro erro, ou null quando o horário é válido
function validarHorario(horario, id) {
  if (!horario.turmaId) {
    return { campo: 'turma', mensagem: 'Escolha a turma do atendimento.' };
  }
  if (horario.hora_inicio === '') {
    return { campo: 'hora-inicio', mensagem: 'Informe a hora inicial.' };
  }
  if (horario.hora_fim === '') {
    return { campo: 'hora-fim', mensagem: 'Informe a hora final.' };
  }
  if (horario.hora_inicio < HORA_MINIMA || horario.hora_inicio > HORA_MAXIMA) {
    return { campo: 'hora-inicio', mensagem: `O atendimento deve ficar entre ${HORA_MINIMA} e ${HORA_MAXIMA}.` };
  }
  if (horario.hora_fim > HORA_MAXIMA) {
    return { campo: 'hora-fim', mensagem: `O atendimento deve ficar entre ${HORA_MINIMA} e ${HORA_MAXIMA}.` };
  }
  if (horario.hora_fim <= horario.hora_inicio) {
    return { campo: 'hora-fim', mensagem: 'A hora final precisa ser maior que a hora inicial.' };
  }

  // conflito: o mesmo monitor, no mesmo dia, com faixas de horário que se sobrepõem
  const conflito = horarios.find(h =>
    h.id != id &&
    h.usuarioId == horario.usuarioId &&
    h.dia_semana === horario.dia_semana &&
    horario.hora_inicio < h.hora_fim &&
    horario.hora_fim > h.hora_inicio);

  if (conflito) {
    return {
      campo: 'dia-semana',
      mensagem: `Conflito: ${nomeDoMonitor(horario.usuarioId)} já atende ${nomeDaTurma(conflito.turmaId)} ` +
        `na ${nomesDias[conflito.dia_semana].toLowerCase()}, das ${conflito.hora_inicio} às ${conflito.hora_fim}.`
    };
  }
  return null;
}

function salvarHorario(event) {
  event.preventDefault();

  const horario = {
    usuarioId: Number(document.getElementById('monitor').value),
    turmaId: Number(document.getElementById('turma').value),
    dia_semana: Number(document.getElementById('dia-semana').value),
    hora_inicio: document.getElementById('hora-inicio').value,
    hora_fim: document.getElementById('hora-fim').value,
    local: document.getElementById('local').value.trim()
  };

  const id = document.getElementById('horario-id').value;

  limparErros();
  const erro = validarHorario(horario, id);
  if (erro) {
    mostrarErro(erro.campo, erro.mensagem);
    document.getElementById(erro.campo).focus();
    return;
  }

  if (id === '') {
    incluirHorario(horario);
  } else {
    alterarHorario(id, horario);
  }
}


// ===== Confirmação de exclusão (modal do Bootstrap: Esc, clique fora e foco preso já vêm dele) =====

const modalExclusao = bootstrap.Modal.getOrCreateInstance(document.getElementById('modal-exclusao'));

function pedirExclusao(id) {
  const h = horarios.find(item => item.id == id);
  idParaExcluir = h.id;
  document.getElementById('modal-texto').textContent =
    `${nomeDoMonitor(h.usuarioId)}, ${nomeDaTurma(h.turmaId)}, ${nomesDias[h.dia_semana].toLowerCase()} ` +
    `das ${h.hora_inicio} às ${h.hora_fim}. O horário sai da grade da monitoria.`;
  modalExclusao.show();
}

function fecharModal() {
  modalExclusao.hide();
  idParaExcluir = null;
}


// ===== Eventos da página =====

document.getElementById('form-horario').addEventListener('submit', salvarHorario);

document.getElementById('monitor').addEventListener('change', montarTurmas);

// o erro some quando a pessoa mexe no campo
camposComErro.forEach(idCampo => {
  const campo = document.getElementById(idCampo);
  campo.addEventListener(campo.tagName === 'SELECT' ? 'change' : 'input', limparErros);
});

document.getElementById('btn-limpar').addEventListener('click', limparFormulario);

document.getElementById('btn-excluir').addEventListener('click', function () {
  pedirExclusao(document.getElementById('horario-id').value);
});

document.getElementById('btn-confirmar-exclusao').addEventListener('click', function () {
  excluirHorario(idParaExcluir);
});

document.getElementById('modal-exclusao').addEventListener('shown.bs.modal', function () {
  document.getElementById('btn-cancelar-exclusao').focus();
});

document.getElementById('filtro-monitor').addEventListener('change', function () {
  filtro = this.value;
  montarGrade();
  montarLista();
});

// sem login (ou sem o cargo), o sessao.js leva para a tela de login e a página não carrega nada
if (Sessao.liberada) window.addEventListener('load', carregarDados);
