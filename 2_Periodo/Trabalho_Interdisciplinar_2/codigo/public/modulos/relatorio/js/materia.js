// Página de uma matéria que a pessoa cursa: pontos, faltas, materiais do catálogo e atividades corrigidas.
// O endereço leva o id da matéria no banco (materia.html?id=21); a sigla (?id=AEDS2) também vale.

// quantos materiais do catálogo aparecem (o resto fica no catálogo)
const LIMITE_MATERIAIS = 5;

document.addEventListener('DOMContentLoaded', async () => {
  // Página exige login comum: sem sessão o sessao.js já está levando para o login
  if (typeof Sessao !== 'undefined' && !Sessao.liberada) return;
  const usuario = typeof Sessao !== 'undefined' ? Sessao.usuario() : null;

  const urlParams = new URLSearchParams(window.location.search);
  // sem ?id= abre a primeira matéria da lista
  const idPedido = (urlParams.get('id') || '').trim() || null;

  await iniciarMateria(usuario, idPedido);
});

async function iniciarMateria(usuario, idPedido) {
  const { materias, cursadas, falhou } = await carregarCursadas(usuario);

  if (falhou) {
    renderSubjectUnavailable('Matéria indisponível', 'Os dados não chegaram do servidor', 'Veja o aviso acima e tente de novo.');
    return;
  }
  if (!cursadas.length) {
    renderSubjectUnavailable('Desempenho', TEXTO_SEM_MATRICULA.titulo, TEXTO_SEM_MATRICULA.texto);
    return;
  }

  const buscado = String(idPedido ?? '').toLowerCase();
  const atual = idPedido === null
    ? cursadas[0]
    : cursadas.find(c => String(c.materia.id) === buscado || String(c.materia.sigla || '').toLowerCase() === buscado);

  // matéria que a pessoa não cursa (ou que não existe): avisa em vez de abrir outra no lugar
  if (!atual) {
    setupNavPills(cursadas, null);
    renderSubjectUnavailable(
      'Matéria não encontrada',
      'Você não cursa esta matéria',
      'Escolha uma das suas matérias acima ou volte ao painel de desempenho.'
    );
    return;
  }

  const { materia, turma, vinculo } = atual;
  setupNavPills(cursadas, materia.id);
  updateSubjectHeader(materia, materias);

  // professor(es) da turma, pelo vínculo em turmas[].usuarios[]
  const professores = (turma.usuarios || []).filter(v => v.roleId === 3 && v.situacao === VINCULO_ATIVO).map(v => v.usuarioId);
  const nomes = await API.getNomes(professores);
  renderTeacher(professores.map(id => nomes[String(id)]).filter(Boolean));

  const eventos = await API.getEventos();
  const entregas = API.falhou ? null : proximasEntregas(eventos, [materia.id]);

  const todas = await API.getAtividades(usuario.id);
  const falhaAtividades = API.falhou;
  const atividades = todas
    .filter(a => String(a.turmaId) === String(turma.id))
    .sort((a, b) => String(b.dataEnvio || '').localeCompare(String(a.dataEnvio || '')));

  renderPoints(atividades, turma, entregas, falhaAtividades);
  renderAttendance(turma, vinculo);

  const conteudos = await API.getConteudos(materia.id);
  renderTopics(conteudos, materia, API.falhou);

  if (falhaAtividades) renderActivitiesMessage('Não foi possível carregar as atividades desta matéria.');
  else renderActivitiesList(atividades, turma);
}

// Linha única de aviso na tabela de atividades (texto entra por textContent)
function renderActivitiesMessage(mensagem) {
  const tbody = document.getElementById('activitiesTableBody');
  if (!tbody) return;
  tbody.innerHTML = '<tr><td colspan="4" class="sem-evento py-4"></td></tr>';
  tbody.querySelector('td').textContent = mensagem;
}

// Sem matéria para mostrar: título diz o que houve e o bloco vazio diz o que fazer
function renderSubjectUnavailable(titulo, chamada, texto) {
  const titleEl = document.getElementById('subjectTitle');
  const teacherEl = document.getElementById('subjectTeacher');
  if (titleEl) titleEl.textContent = titulo;
  if (teacherEl) teacherEl.hidden = true;
  document.title = `${titulo} · Hub de Estudos`;

  const conteudo = document.getElementById('conteudoMateria');
  if (conteudo) conteudo.hidden = true;

  const vazio = document.getElementById('materiaVazia');
  if (vazio) {
    document.getElementById('materiaVaziaTitulo').textContent = chamada;
    document.getElementById('materiaVaziaTexto').textContent = texto;
    vazio.hidden = false;
  }
}

