// página do material (Sprint 2): mostra um conteúdo do catálogo e conta o acesso de quem entrou
// monitor e professor da matéria revisam e excluem; o autor também edita pelo cadastro

const ID = Number(new URLSearchParams(location.search).get('id'));

const estado = {
  conteudo: null,
  materias: [],
  temas: [],
  pessoas: {},
  maiorAcessoId: 0
};

const materia = (id) => estado.materias.find((m) => m.id === id);
const tema = (id) => estado.temas.find((t) => t.id === id);

// voltar ao catálogo com a busca e os filtros de antes
try {
  const anterior = new URL(document.referrer);
  if (anterior.origin === location.origin && anterior.pathname.endsWith('/modulos/estudos/estudos.html')) {
    $('voltar').href = anterior.pathname + anterior.search;
  }
} catch {
  // sem referrer: volta para o catálogo sem filtros
}

// ---------- acesso ----------

// um acesso por pessoa a cada sessão do navegador (recarregar não conta de novo); visitante não conta
async function registrarAcesso() {
  const u = Sessao.usuario();
  const c = estado.conteudo;
  if (!u) return;
  const chave = `hub.acesso.${c.id}`;
  try {
    if (sessionStorage.getItem(chave)) return;
  } catch {
    // sem sessionStorage: conta a cada abertura
  }
  const acessos = [...(c.acessos || []), { id: estado.maiorAcessoId + 1, usuarioId: u.id, dataHora: agoraISO() }];
  estado.conteudo = await Sessao.api(`/conteudos/${c.id}`, { method: 'PATCH', body: JSON.stringify({ acessos }) });
  estado.maiorAcessoId += 1;
  try {
    sessionStorage.setItem(chave, '1');
  } catch {
    // sem sessionStorage: nada a guardar
  }
}

// ---------- material ----------

