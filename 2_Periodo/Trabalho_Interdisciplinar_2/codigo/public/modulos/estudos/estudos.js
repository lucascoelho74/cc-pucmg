// catálogo de estudos (Sprint 2): pesquisa e filtra os materiais publicados no cadastro (coleção conteudos)
// a busca e os filtros vão para a URL (estudos.html?q=arvore&materia=21) e voltam ao recarregar ou voltar do material

const POR_PAGINA = 8;

const ORDENS = {
  recentes: (a, b) => b.dataPublicacao.localeCompare(a.dataPublicacao),
  antigos: (a, b) => a.dataPublicacao.localeCompare(b.dataPublicacao),
  titulo: (a, b) => a.titulo.localeCompare(b.titulo, 'pt-BR'),
  acessados: (a, b) => contarAcessos(b) - contarAcessos(a) || ORDENS.recentes(a, b)
};

const estado = {
  materias: [],
  temas: [],
  conteudos: [],
  autores: {},
  indice: new Map(),
  busca: '',
  materiasMarcadas: [],
  tipos: [],
  periodo: null,
  pendentes: false,
  ordem: 'recentes',
  pagina: 1
};

const materia = (id) => estado.materias.find((m) => m.id === id);
const tema = (id) => estado.temas.find((t) => t.id === id);

// ---------- estado na URL ----------

function lerURL() {
  const p = new URLSearchParams(location.search);
  estado.busca = (p.get('q') || '').trim();
  estado.materiasMarcadas = p.getAll('materia').map(Number).filter(Boolean);
  estado.tipos = p.getAll('tipo').map(Number).filter((t) => TIPOS[t]);
  estado.periodo = Number(p.get('periodo')) || null;
  estado.pendentes = p.get('pendentes') === '1';
  estado.ordem = ORDENS[p.get('ordem')] ? p.get('ordem') : 'recentes';
  estado.pagina = Math.max(1, Math.floor(Number(p.get('pagina'))) || 1);
}

function gravarURL() {
  const p = new URLSearchParams();
  if (estado.busca) p.set('q', estado.busca);
  estado.materiasMarcadas.forEach((id) => p.append('materia', id));
  estado.tipos.forEach((t) => p.append('tipo', t));
  if (estado.periodo) p.set('periodo', estado.periodo);
  if (estado.pendentes) p.set('pendentes', '1');
  if (estado.ordem !== 'recentes') p.set('ordem', estado.ordem);
  if (estado.pagina > 1) p.set('pagina', estado.pagina);
  const busca = p.toString();
  history.replaceState(null, '', busca ? `?${busca}` : location.pathname);
}

// ---------- busca e filtros ----------

const termos = () => normalizar(estado.busca).split(/\s+/).filter(Boolean);

// onde a busca procura: título, descrição e palavras-chave, mais a matéria (sigla, nome, apelidos) e o tema
function textoDeBusca(c) {
  const m = materia(c.materiaId);
  const t = tema(c.temaId);
  return normalizar([
    c.titulo,
    c.descricao,
    ...(c.palavrasChave || []),
    m ? [m.sigla, m.nome, ...(m.apelidos || [])].join(' ') : '',
    t ? t.titulo : ''
  ].join(' '));
}

const aguardaRevisao = (c) => !c.revisorId && podeRevisar(c);

// ignorar: critério que fica de fora, para contar as opções de um filtro sem ele mesmo
function filtrar(ignorar = null) {
  const procurados = termos();
  return estado.conteudos.filter((c) =>
    (ignorar === 'materia' || !estado.materiasMarcadas.length || estado.materiasMarcadas.includes(c.materiaId))
    && (ignorar === 'tipo' || !estado.tipos.length || estado.tipos.includes(c.tipo))
    && (ignorar === 'periodo' || !estado.periodo || materia(c.materiaId)?.periodo === estado.periodo)
    && (ignorar === 'pendentes' || !estado.pendentes || aguardaRevisao(c))
    && procurados.every((termo) => estado.indice.get(c.id).includes(termo)));
}