function setupNavPills(cursadas, activeId) {
  const navContainer = document.getElementById('subjectNavPills');
  if (!navContainer) return;

  navContainer.innerHTML = cursadas.map(({ materia: m }) => {
    const isActive = String(m.id) === String(activeId);
    return `
      <li class="nav-item">
        <a class="nav-link ${isActive ? 'active' : ''}" ${isActive ? 'aria-current="page"' : ''}
           title="${escapeHtml(m.nome)}" href="materia.html?id=${encodeURIComponent(m.id)}">${escapeHtml(m.sigla)}</a>
      </li>
    `;
  }).join('');
}

function updateSubjectHeader(materia, materias) {
  const badgeEl = document.getElementById('subjectBadge');
  const titleEl = document.getElementById('subjectTitle');

  if (badgeEl) {
    badgeEl.textContent = materia.sigla;
    const cor = classeCorMateria(materias, materia.id);
    if (cor) badgeEl.classList.add(cor);
    badgeEl.hidden = false;
  }
  if (titleEl) titleEl.textContent = materia.nome;
  document.title = `${materia.nome} · Hub de Estudos`;
}

// "Professora: Helena Duarte" / "Professores: A e B"
function renderTeacher(nomes) {
  const teacherEl = document.getElementById('subjectTeacher');
  if (!teacherEl) return;
  if (!nomes.length) {
    teacherEl.hidden = true;
    return;
  }
  const lista = nomes.length > 1 ? `${nomes.slice(0, -1).join(', ')} e ${nomes[nomes.length - 1]}` : nomes[0];
  teacherEl.textContent = `${nomes.length > 1 ? 'Professores' : 'Professor da turma'}: ${lista}`;
  teacherEl.hidden = false;
}

// pontos obtidos, perdidos e ainda não avaliados numa barra só, com o número escrito ao lado
function renderPoints(atividades, turma, entregas, falhou) {
  const area = document.getElementById('subjectPoints');
  if (!area) return;

  if (falhou) {
    area.innerHTML = '<p class="sem-evento">Não foi possível carregar as notas.</p>';
    return;
  }

  const total = TOTAL_PONTOS;
  const meta = metaDaTurma(turma);
  const { obtidos, avaliados, perc } = somaPontos(atividades);
  const perdidos = Math.max(0, avaliados - obtidos);
  const restantes = Math.max(0, total - avaliados);

  let textoEntregas = '';
  if (entregas) {
    textoEntregas = entregas.length === 0
      ? 'Nenhuma entrega marcada no calendário.'
      : `${plural(entregas.length, 'entrega marcada', 'entregas marcadas')} no calendário de hoje em diante.`;
  }

  if (avaliados <= 0) {
    area.innerHTML = `<p class="resumo mb-0">Nenhuma nota lançada ainda. A matéria vale ${formatarNumero(total)} pontos no semestre. ${textoEntregas}</p>`;
    return;
  }

  const largura = valor => `${Math.min(100, (valor / total) * 100)}%`;

  area.innerHTML = `
    <p class="resumo mb-3">
      ${formatarNumero(obtidos)} de ${formatarNumero(avaliados)} pontos já avaliados (${perc}% de aproveitamento).
      Faltam ${formatarNumero(restantes)} pontos para avaliar, de ${formatarNumero(total)} no semestre. ${textoEntregas}
    </p>
    ${perc < meta ? `<p class="mb-3"><span class="selo selo--aviso">Abaixo da meta de ${meta}%</span></p>` : ''}
    <div class="progress-stacked barra-pontos">
      <div class="progress" role="progressbar" aria-label="Pontos obtidos" aria-valuenow="${obtidos}" aria-valuemin="0" aria-valuemax="${total}" style="width: ${largura(obtidos)}">
        <div class="progress-bar obtidos"></div>
      </div>
      <div class="progress" role="progressbar" aria-label="Pontos perdidos" aria-valuenow="${perdidos}" aria-valuemin="0" aria-valuemax="${total}" style="width: ${largura(perdidos)}">
        <div class="progress-bar perdidos"></div>
      </div>
    </div>
    <ul class="legenda-barra">
      <li class="obtidos">Obtidos: ${formatarNumero(obtidos)}</li>
      <li class="perdidos">Perdidos: ${formatarNumero(Math.round(perdidos * 100) / 100)}</li>
      <li>Ainda não avaliados: ${formatarNumero(restantes)}</li>
    </ul>
  `;
}

