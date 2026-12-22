// Painel de desempenho de quem entrou: primeiro o que tem para entregar, depois como está em cada matéria

// quantas entregas aparecem no topo (o resto fica no calendário)
const LIMITE_ENTREGAS = 6;

document.addEventListener('DOMContentLoaded', async () => {
  // Página exige login comum: sem sessão o sessao.js já está levando para o login
  if (typeof Sessao !== 'undefined' && !Sessao.liberada) return;
  const usuario = typeof Sessao !== 'undefined' ? Sessao.usuario() : null;

  // uma requisição por vez: API.falhou diz se a última falhou
  const { materias, cursadas, falhou } = await carregarCursadas(usuario);
  if (falhou) {
    mostrarFalha();
    return;
  }
  if (!cursadas.length) {
    mostrarSemMatricula();
    return;
  }

  const cadastro = await API.getUsuario(usuario.id);
  mostrarIntro(usuario, cadastro, cursadas);

  const eventos = await API.getEventos();
  const falhaEventos = API.falhou;
  const entregas = proximasEntregas(eventos, cursadas.map(c => c.materia.id));
  mostrarEntregas(entregas, materias, falhaEventos);

  const atividades = await API.getAtividades(usuario.id);
  const falhaAtividades = API.falhou;

  // cada matéria com as notas e as entregas dela
  const linhas = cursadas.map(c => ({
    ...c,
    atividades: atividades.filter(a => String(a.turmaId) === String(c.turma.id)),
    entregas: entregas.filter(ev => String(ev.materiaId) === String(c.materia.id)),
    faltas: situacaoFaltas(c.turma, c.vinculo)
  }));

  mostrarResumo(linhas);
  mostrarIndicadores(linhas, entregas, falhaAtividades, falhaEventos);
  mostrarAvisosFaltas(linhas, materias);
  mostrarLegenda(linhas);
  mostrarMaterias(linhas, materias, falhaAtividades, falhaEventos);
});

function mostrarFalha() {
  const lista = document.getElementById('deliveriesList');
  if (lista) lista.innerHTML = '<li class="sem-evento">Não foi possível carregar as entregas.</li>';
  const corpo = document.getElementById('subjectsContainer');
  if (corpo) corpo.innerHTML = '<tr><td colspan="6" class="sem-evento py-4">Não foi possível carregar as matérias.</td></tr>';
}

// professor, adm ou conta sem turma: nada de notas de outra pessoa, só o aviso
function mostrarSemMatricula() {
  document.getElementById('conteudoDesempenho').hidden = true;
  document.getElementById('semMatriculaTitulo').textContent = TEXTO_SEM_MATRICULA.titulo;
  document.getElementById('semMatriculaTexto').textContent = TEXTO_SEM_MATRICULA.texto;
  document.getElementById('semMatricula').hidden = false;
}

// "Semestre 2026/2 de Arthur Victor, Ciência da Computação (2º período)."
function mostrarIntro(usuario, cadastro, cursadas) {
  const intro = document.getElementById('intro');
  if (!intro || !usuario) return;

  const turma = cursadas[0].turma;
  const nome = (cadastro && cadastro.nome) || usuario.nome;
  let frase = turma.ano && turma.semestre_letivo
    ? `Semestre ${turma.ano}/${turma.semestre_letivo} de ${nome}`
    : `Desempenho de ${nome}`;
  if (cadastro && cadastro.curso) {
    frase += `, ${cadastro.curso}`;
    if (Number(cadastro.periodo) > 0) frase += ` (${cadastro.periodo}º período)`;
  }
  intro.textContent = `${frase}.`;
  intro.hidden = false;
}

function mostrarEntregas(entregas, materias, falhou) {
  const lista = document.getElementById('deliveriesList');
  if (!lista) return;

  if (!entregas.length) {
    lista.innerHTML = `<li class="sem-evento">${falhou
      ? 'Não foi possível carregar as entregas.'
      : 'Nenhuma entrega marcada no calendário das suas matérias.'}</li>`;
    return;
  }

  lista.innerHTML = entregas.slice(0, LIMITE_ENTREGAS).map(ev => {
    const materia = materias.find(m => String(m.id) === String(ev.materiaId)) || {};
    const titulo = escapeHtml(ev.titulo);
    const tipo = NOMES_TIPOS[ev.tipo] || '';
    const data = escapeHtml(textoDataEntrega(ev));
    const prazo = prazoProximo(ev);
    const dataHtml = prazo
      ? `<span class="selo-prazo ${prazo}">${data}</span>`
      : `<span class="entregas__data">${data}</span>`;

    return `
      <li class="entregas__item">
        ${dataHtml}
        <span class="entregas__texto">
          <a class="entregas__titulo" href="materia.html?id=${encodeURIComponent(ev.materiaId)}">${titulo}</a>
          ${tipo && !String(ev.titulo || '').toLowerCase().startsWith(tipo.toLowerCase()) ?`<span class="entregas__tipo">${tipo}</span>` : ''}
        </span>
        ${etiquetaMateria(materias, ev.materiaId, materia.sigla)}
      </li>
    `;
  }).join('');

  document.getElementById('entregasMais').hidden = entregas.length <= LIMITE_ENTREGAS;
}

// "No semestre: 76,5 de 115 pontos já avaliados, 67% de aproveitamento."
function mostrarResumo(linhas) {
  const resumo = document.getElementById('resumoSemestre');
  if (!resumo) return;

  const total = somaPontos(linhas.flatMap(l => l.atividades));
  if (total.avaliados <= 0) return;
  resumo.textContent = `No semestre: ${formatarNumero(total.obtidos)} de ${formatarNumero(total.avaliados)} pontos já avaliados, ${total.perc}% de aproveitamento.`;
  resumo.hidden = false;
}