// marca com <mark> os trechos achados; compara sem acento, mas mostra o texto original
function destacar(texto, procurados) {
  if (!procurados.length) return escapar(texto);
  const letras = [...String(texto)];
  let normal = '';
  const origem = [];
  letras.forEach((letra, i) => {
    const n = normalizar(letra);
    for (let k = 0; k < n.length; k++) origem.push(i);
    normal += n;
  });
  const achada = new Array(letras.length).fill(false);
  procurados.forEach((termo) => {
    for (let pos = normal.indexOf(termo); pos !== -1; pos = normal.indexOf(termo, pos + termo.length)) {
      for (let k = pos; k < pos + termo.length; k++) achada[origem[k]] = true;
    }
  });
  let html = '';
  letras.forEach((letra, i) => {
    if (achada[i] && !achada[i - 1]) html += '<mark>';
    html += escapar(letra);
    if (achada[i] && !achada[i + 1]) html += '</mark>';
  });
  return html;
}

// ---------- filtros (montados uma vez; depois só mudam marcação e contagem) ----------

function montarFiltros() {
  $('filtro-materias').innerHTML = estado.materias
    .slice()
    .sort((a, b) => a.sigla.localeCompare(b.sigla))
    .map((m) => `<div class="form-check" title="${escapar(m.nome)}">
      <input class="form-check-input" type="checkbox" name="materia" value="${m.id}" id="materia-${m.id}">
      <label class="form-check-label" for="materia-${m.id}">
        <span class="etiqueta-mat ${corMateria(estado.materias, m.id)}">${escapar(m.sigla)}</span>
        <span class="visually-hidden">${escapar(m.nome)}</span>
        <span class="filtro__conta" data-conta-materia="${m.id}"></span>
      </label>
    </div>`)
    .join('');

  $('filtro-tipos').innerHTML = Object.entries(TIPOS)
    .map(([valor, nome]) => `<div class="form-check">
      <input class="form-check-input" type="checkbox" name="tipo" value="${valor}" id="tipo-${valor}">
      <label class="form-check-label" for="tipo-${valor}">${nome} <span class="filtro__conta" data-conta-tipo="${valor}"></span></label>
    </div>`)
    .join('');

  // só os períodos que alguma matéria tem
  const periodos = [...new Set(estado.materias.map((m) => m.periodo).filter(Boolean))].sort((a, b) => a - b);
  $('periodo').innerHTML = '<option value="">Todos</option>'
    + periodos.map((n) => `<option value="${n}" data-conta-periodo="${n}">${textoPeriodo(n)}</option>`).join('');

  // revisão: só para quem é monitor ou professor de alguma matéria (ou adm)
  const siglas = estado.materias.filter((m) => cuidaDaMateria(m.id)).map((m) => m.sigla);
  $('filtro-revisao').hidden = !siglas.length;
  // "AEDS2, BD1 e MD"
  const lista = siglas.length > 1 ? `${siglas.slice(0, -1).join(', ')} e ${siglas[siglas.length - 1]}` : siglas[0];
  $('ajuda-revisao').textContent = Sessao.tem('adm')
    ? 'Materiais de qualquer matéria que ainda não foram revisados.'
    : `Materiais de ${lista} que ainda não foram revisados e não são seus.`;
}

