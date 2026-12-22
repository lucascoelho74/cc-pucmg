// Desempenho do aluno: o que as três páginas usam (dados do banco, contas e pedaços de HTML).
// Tudo é de quem entrou: as matérias são as turmas em que a pessoa é aluna (turmas[].usuarios[],
// roleId 1, vínculo ativo), as notas vêm de `atividades` e `correcoes` (o servidor só entrega as da
// própria pessoa, ou as das turmas em que ela é da equipe) e as entregas vêm dos eventos do calendário.

// Mesma origem do site: o "npm start" da raiz serve as páginas e a API juntos
const API_BASE_URL = '';

// o que a turma não disser: nota de aprovação (60% dos pontos) e frequência mínima (75% das aulas)
const META_PADRAO = 60;
const FREQUENCIA_PADRAO = 75;
// cada matéria distribui 100 pontos no semestre
const TOTAL_PONTOS = 100;
// vínculo ativo em turmas[].usuarios[] e o papel de aluno (roles)
const VINCULO_ATIVO = 2;
const PAPEL_ALUNO = 1;
// tipos de evento do calendário que são entrega (o aulão não é)
const TIPOS_DE_ENTREGA = ['prova', 'trabalho', 'tarefa', 'quiz'];
const NOMES_TIPOS = { prova: 'Prova', trabalho: 'Trabalho', tarefa: 'Tarefa', quiz: 'Quiz', aulao: 'Aulão' };
// tipos de material do catálogo (os mesmos de modulos/estudos)
const TIPOS_MATERIAL = { 1: 'Estudo', 2: 'Exercício', 3: 'Projeto', 4: 'Prova' };

// Texto vindo do banco entra no HTML sempre escapado
function escapeHtml(valor) {
  return String(valor ?? '')
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#39;');
}

// 11.5 -> "11,5"
function formatarNumero(valor) {
  return String(Number(valor) || 0).replace('.', ',');
}

// pontos obtidos sobre os já avaliados, de 0 a 100
function percentual(obtido, avaliado) {
  const total = Number(avaliado) || 0;
  if (total <= 0) return 0;
  return Math.min(100, Math.max(0, Math.round(((Number(obtido) || 0) / total) * 100)));
}

// 1 -> "1 atividade"; 2 -> "2 atividades"
function plural(n, singular, varios) {
  return `${n} ${n === 1 ? singular : varios}`;
}

// ---------- datas (o banco guarda AAAA-MM-DD) ----------

function dataDeHoje() {
  const d = new Date();
  return `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}-${String(d.getDate()).padStart(2, '0')}`;
}

// "2026-09-28" -> "28/09/2026"
function dataBr(iso) {
  const m = /^(\d{4})-(\d{2})-(\d{2})/.exec(String(iso ?? ''));
  return m ? `${m[3]}/${m[2]}/${m[1]}` : '';
}

// dias de hoje até a data (0 = hoje, 1 = amanhã)
function diasAte(iso) {
  const m = /^(\d{4})-(\d{2})-(\d{2})/.exec(String(iso ?? ''));
  if (!m) return NaN;
  const dia = new Date(Number(m[1]), Number(m[2]) - 1, Number(m[3]));
  const h = new Date();
  const hoje = new Date(h.getFullYear(), h.getMonth(), h.getDate());
  return Math.round((dia - hoje) / 86400000);
}

// ---------- matérias e cores ----------

// cor da matéria pela posição dela na lista de matérias do banco: as mesmas 6 cores do site (.cor-mat-1 a 6)
function classeCorMateria(materias, materiaId) {
  const i = (materias || []).findIndex(m => String(m.id) === String(materiaId));
  return i < 0 ? '' : `cor-mat-${(i % 6) + 1}`;
}

// sigla da matéria com o quadradinho da cor dela
function etiquetaMateria(materias, materiaId, sigla) {
  return `<span class="etiqueta-mat ${classeCorMateria(materias, materiaId)}">${escapeHtml(sigla)}</span>`;
}