// cartões do topo: matérias, aproveitamento do semestre, próximas entregas e faltas perto do limite
function mostrarIndicadores(linhas, entregas, falhaAtividades, falhaEventos) {
  const escrever = (id, valor, nota) => {
    const el = document.getElementById(id);
    if (el) el.textContent = valor;
    const n = document.getElementById(`${id}-nota`);
    if (n && nota !== undefined) n.textContent = nota;
  };

  escrever('ind-materias', linhas.length, linhas.map(l => l.materia.sigla).join(', '));

  const total = somaPontos(linhas.flatMap(l => l.atividades));
  if (falhaAtividades) escrever('ind-aproveitamento', '–', 'As notas não carregaram');
  else if (total.avaliados <= 0) escrever('ind-aproveitamento', '–', 'Nenhuma nota lançada ainda');
  else escrever('ind-aproveitamento', `${total.perc}%`, `${formatarNumero(total.obtidos)} de ${formatarNumero(total.avaliados)} pontos avaliados`);

  if (falhaEventos) escrever('ind-entregas', '–', 'O calendário não carregou');
  else {
    const semana = entregas.filter(ev => diasAte(ev.data) <= 7).length;
    escrever('ind-entregas', entregas.length, entregas.length ? `${semana} nos próximos 7 dias` : 'Nada marcado no calendário');
  }

  const perto = linhas.filter(l => l.faltas.perto);
  escrever('ind-faltas', perto.length, perto.length ? perto.map(l => l.materia.sigla).join(', ') : 'Nenhuma matéria em risco');
}

// a legenda da tabela diz os números quando todas as turmas usam os mesmos
function mostrarLegenda(linhas) {
  const legenda = document.getElementById('legendaMaterias');
  if (!legenda) return;
  const metas = [...new Set(linhas.map(l => metaDaTurma(l.turma)))];
  const permitidas = [...new Set(linhas.map(l => l.faltas.permitidoPct))];
  const meta = metas.length === 1 ? `a nota de aprovação, ${metas[0]}%` : 'a nota de aprovação da turma';
  const faltas = permitidas.length === 1 ? `quantas a turma permite (${permitidas[0]}% das aulas)` : 'quantas a turma permite';
  legenda.textContent = `Aproveitamento é a parte dos pontos já avaliados que você obteve; o traço na barra marca ${meta}. ` +
    `Faltas: as suas e ${faltas}. Entregas: as marcadas no calendário de hoje em diante.`;
}

function mostrarMaterias(linhas, materias, falhaAtividades, falhaEventos) {
  const corpo = document.getElementById('subjectsContainer');
  if (!corpo) return;

  corpo.innerHTML = linhas.map(({ materia, turma, atividades, entregas, faltas: f }) => {
    const sigla = escapeHtml(materia.sigla);
    const meta = metaDaTurma(turma);
    const pontos = somaPontos(atividades);

    let notas;
    if (falhaAtividades) {
      notas = '<td colspan="2" class="texto-suave" data-rotulo="Notas">Não carregaram</td>';
    } else if (pontos.avaliados <= 0) {
      notas = '<td colspan="2" class="texto-suave" data-rotulo="Notas">Sem notas lançadas</td>';
    } else {
      notas = `
        <td class="text-nowrap" data-rotulo="Pontos"><span><span class="numero">${formatarNumero(pontos.obtidos)}</span> de ${formatarNumero(pontos.avaliados)}</span></td>
        <td data-rotulo="Aproveitamento"><div>${barraAproveitamento(pontos.perc, meta, `Aproveitamento em ${materia.sigla}`)}</div></td>
      `;
    }

    let faltas = `<span class="numero">${f.faltas}</span> de ${f.limite}`;
    if (f.perto) faltas += '<br><span class="selo selo--aviso mt-1">Perto do limite</span>';

    const qtdEntregas = falhaEventos ? '<span class="texto-suave">Não carregaram</span>' : `<span class="numero">${entregas.length}</span>`;

    return `
      <tr>
        <td class="celula-materia">
          <div class="materia-nome">
            ${etiquetaMateria(materias, materia.id, materia.sigla)}
            <span>${escapeHtml(materia.nome)}</span>
          </div>
        </td>
        ${notas}
        <td class="text-nowrap" data-rotulo="Faltas"><span>${faltas}</span></td>
        <td data-rotulo="Entregas">${qtdEntregas}</td>
        <td class="text-end celula-abrir">
          <a href="materia.html?id=${encodeURIComponent(materia.id)}">Abrir<span class="visually-hidden"> ${sigla}</span></a>
        </td>
      </tr>
    `;
  }).join('');
}

// matéria com faltas perto do limite vira um aviso com o número de faltas
function mostrarAvisosFaltas(linhas, materias) {
  const area = document.getElementById('avisosFaltas');
  if (!area) return;

  area.innerHTML = linhas
    .filter(l => l.faltas.perto)
    .map(({ materia, faltas: f }) => `
      <div class="alert alert-warning d-flex gap-2" role="alert">
        ${icone('aviso')}
        <div>
          <p class="fw-semibold mb-1">Faltas perto do limite em ${etiquetaMateria(materias, materia.id, materia.sigla)} ${escapeHtml(materia.nome)}</p>
          <p class="mb-0">${escapeHtml(textoFaltas(f))}</p>
        </div>
      </div>
    `).join('');
}