function atualizarFiltros() {
  const semMateria = filtrar('materia');
  const semTipo = filtrar('tipo');
  const semPeriodo = filtrar('periodo');
  document.querySelectorAll('[data-conta-materia]').forEach((el) => {
    el.textContent = semMateria.filter((c) => c.materiaId === Number(el.dataset.contaMateria)).length;
  });
  document.querySelectorAll('[data-conta-tipo]').forEach((el) => {
    el.textContent = semTipo.filter((c) => c.tipo === Number(el.dataset.contaTipo)).length;
  });
  document.querySelectorAll('[data-conta-periodo]').forEach((opcao) => {
    const n = Number(opcao.dataset.contaPeriodo);
    opcao.textContent = `${textoPeriodo(n)} (${semPeriodo.filter((c) => materia(c.materiaId)?.periodo === n).length})`;
  });
  $('conta-pendentes').textContent = filtrar('pendentes').filter(aguardaRevisao).length;

  document.querySelectorAll('input[name="materia"]').forEach((input) => {
    input.checked = estado.materiasMarcadas.includes(Number(input.value));
  });
  document.querySelectorAll('input[name="tipo"]').forEach((input) => {
    input.checked = estado.tipos.includes(Number(input.value));
  });
  $('periodo').value = estado.periodo ? String(estado.periodo) : '';
  $('pendentes').checked = estado.pendentes;
  $('busca').value = estado.busca;
  $('ordem').value = estado.ordem;
}

// ---------- contador e critérios aplicados ----------

function desenharContador(total) {
  const siglas = estado.materiasMarcadas.map((id) => materia(id)?.sigla).filter(Boolean);
  const tipos = estado.tipos.map((t) => TIPOS[t]);
  const temCriterio = estado.busca || siglas.length || tipos.length || estado.periodo || estado.pendentes;
  let texto = `<strong>${total}</strong> ${total === 1 ? 'resultado' : 'resultados'}`;
  if (!temCriterio) texto = `<strong>${total}</strong> ${total === 1 ? 'material' : 'materiais'} no catálogo`;
  if (estado.busca) texto += ` para “${escapar(estado.busca)}”`;
  if (siglas.length) texto += ` em ${siglas.map(escapar).join(', ')}`;
  if (tipos.length) texto += `, só ${tipos.join(' e ').toLowerCase()}`;
  if (estado.periodo) texto += `, do ${textoPeriodo(estado.periodo)}`;
  if (estado.pendentes) texto += ', aguardando sua revisão';
  $('contador').innerHTML = texto;
}

function desenharChips() {
  const chips = [];
  if (estado.busca) chips.push({ tipo: 'q', valor: '', rotulo: `“${estado.busca}”` });
  estado.materiasMarcadas.forEach((id) => chips.push({ tipo: 'materia', valor: id, rotulo: materia(id)?.sigla || id }));
  estado.tipos.forEach((t) => chips.push({ tipo: 'tipo', valor: t, rotulo: TIPOS[t] }));
  if (estado.periodo) chips.push({ tipo: 'periodo', valor: '', rotulo: textoPeriodo(estado.periodo) });
  if (estado.pendentes) chips.push({ tipo: 'pendentes', valor: '', rotulo: 'Aguardando minha revisão' });

  $('chips-ativos').hidden = !chips.length;
  $('chips-ativos').innerHTML = chips
    .map((c) => `<li><button class="btn btn-primary btn-sm rounded-pill d-inline-flex align-items-center gap-1" type="button" data-tirar="${c.tipo}" data-valor="${c.valor}" aria-label="Tirar o critério ${escapar(c.rotulo)}">${escapar(c.rotulo)} ${icone('fechar', 'ic ic--16')}</button></li>`)
    .join('');
}

// ---------- lista de materiais ----------