// nota de aprovação da turma, em % dos pontos
function metaDaTurma(turma) {
  const n = Number(turma && turma.nota_aprovacao);
  return n > 0 && n <= 100 ? n : META_PADRAO;
}

// faltas permitidas e quantas ainda restam, pelo que a turma diz (total de aulas e frequência mínima)
function situacaoFaltas(turma, vinculo) {
  const aulas = Number(turma && turma.total_aulas) || 0;
  const faltas = Number(vinculo && vinculo.faltas) || 0;
  const minima = Number(turma && turma.frequencia_minima) || FREQUENCIA_PADRAO;
  const permitidoPct = 100 - minima;
  const limite = Math.floor((aulas * permitidoPct) / 100);
  return {
    aulas,
    faltas,
    limite,
    permitidoPct,
    restantes: Math.max(0, limite - faltas),
    // perto: já usou 80% das faltas permitidas
    perto: limite > 0 && faltas >= limite * 0.8
  };
}

// "15 faltas de 18 permitidas (25% das 72 aulas). Você pode faltar a mais 3 aulas."
function textoFaltas(f) {
  const resta = f.restantes === 0
    ? 'Você chegou ao limite: mais uma falta reprova na matéria.'
    : `Você pode faltar a mais ${plural(f.restantes, 'aula', 'aulas')}.`;
  return `${plural(f.faltas, 'falta', 'faltas')} de ${f.limite} permitidas (${f.permitidoPct}% das ${f.aulas} aulas). ${resta}`;
}

// pontos de uma lista de atividades: { obtidos, avaliados, perc }
function somaPontos(atividades) {
  const obtidos = atividades.reduce((s, a) => s + (Number(a.nota) || 0), 0);
  const avaliados = atividades.reduce((s, a) => s + (Number(a.valor) || 0), 0);
  // 76.50000001 -> 76.5
  const arred = v => Math.round(v * 100) / 100;
  return { obtidos: arred(obtidos), avaliados: arred(avaliados), perc: percentual(obtidos, avaliados) };
}

// barra de aproveitamento com o traço da nota de aprovação da turma
// verde quando está na meta ou acima, amarela abaixo: a cor já diz a situação antes de ler o número
function barraAproveitamento(perc, meta, rotulo) {
  const corBarra = perc < meta ? 'bg-warning' : 'bg-success';
  return `
    <div class="aproveitamento">
      <div class="barra-meta" style="--meta: ${meta}%">
        <div class="progress" role="progressbar" aria-label="${escapeHtml(rotulo)}" aria-valuenow="${perc}" aria-valuemin="0" aria-valuemax="100">
          <div class="progress-bar ${corBarra}" style="width: ${perc}%"></div>
        </div>
      </div>
      <span class="numero">${perc}%</span>
    </div>
    ${perc < meta ? `<span class="selo selo--aviso mt-1">Abaixo da meta de ${meta}%</span>` : ''}
  `;
}

// ---------- entregas (eventos do calendário) ----------

// eventos de entrega das matérias, de hoje em diante, do mais próximo ao mais distante
function proximasEntregas(eventos, materiaIds) {
  const hoje = dataDeHoje();
  const ids = materiaIds.map(String);
  return (eventos || [])
    .filter(ev => TIPOS_DE_ENTREGA.includes(ev.tipo) && ids.includes(String(ev.materiaId)) && String(ev.data || '') >= hoje)
    .sort((a, b) => String(a.data).localeCompare(String(b.data)) || String(a.hora || '99').localeCompare(String(b.hora || '99')));
}

const DIAS_SEMANA = ['Dom', 'Seg', 'Ter', 'Qua', 'Qui', 'Sex', 'Sáb'];

// "Hoje, 23:59", "Amanhã", "Qui 27/11, 08:50"
function textoDataEntrega(ev) {
  const dias = diasAte(ev.data);
  let dia;
  if (dias === 0) dia = 'Hoje';
  else if (dias === 1) dia = 'Amanhã';
  else {
    const [ano, mes, d] = String(ev.data).split('-').map(Number);
    dia = `${DIAS_SEMANA[new Date(ano, mes - 1, d).getDay()]} ${String(d).padStart(2, '0')}/${String(mes).padStart(2, '0')}`;
  }
  return ev.hora ? `${dia}, ${ev.hora}` : dia;
}

