// peças usadas pelo catálogo (estudos.js) e pela página do material (estudo.js)

const TIPOS = { 1: 'Estudo', 2: 'Exercício', 3: 'Projeto', 4: 'Prova' };
const FORMATOS = { 1: 'PDF', 2: 'HTML', 3: 'DOCX', 4: 'PPTX', 5: 'PNG', 6: 'JPG', 7: 'MP4' };

const $ = (id) => document.getElementById(id);

const ICONES = {
  fechar: '<path d="M18 6 6 18M6 6l12 12"/>',
  revisado: '<path d="M20 6 9 17l-5-5"/>',
  arquivo: '<path d="M14 3H7a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h10a2 2 0 0 0 2-2V8z"/><path d="M14 3v5h5"/>'
};
const icone = (nome, classe = 'ic') => `<svg class="${classe}" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.75" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${ICONES[nome]}</svg>`;

// ---------- texto e datas ----------

function escapar(texto) {
  return String(texto)
    .replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;').replace(/'/g, '&#39;');
}

// sem acento e em minúsculas: "Árvore" e "arvore" batem na busca
const normalizar = (texto) => String(texto).normalize('NFD').replace(/\p{Diacritic}/gu, '').toLowerCase();

// data curta como no guia visual (06/10); o ano fica no title
function diaMes(iso) {
  const [ano, mes, dia] = iso.slice(0, 10).split('-');
  return `<span title="${dia}/${mes}/${ano}">${dia}/${mes}</span>`;
}

function dataCompleta(iso) {
  const [ano, mes, dia] = iso.slice(0, 10).split('-');
  return `${dia}/${mes}/${ano}`;
}

// data e hora local no formato do esquema: AAAA-MM-DDTHH:MM:SS
function agoraISO() {
  const d = new Date();
  const p = (n) => String(n).padStart(2, '0');
  return `${d.getFullYear()}-${p(d.getMonth() + 1)}-${p(d.getDate())}T${p(d.getHours())}:${p(d.getMinutes())}:${p(d.getSeconds())}`;
}

const textoPeriodo = (n) => `${n}º período`;

const contarAcessos = (c) => (c.acessos || []).length;
const textoAcessos = (n) => (n === 1 ? '1 acesso' : `${n} acessos`);

// cor fixa por matéria (cor-mat-1 a 6), pela ordem da lista, igual ao cadastro
function corMateria(materias, id) {
  const i = materias.findIndex((m) => m.id === id);
  return `cor-mat-${(i % 6) + 1}`;
}

// ---------- permissões por cargo ----------

// cargo de quem está logado na matéria: 'professor' vale mais que 'monitor'; null se não cuida dela
function cargoNaMateria(materiaId) {
  const u = Sessao.usuario();
  if (!u) return null;
  const cargos = u.turmas.filter((v) => v.materiaId === materiaId).map((v) => v.cargo);
  if (cargos.includes('professor')) return 'professor';
  if (cargos.includes('monitor')) return 'monitor';
  return null;
}

// monitor e professor cuidam dos materiais das matérias das turmas deles; adm cuida de todas
function cuidaDaMateria(materiaId) {
  return Sessao.tem('adm') || cargoNaMateria(materiaId) !== null;
}

// o esquema pede revisor diferente do autor
function podeRevisar(c) {
  const u = Sessao.usuario();
  return Boolean(u) && c.autorId !== u.id && cuidaDaMateria(c.materiaId);
}

// só o autor edita, pelo cadastro (que só abre para monitor e professor)
function podeEditar(c) {
  const u = Sessao.usuario();
  return Boolean(u) && c.autorId === u.id && Sessao.tem('monitor', 'professor');
}

function podeExcluir(c) {
  return podeEditar(c) || cuidaDaMateria(c.materiaId);
}

// ---------- avisos ----------

// toast do Bootstrap sem o JS dele: o .show mostra, e some sozinho depois de 4 s
let temporizadorToast;
function mostrarToast(texto) {
  const toast = $('toast');
  toast.querySelector('.toast-body').textContent = texto;
  toast.classList.add('show');
  clearTimeout(temporizadorToast);
  temporizadorToast = setTimeout(() => toast.classList.remove('show'), 4000);
}

function avisoServidor(mostrar) {
  const area = $('aviso-servidor');
  area.hidden = !mostrar;
  area.innerHTML = mostrar
    ? `<div class="alert alert-danger d-flex gap-2 mb-0" role="alert">${icone('fechar')}<div><p class="fw-semibold mb-1">Não foi possível falar com o servidor</p><p class="mb-0">Confira se o JSON Server está rodando (npm start, porta 3000) e recarregue a página.</p></div></div>`
    : '';
}