function desenharMaterial() {
  const c = estado.conteudo;
  const m = materia(c.materiaId);
  const t = tema(c.temaId);
  const arquivo = c.arquivo || {};
  const autor = estado.pessoas[c.autorId] || 'Autor desconhecido';
  const logado = Boolean(Sessao.usuario());
  const linkSeguro = /^https?:\/\//i.test(arquivo.endereco || '');
  const tamanho = arquivo.tamanhoMb ? `${Number(arquivo.tamanhoMb).toFixed(2).replace('.', ',')} MB` : '';
  const info = [FORMATOS[arquivo.formato], tamanho, textoAcessos(contarAcessos(c))].filter(Boolean).join(', ');

  // estudo publicado com várias páginas (página "Publicar estudos"): a primeira é o arquivo, as outras vêm aqui
  const extras = (c.arquivosExtras || []).filter((a) => a && /^https?:\/\//i.test(a.endereco || ''));
  const semArquivo = !arquivo.nome && !arquivo.endereco;

  let abrir = '';
  if (semArquivo) {
    abrir = '';
  } else if (!logado) {
    abrir = `<button class="btn btn-primary" type="button" id="btn-entrar">Entrar para abrir o arquivo</button>
      <p class="estudo__arquivo-ajuda">O catálogo é aberto a todos, mas o arquivo só abre para quem tem conta no Hub de Estudos.</p>`;
  } else if (linkSeguro) {
    abrir = `<a class="btn btn-primary" href="${escapar(arquivo.endereco)}" target="_blank" rel="noopener noreferrer">Abrir arquivo</a>`;
  }

  document.title = `${c.titulo} · Hub de Estudos`;
  const artigo = $('estudo');
  artigo.className = `estudo ${corMateria(estado.materias, c.materiaId)}`;
  artigo.innerHTML = `<div class="d-flex flex-column gap-3">
    <div class="d-flex flex-wrap align-items-center gap-2">
      ${m ? `<span class="etiqueta-mat" title="${escapar(m.nome)}">${escapar(m.sigla)}</span>` : ''}
      <span class="estudo__tipo">${TIPOS[c.tipo] || 'Material'}</span>
      ${c.revisorId ? `<span class="revisado">${icone('revisado')} Revisado por ${escapar(estado.pessoas[c.revisorId] || 'monitoria')}</span>` : '<span class="estudo__tipo">Ainda sem revisão</span>'}
    </div>
    <h1 class="titulo-pagina" id="estudo-titulo">${escapar(c.titulo)}</h1>
    <p class="estudo__meta">Publicado por <strong>${escapar(autor)}</strong> em ${dataCompleta(c.dataPublicacao)}.${m ? ` ${escapar(m.nome)}${m.periodo ? `, ${textoPeriodo(m.periodo)}` : ''}${t ? `, tema ${escapar(t.titulo)}` : ''}.` : ''}</p>
    <p class="estudo__descricao">${escapar(c.descricao)}</p>
    ${(c.palavrasChave || []).length ? `<div>
      <h2 class="titulo-4 mb-2">Palavras-chave</h2>
      <ul class="material__palavras">${c.palavrasChave.map((p) => `<li><a class="palavra" href="estudos.html?q=${encodeURIComponent(p)}" aria-label="Buscar ${escapar(p)} no catálogo">#${escapar(p)}</a></li>`).join('')}</ul>
    </div>` : ''}
    <div class="estudo__arquivo">
      <div class="estudo__arquivo-dados">
        ${icone('arquivo')}
        <div>
          <p class="estudo__arquivo-nome">${semArquivo ? 'Este material ainda não tem arquivo' : escapar(arquivo.nome || 'Arquivo sem nome')}</p>
          <p class="estudo__arquivo-info">${semArquivo ? 'Quem publicou ainda vai acrescentar o link.' : info}</p>
        </div>
      </div>
      ${abrir}
    </div>
    ${extras.length && logado ? `<div>
      <h2 class="titulo-4 mb-2">Outras páginas do estudo</h2>
      <ul class="estudo__extras">${extras.map((a) => `<li><a href="${escapar(a.endereco)}" target="_blank" rel="noopener noreferrer">${escapar(a.nome || a.endereco)}</a></li>`).join('')}</ul>
    </div>` : ''}
  </div>`;
  artigo.hidden = false;
  if (!logado) $('btn-entrar').addEventListener('click', () => Sessao.irParaLogin());
}

// ---------- ações por cargo ----------

function desenharAcoes() {
  const c = estado.conteudo;
  const u = Sessao.usuario();
  const revisar = podeRevisar(c);
  const editar = podeEditar(c);
  const excluir = podeExcluir(c);
  const area = $('area-acoes');
  area.hidden = !(revisar || editar || excluir);
  if (area.hidden) return;

  const m = materia(c.materiaId);
  const cargo = cargoNaMateria(c.materiaId);
  const textos = [];
  if (cargo) textos.push(`Você é ${cargo} de ${escapar(m ? m.sigla : 'desta matéria')}: pode revisar e excluir os materiais dessa matéria.`);
  else if (Sessao.tem('adm')) textos.push('Você é adm: pode revisar e excluir materiais de qualquer matéria.');
  if (c.autorId === u.id) textos.push('Você publicou este material: pode editar e excluir, mas a revisão fica com outro monitor ou professor.');

  $('acoes-titulo').textContent = cuidaDaMateria(c.materiaId) ? 'Ações de monitor e professor' : 'Ações de quem publicou';
  $('acoes-texto').innerHTML = textos.join(' ');
  $('acoes').innerHTML = [
    revisar && !c.revisorId ? `<button class="btn btn-primary d-inline-flex align-items-center gap-2" type="button" data-acao="revisar">${icone('revisado')} Marcar como revisado</button>` : '',
    revisar && c.revisorId ? '<button class="btn btn-outline-secondary" type="button" data-acao="tirar-revisao">Tirar revisão</button>' : '',
    // estudo em páginas HTML (saiu do Publicar estudos) é editado lá, onde as páginas aparecem
    editar && c.origem === 'publicar-estudo' ? `<a class="btn btn-outline-secondary" href="../publicarEstudo/index.html?editar=${c.id}">Editar em Publicar estudos</a>` : '',
    editar && c.origem !== 'publicar-estudo' ? `<a class="btn btn-outline-secondary" href="cadastro-estudos.html?editar=${c.id}">Editar no cadastro</a>` : '',
    excluir ? '<button class="btn btn-outline-danger" type="button" data-acao="excluir">Excluir material</button>' : ''
  ].join('');
}

function desenhar() {
  desenharMaterial();
  desenharAcoes();
}

$('acoes').addEventListener('click', async (e) => {
  const botao = e.target.closest('button[data-acao]');
  if (!botao) return;
  if (botao.dataset.acao === 'excluir') {
    abrirExclusao(botao);
    return;
  }
  const u = Sessao.usuario();
  const revisando = botao.dataset.acao === 'revisar';
  botao.disabled = true;
  try {
    estado.conteudo = await Sessao.api(`/conteudos/${estado.conteudo.id}`, {
      method: 'PATCH',
      body: JSON.stringify({ revisorId: revisando ? u.id : null })
    });
    if (revisando) estado.pessoas[u.id] = u.nome;
    avisoServidor(false);
    desenhar();
    mostrarToast(revisando ? 'Material marcado como revisado.' : 'Revisão retirada.');
    $('acoes').querySelector('[data-acao]')?.focus();
  } catch {
    botao.disabled = false;
    avisoServidor(true);
  }
});

// ---------- exclusão (modal do Bootstrap: Esc, clique fora e foco preso já vêm dele) ----------

const modal = bootstrap.Modal.getOrCreateInstance($('modal-exclusao'));
let focoAntesDoModal = null;

function abrirExclusao(origem) {
  focoAntesDoModal = origem;
  $('modal-texto').textContent = `“${estado.conteudo.titulo}” sai do catálogo de estudos. Não dá para desfazer.`;
  modal.show();
}

function fecharExclusao() {
  modal.hide();
}

$('modal-exclusao').addEventListener('shown.bs.modal', () => $('btn-cancelar-exclusao').focus());
$('modal-exclusao').addEventListener('hidden.bs.modal', () => {
  if (focoAntesDoModal && document.body.contains(focoAntesDoModal)) focoAntesDoModal.focus();
});

function naoEncontrado(titulo, texto) {
  $('estudo').hidden = true;
  $('area-acoes').hidden = true;
  if (titulo) $('nao-encontrado-titulo').textContent = titulo;
  if (texto) $('nao-encontrado-texto').textContent = texto;
  $('nao-encontrado').hidden = false;
}

$('btn-confirmar-exclusao').addEventListener('click', async () => {
  const { id, titulo } = estado.conteudo;
  const botao = $('btn-confirmar-exclusao');
  // segundo clique enquanto exclui daria 404 e mostraria erro num material já excluído
  if (botao.disabled) return;
  botao.disabled = true;
  try {
    await Sessao.api(`/conteudos/${id}`, { method: 'DELETE' });
    avisoServidor(false);
    focoAntesDoModal = null;
    fecharExclusao();
    naoEncontrado(`“${titulo}” foi excluído`, 'Ele saiu do catálogo de estudos.');
    document.title = 'Material excluído · Hub de Estudos';
    $('nao-encontrado').querySelector('a').focus();
  } catch {
    fecharExclusao();
    avisoServidor(true);
    botao.disabled = false;
  }
});

// ---------- início ----------

async function iniciar() {
  if (!ID) {
    naoEncontrado();
    return;
  }
  try {
    // todos os conteúdos: o id do acesso novo precisa ser único entre todos
    const [materias, temas, conteudos] = await Promise.all([
      Sessao.api('/materias'),
      Sessao.api('/temas'),
      Sessao.api('/conteudos')
    ]);
    estado.materias = materias;
    estado.temas = temas;
    estado.conteudo = conteudos.find((c) => c.id === ID);
    if (!estado.conteudo) {
      naoEncontrado();
      return;
    }
    estado.maiorAcessoId = Math.max(0, ...conteudos.flatMap((c) => (c.acessos || []).map((a) => a.id)));

    const ids = [...new Set([estado.conteudo.autorId, estado.conteudo.revisorId].filter(Boolean))];
    const pessoas = await Sessao.api(`/usuarios?${ids.map((id) => `id=${id}`).join('&')}`);
    estado.pessoas = Object.fromEntries(pessoas.map((p) => [p.id, p.nome]));
    desenhar();
  } catch {
    avisoServidor(true);
    return;
  }

  try {
    await registrarAcesso();
    desenharMaterial();
  } catch {
    // não deu para contar o acesso: o material continua aberto
  }
}

if (Sessao.liberada) iniciar();