// só hoje (urgente) e amanhã (perto) ganham selo
function prazoProximo(ev) {
  const dias = diasAte(ev.data);
  if (dias === 0) return 'urgente';
  if (dias === 1) return 'perto';
  return '';
}

// ---------- ícones no traço do site (os mesmos SVG das outras páginas) ----------

const ICONES = {
  voltar: '<path d="m15 18-6-6 6-6"/>',
  aviso: '<path d="M12 4 2.5 20h19L12 4z"/><path d="M12 10v4"/><path d="M12 17.5v.01"/>',
  erro: '<circle cx="12" cy="12" r="9"/><path d="M12 7.5v5.5"/><path d="M12 16.5v.01"/>',
  certo: '<path d="m5 12.5 4.5 4.5L19 7.5"/>',
  errado: '<path d="M6 6l12 12M18 6 6 18"/>',
  livro: '<path d="M4 19.5V5a2 2 0 0 1 2-2h12v16H6a2 2 0 0 0-2 2z"/><path d="M8 7h6"/>'
};

function icone(nome, classe = 'ic') {
  return `<svg class="${classe}" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.75" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${ICONES[nome] || ''}</svg>`;
}

// ---------- API ----------

const API = {
  isOnline: null,
  alertTriggered: false,
  // true quando a última requisição falhou por rede/timeout ou erro HTTP que não seja 404
  falhou: false,

  notifyOffline(endpoint, error) {
    window.dispatchEvent(new CustomEvent('json-server-offline', {
      detail: {
        endpoint,
        error: error ? error.message : 'Falha na conexão',
        url: API_BASE_URL || window.location.origin,
        timestamp: new Date().toISOString()
      }
    }));

    if (!this.alertTriggered) {
      this.alertTriggered = true;
      this.renderOfflineAlert();
    }
  },

  // área do aviso no topo do conteúdo (a página já tem #offlineAlertContainer; se não tiver, cria)
  areaDoAviso() {
    let container = document.getElementById('offlineAlertContainer');
    if (!container) {
      container = document.createElement('div');
      container.id = 'offlineAlertContainer';
      const main = document.querySelector('main') || document.body;
      main.prepend(container);
    }
    return container;
  },

  mostrarAviso(titulo, texto) {
    const container = this.areaDoAviso();
    container.hidden = false;
    container.innerHTML = `
      <div class="alert alert-danger d-flex gap-2 mb-4" role="alert">
        ${icone('erro')}
        <div>
          <p class="fw-semibold mb-1">${escapeHtml(titulo)}</p>
          <p class="mb-2">${escapeHtml(texto)}</p>
          <button class="btn btn-outline-danger btn-sm" type="button">Tentar de novo</button>
        </div>
      </div>
    `;
    container.querySelector('button').addEventListener('click', () => window.location.reload());
  },

  renderOfflineAlert() {
    this.mostrarAviso(
      'Não foi possível falar com o servidor',
      'Confira se o servidor está rodando (npm start na raiz do projeto) e tente de novo.'
    );
  },

  // servidor respondeu, mas com erro (500 etc.): aviso próprio, diferente do offline
  renderHttpErrorAlert(endpoint, status) {
    if (this.alertTriggered) return;
    this.alertTriggered = true;
    this.mostrarAviso(
      'Os dados do desempenho não carregaram',
      `O servidor respondeu com erro (código ${status}). Tente de novo em instantes.`
    );
  },

  // Devolve os dados, ou null em três casos: 404 (não encontrado, falhou = false),
  // erro HTTP ou falha de rede/timeout (falhou = true, com aviso na página)
  async request(endpoint) {
    let response;
    try {
      const controller = new AbortController();
      const timeoutId = setTimeout(() => controller.abort(), 8000);
      try {
        response = await fetch(`${API_BASE_URL}${endpoint}`, { signal: controller.signal });
      } finally {
        clearTimeout(timeoutId);
      }
    } catch (err) {
      this.isOnline = false;
      this.falhou = true;
      this.notifyOffline(endpoint, err);
      return null;
    }

    this.isOnline = true;

    if (response.status === 404) {
      this.falhou = false;
      return null;
    }

    if (!response.ok) {
      this.falhou = true;
      this.renderHttpErrorAlert(endpoint, response.status);
      return null;
    }

    try {
      const data = await response.json();
      this.falhou = false;
      return data;
    } catch (err) {
      this.falhou = true;
      this.renderHttpErrorAlert(endpoint, response.status);
      return null;
    }
  },

  async lista(endpoint) {
    const data = await this.request(endpoint);
    return Array.isArray(data) ? data : [];
  },

  getMaterias() { return this.lista('/materias'); },
  getTurmas() { return this.lista('/turmas'); },
  getEventos() { return this.lista('/eventos'); },

  // o próprio cadastro (curso e período); dos outros o servidor só devolve id e nome
  getUsuario(id) { return this.request(`/usuarios/${encodeURIComponent(id)}`); },

  // nomes de várias pessoas de uma vez (professores da turma, dono de uma atividade)
  async getNomes(ids) {
    const unicos = [...new Set(ids.map(String))];
    if (!unicos.length) return {};
    const lista = await this.lista(`/usuarios?${unicos.map(id => `id=${encodeURIComponent(id)}`).join('&')}`);
    return Object.fromEntries(lista.map(u => [String(u.id), u.nome]));
  },

  // as atividades corrigidas da pessoa (o servidor já tira as de outras pessoas)
  getAtividades(usuarioId) { return this.lista(`/atividades?usuarioId=${encodeURIComponent(usuarioId)}`); },

  async getAtividade(id) {
    // id que não é número inteiro nem chega a ir para a API: é "não encontrado"
    const numId = Number(id);
    if (!String(id ?? '').trim() || !Number.isInteger(numId)) {
      this.falhou = false;
      return null;
    }
    return this.request(`/atividades/${numId}`);
  },

  async getCorrecao(atividadeId) {
    const lista = await this.lista(`/correcoes?atividadeId=${encodeURIComponent(atividadeId)}`);
    return lista[0] || null;
  },

  // materiais do catálogo da matéria, do mais novo ao mais antigo
  getConteudos(materiaId) {
    return this.lista(`/conteudos?materiaId=${encodeURIComponent(materiaId)}&_sort=dataPublicacao&_order=desc`);
  }
};