// um material por linha, como no índice de uma biblioteca: o título é o link e as palavras-chave buscam
function itemMaterial(c, procurados) {
  const m = materia(c.materiaId);
  const t = tema(c.temaId);
  const autor = estado.autores[c.autorId] || 'Autor desconhecido';
  const contexto = [m ? m.nome : '', m?.periodo ? textoPeriodo(m.periodo) : '', t ? t.titulo : ''].filter(Boolean).join(', ');
  const palavras = (c.palavrasChave || [])
    .map((p) => `<li><button class="palavra" type="button" data-palavra="${escapar(p)}" aria-label="Buscar por ${escapar(p)}">#${destacar(p, procurados)}</button></li>`)
    .join('');
  return `<li class="material ${corMateria(estado.materias, c.materiaId)}">
    <div class="material__lado">
      ${m ? `<span class="etiqueta-mat" title="${escapar(m.nome)}">${escapar(m.sigla)}</span>` : ''}
      <span class="material__tipo">${TIPOS[c.tipo] || 'Material'}</span>
    </div>
    <div class="material__corpo">
      <h2 class="material__titulo"><a href="estudo.html?id=${c.id}">${destacar(c.titulo, procurados)}</a></h2>
      ${contexto ? `<p class="material__contexto">${escapar(contexto)}</p>` : ''}
      <p class="material__resumo">${destacar(c.descricao, procurados)}</p>
      ${palavras ? `<ul class="material__palavras" aria-label="Palavras-chave">${palavras}</ul>` : ''}
      <p class="material__rodape">
        <span>${escapar(autor)}, ${diaMes(c.dataPublicacao)}</span>
        <span>${textoAcessos(contarAcessos(c))}</span>
        ${c.revisorId ? `<span class="revisado">${icone('revisado')} Revisado</span>` : ''}
        ${aguardaRevisao(c) ? '<span class="selo selo--aviso">Aguardando sua revisão</span>' : ''}
      </p>
    </div>
  </li>`;
}

function desenharPaginacao(paginas) {
  const nav = $('paginacao');
  nav.hidden = paginas <= 1;
  if (paginas <= 1) {
    nav.innerHTML = '';
    return;
  }
  const atual = estado.pagina;
  const item = (n, texto, rotulo, desligado) => `<li class="page-item${n === atual && !rotulo ? ' active' : ''}${desligado ? ' disabled' : ''}">
    <button class="page-link" type="button" data-pagina="${n}"${desligado ? ' disabled' : ''}${n === atual && !rotulo ? ' aria-current="page"' : ''} aria-label="${rotulo || `Página ${n}`}">${texto}</button>
  </li>`;
  const numeros = Array.from({ length: paginas }, (_, i) => i + 1).map((n) => item(n, n)).join('');
  nav.innerHTML = `<ul class="pagination justify-content-center mt-4 mb-0">
    ${item(atual - 1, 'Anterior', 'Página anterior', atual === 1)}
    ${numeros}
    ${item(atual + 1, 'Próxima', 'Próxima página', atual === paginas)}
  </ul>`;
}

function atualizar() {
  const lista = filtrar().sort(ORDENS[estado.ordem]);
  const paginas = Math.max(1, Math.ceil(lista.length / POR_PAGINA));
  estado.pagina = Math.min(estado.pagina, paginas);
  const inicio = (estado.pagina - 1) * POR_PAGINA;
  const procurados = termos();

  gravarURL();
  atualizarFiltros();
  desenharContador(lista.length);
  desenharChips();
  $('materiais').innerHTML = lista.slice(inicio, inicio + POR_PAGINA).map((c) => itemMaterial(c, procurados)).join('');
  $('materiais').hidden = !lista.length;
  $('vazio').hidden = lista.length > 0;
  // catálogo sem nenhum material: não adianta mandar limpar os filtros
  const semMateriais = !estado.conteudos.length;
  $('vazio').querySelector('.vazio__titulo').textContent = semMateriais ? 'Ainda não há materiais publicados' : 'Nenhum material encontrado';
  $('vazio').querySelector('.vazio__texto').textContent = semMateriais
    ? 'Quando um monitor ou professor publicar, o material aparece aqui.'
    : 'Tente outra palavra-chave ou limpe os filtros.';
  $('vazio').querySelector('.vazio__acoes').hidden = semMateriais;
  desenharPaginacao(lista.length ? paginas : 1);
}

// mudou um critério: volta para a primeira página
function aplicar(mudanca) {
  mudanca();
  estado.pagina = 1;
  atualizar();
}

function limparFiltros() {
  aplicar(() => {
    estado.busca = '';
    estado.materiasMarcadas = [];
    estado.tipos = [];
    estado.periodo = null;
    estado.pendentes = false;
  });
}

// ---------- eventos ----------

$('form-busca').addEventListener('submit', (e) => {
  e.preventDefault();
  aplicar(() => { estado.busca = $('busca').value.trim().replace(/\s+/g, ' '); });
});