// faltas do vínculo da pessoa na turma; perto do limite vira aviso
function renderAttendance(turma, vinculo) {
  const area = document.getElementById('subjectAttendance');
  if (!area) return;

  const f = situacaoFaltas(turma, vinculo);
  if (!f.aulas) {
    area.innerHTML = '<p class="sem-evento">A turma ainda não tem o total de aulas cadastrado.</p>';
    return;
  }
  const texto = textoFaltas(f);

  area.innerHTML = f.perto
    ? `
      <div class="alert alert-warning d-flex gap-2 mb-0" role="alert">
        ${icone('aviso')}
        <div>
          <p class="fw-semibold mb-1">Faltas perto do limite</p>
          <p class="mb-0">${escapeHtml(texto)}</p>
        </div>
      </div>
    `
    : `<p class="resumo mb-0">${escapeHtml(texto)}</p>`;
}

// os materiais mais novos da matéria no catálogo (modulos/estudos)
function renderTopics(conteudos, materia, falhou) {
  const lista = document.getElementById('subjectTopics');
  if (!lista) return;

  if (!conteudos.length) {
    lista.innerHTML = `<li class="sem-evento">${falhou
      ? 'Não foi possível carregar os materiais.'
      : 'Nenhum material desta matéria no catálogo ainda.'}</li>`;
    return;
  }

  lista.innerHTML = conteudos.slice(0, LIMITE_MATERIAIS).map(c => `
    <li>
      <a class="topicos__titulo" href="../estudos/estudo.html?id=${encodeURIComponent(c.id)}">${escapeHtml(c.titulo)}</a>
      <span class="topicos__tipo">${escapeHtml(TIPOS_MATERIAL[c.tipo] || 'Material')}</span>
    </li>
  `).join('');

  if (conteudos.length > LIMITE_MATERIAIS) {
    document.getElementById('topicosMaisLink').href = `../estudos/estudos.html?materia=${encodeURIComponent(materia.id)}`;
    document.getElementById('topicosMaisLink').textContent = `Ver os ${conteudos.length} materiais no catálogo`;
    document.getElementById('topicosMais').hidden = false;
  }
}

function renderActivitiesList(atividades, turma) {
  const tbody = document.getElementById('activitiesTableBody');
  const countEl = document.getElementById('activitiesCountBadge');
  if (!tbody) return;

  if (atividades.length === 0) {
    if (countEl) countEl.hidden = true;
    renderActivitiesMessage('Nenhuma atividade corrigida nesta matéria até agora.');
    return;
  }

  if (countEl) {
    const n = atividades.length;
    countEl.textContent = `${plural(n, 'atividade corrigida', 'atividades corrigidas')}. Abra uma para ver a correção de cada questão.`;
  }

  const meta = metaDaTurma(turma);
  tbody.innerHTML = atividades.map(ativ => {
    const perc = percentual(ativ.nota, ativ.valor);
    const titulo = escapeHtml(ativ.titulo || `Atividade ${ativ.id}`);
    const corrigida = dataBr(ativ.dataCorrecao);

    return `
      <tr>
        <td class="celula-materia">
          <span class="fw-semibold">${titulo}</span>
          ${corrigida ? `<div class="legenda texto-suave">Corrigida em ${corrigida}</div>` : ''}
        </td>
        <td class="text-nowrap" data-rotulo="Nota"><span><span class="numero">${formatarNumero(ativ.nota)}</span> de ${formatarNumero(ativ.valor)}</span></td>
        <td data-rotulo="Aproveitamento"><div>${barraAproveitamento(perc, meta, `Aproveitamento em ${ativ.titulo || ''}`)}</div></td>
        <td class="text-end celula-abrir">
          <a class="btn btn-outline-primary btn-sm text-nowrap" href="exercicio.html?id=${encodeURIComponent(ativ.id)}">Ver correção<span class="visually-hidden">: ${titulo}</span></a>
        </td>
      </tr>
    `;
  }).join('');
}