// As matérias que a pessoa cursa: as turmas em que ela tem vínculo ativo de aluno, cada uma com a
// matéria e o vínculo (faltas). Devolve { materias, cursadas, falhou }.
async function carregarCursadas(usuario) {
  const materias = await API.getMaterias();
  if (API.falhou) return { materias: [], cursadas: [], falhou: true };
  const turmas = await API.getTurmas();
  if (API.falhou) return { materias, cursadas: [], falhou: true };

  const cursadas = [];
  turmas.forEach(turma => {
    const vinculo = (turma.usuarios || []).find(v =>
      usuario && String(v.usuarioId) === String(usuario.id) && v.roleId === PAPEL_ALUNO && v.situacao === VINCULO_ATIVO);
    const materia = materias.find(m => String(m.id) === String(turma.materiaId));
    if (vinculo && materia) cursadas.push({ turma, materia, vinculo });
  });
  // na ordem da lista de matérias, a mesma das cores
  cursadas.sort((a, b) => materias.indexOf(a.materia) - materias.indexOf(b.materia));
  return { materias, cursadas, falhou: false };
}

// quem não cursa nenhuma matéria vê isto em vez de dados (de qualquer outra pessoa)
const TEXTO_SEM_MATRICULA = {
  titulo: 'Você não está matriculado como aluno em nenhuma turma',
  texto: 'O desempenho aparece aqui para quem cursa uma matéria: notas, faltas e próximas entregas de cada turma.'
};

window.API = API;
window.escapeHtml = escapeHtml;
window.formatarNumero = formatarNumero;