// apagar a busca (ou o × do campo) já mostra tudo de novo
$('busca').addEventListener('input', () => {
  if (!$('busca').value.trim() && estado.busca) aplicar(() => { estado.busca = ''; });
});

$('ordem').addEventListener('change', () => {
  estado.ordem = $('ordem').value;
  atualizar();
});

document.querySelector('.catalogo__filtros').addEventListener('change', (e) => {
  const input = e.target;
  if (input.name === 'materia' || input.name === 'tipo') {
    const marcados = [...document.querySelectorAll(`input[name="${input.name}"]:checked`)].map((i) => Number(i.value));
    aplicar(() => {
      if (input.name === 'materia') estado.materiasMarcadas = marcados;
      else estado.tipos = marcados;
    });
  } else if (input.id === 'periodo') {
    aplicar(() => { estado.periodo = Number(input.value) || null; });
  } else if (input.id === 'pendentes') {
    aplicar(() => { estado.pendentes = input.checked; });
  }
});

$('btn-limpar').addEventListener('click', limparFiltros);
$('btn-limpar-vazio').addEventListener('click', limparFiltros);

$('chips-ativos').addEventListener('click', (e) => {
  const botao = e.target.closest('[data-tirar]');
  if (!botao) return;
  const valor = Number(botao.dataset.valor);
  aplicar(() => {
    if (botao.dataset.tirar === 'q') estado.busca = '';
    if (botao.dataset.tirar === 'materia') estado.materiasMarcadas = estado.materiasMarcadas.filter((id) => id !== valor);
    if (botao.dataset.tirar === 'tipo') estado.tipos = estado.tipos.filter((t) => t !== valor);
    if (botao.dataset.tirar === 'periodo') estado.periodo = null;
    if (botao.dataset.tirar === 'pendentes') estado.pendentes = false;
  });
  $('busca').focus();
});

// clicar numa palavra-chave do cartão busca por ela
$('materiais').addEventListener('click', (e) => {
  const botao = e.target.closest('[data-palavra]');
  if (!botao) return;
  aplicar(() => { estado.busca = botao.dataset.palavra; });
  $('contador').focus({ preventScroll: true });
  $('form-busca').scrollIntoView({ behavior: 'smooth', block: 'start' });
});

$('paginacao').addEventListener('click', (e) => {
  const botao = e.target.closest('[data-pagina]');
  if (!botao || botao.disabled) return;
  estado.pagina = Number(botao.dataset.pagina);
  atualizar();
  $('contador').focus({ preventScroll: true });
  $('form-busca').scrollIntoView({ behavior: 'smooth', block: 'start' });
});

// ---------- início ----------

async function iniciar() {
  lerURL();
  $('acoes-publicar').hidden = !Sessao.tem('monitor', 'professor');
  $('contador').textContent = 'Carregando materiais…';
  try {
    const [materias, temas, conteudos] = await Promise.all([
      Sessao.api('/materias'),
      Sessao.api('/temas'),
      Sessao.api('/conteudos')
    ]);
    estado.materias = materias;
    estado.temas = temas;
    estado.conteudos = conteudos;
    // matéria ou período da URL que não existe (link antigo, digitado à mão) sai do filtro
    estado.materiasMarcadas = estado.materiasMarcadas.filter((id) => materia(id));
    if (!materias.some((m) => m.periodo === estado.periodo)) estado.periodo = null;

    // só os nomes de quem publicou
    const ids = [...new Set(conteudos.map((c) => c.autorId))];
    const autores = ids.length ? await Sessao.api(`/usuarios?${ids.map((id) => `id=${id}`).join('&')}`) : [];
    estado.autores = Object.fromEntries(autores.map((u) => [u.id, u.nome]));

    estado.indice = new Map(conteudos.map((c) => [c.id, textoDeBusca(c)]));
    montarFiltros();
    atualizar();
  } catch {
    avisoServidor(true);
    $('contador').textContent = '';
  }
}

if (Sessao.liberada) iniciar();
