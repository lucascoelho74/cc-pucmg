// Correção de uma atividade: resultado, comentário do professor e o gabarito comentado de cada questão.
// exercicio.html?id=<id da atividade>. Abre só a atividade da própria pessoa; monitor e professor
// abrem também as das turmas em que são da equipe (o servidor confere o mesmo e responde 404).

document.addEventListener('DOMContentLoaded', async () => {
  // Página exige login comum: sem sessão o sessao.js já está levando para o login
  if (typeof Sessao !== 'undefined' && !Sessao.liberada) return;
  const usuario = typeof Sessao !== 'undefined' ? Sessao.usuario() : null;

  const urlParams = new URLSearchParams(window.location.search);
  await loadExerciseDetails(usuario, urlParams.get('id'));
});

// a pessoa pode ver esta atividade? a dela, a das turmas em que é monitor ou professor, ou adm
function podeVer(usuario, atividade) {
  if (!usuario || !atividade) return false;
  if (String(atividade.usuarioId) === String(usuario.id)) return true;
  if ((usuario.cargos || []).includes('adm')) return true;
  return (usuario.turmas || []).some(v => (v.cargo === 'monitor' || v.cargo === 'professor') && String(v.turmaId) === String(atividade.turmaId));
}

async function loadExerciseDetails(usuario, id) {
  const atividade = await API.getAtividade(id);

  if (!atividade || !atividade.id || !podeVer(usuario, atividade)) {
    // 404 é "não encontrada" (inclusive a de outra pessoa); rede/erro HTTP já ganhou o aviso do api.js no topo
    if (API.falhou) {
      renderExerciseUnavailable('Não foi possível carregar a correção', 'Os dados não chegaram do servidor', 'Veja o aviso acima e tente de novo.');
    } else {
      renderExerciseUnavailable(
        'Atividade não encontrada',
        'Não há correção sua com este endereço',
        'Abra a atividade pela página da matéria, na lista de atividades corrigidas.'
      );
    }
    return;
  }

  const propria = String(atividade.usuarioId) === String(usuario.id);

  const correcao = await API.getCorrecao(atividade.id);
  const falhaCorrecao = API.falhou;

  // matéria e turma só servem para a etiqueta, a meta e o "voltar": se falharem, ficam neutros
  const materias = await API.getMaterias();
  const turmas = await API.getTurmas();
  const turma = turmas.find(t => String(t.id) === String(atividade.turmaId)) || null;
  const materia = turma ? materias.find(m => String(m.id) === String(turma.materiaId)) : null;

  // monitor ou professor vendo a correção de um aluno: o nome dele no topo
  let nomeDoAluno = '';
  if (!propria) {
    const nomes = await API.getNomes([atividade.usuarioId]);
    nomeDoAluno = nomes[String(atividade.usuarioId)] || '';
  }

  updateHeader(atividade, materia, materias, propria, nomeDoAluno);
  updateScoreSummary(atividade, correcao, turma);
  if (falhaCorrecao) {
    document.getElementById('questionsContainer').innerHTML = '<p class="sem-evento">Não foi possível carregar as questões.</p>';
  } else {
    renderQuestions(correcao ? correcao.questoes : [], propria);
  }
}

// Sem atividade: o título diz o que houve e o bloco vazio diz o que fazer
function renderExerciseUnavailable(titulo, chamada, texto) {
  document.getElementById('exerciseTitle').textContent = titulo;
  document.getElementById('exerciseDescription').hidden = true;
  document.getElementById('conteudoExercicio').hidden = true;
  document.getElementById('exercicioVazioTitulo').textContent = chamada;
  document.getElementById('exercicioVazioTexto').textContent = texto;
  document.getElementById('exercicioVazio').hidden = false;
  document.title = `${titulo} · Hub de Estudos`;
}

function updateHeader(atividade, materia, materias, propria, nomeDoAluno) {
  const subject = document.getElementById('exerciseSubject');
  const subjectBadge = document.getElementById('exerciseSubjectBadge');
  const subjectName = document.getElementById('exerciseSubjectName');
  const titleEl = document.getElementById('exerciseTitle');
  const descEl = document.getElementById('exerciseDescription');
  const backBtn = document.getElementById('btnBackToMateria');
  const backLabel = document.getElementById('btnBackToMateriaLabel');

  if (materia) {
    subjectBadge.textContent = materia.sigla;
    const cor = classeCorMateria(materias, materia.id);
    if (cor) subjectBadge.classList.add(cor);
    // ao lado da sigla: o nome da matéria, ou de quem é a atividade quando quem vê é da equipe
    subjectName.textContent = propria || !nomeDoAluno ? materia.nome : `Atividade de ${nomeDoAluno}`;
    subject.hidden = false;
  }

  titleEl.textContent = atividade.titulo || 'Correção do exercício';
  descEl.textContent = atividade.descricao || '';
  descEl.hidden = !atividade.descricao;
  if (atividade.titulo) document.title = `${atividade.titulo} · Hub de Estudos`;

  // o "voltar" leva à matéria de quem cursa; quem é da equipe volta ao painel
  if (materia && propria) {
    backBtn.href = `materia.html?id=${encodeURIComponent(materia.id)}`;
    backLabel.textContent = `Voltar para ${materia.sigla}`;
  }
}

function updateScoreSummary(atividade, correcao, turma) {
  const earned = Number(atividade.nota) || 0;
  const total = Number(atividade.valor) || 0;
  const perc = percentual(earned, total);
  const meta = metaDaTurma(turma);
  const naMeta = perc >= meta;

  document.getElementById('scoreEarned').textContent = `${formatarNumero(earned)} de ${formatarNumero(total)} pontos`;

  // a situação vem escrita, não só na cor; só "abaixo da meta" pede atenção e ganha selo
  document.getElementById('scorePercent').innerHTML = `
    ${perc}%${naMeta
      ? `<span class="texto-sucesso">, meta de ${meta}% atingida</span>`
      : ` <span class="selo selo--aviso ms-1">Abaixo da meta de ${meta}%</span>`}
  `;

  const questoes = correcao && Array.isArray(correcao.questoes) ? correcao.questoes : [];
  document.getElementById('scoreQuestionsRatio').textContent = questoes.length
    ? `${questoes.filter(q => q.acertou).length} de ${questoes.length}`
    : 'Sem questões';
  document.getElementById('exerciseDateSubmit').textContent = dataBr(atividade.dataEnvio) || 'Sem data';
  document.getElementById('exerciseDateCorrection').textContent = dataBr(atividade.dataCorrecao) || 'Sem data';
  document.getElementById('professorFeedbackText').textContent =
    (correcao && correcao.comentario) || 'O professor não deixou comentário nesta correção.';
}

function renderQuestions(questoes, propria) {
  const container = document.getElementById('questionsContainer');
  if (!container) return;

  if (!Array.isArray(questoes) || questoes.length === 0) {
    container.innerHTML = '<p class="sem-evento">Nenhuma questão cadastrada nesta atividade.</p>';
    return;
  }

  // quem é da equipe lê a resposta "do aluno", não "sua"
  const rotuloMarcada = propria ? 'Sua resposta' : 'Resposta do aluno';
  const quem = propria ? 'Você' : 'O aluno';

  container.innerHTML = questoes.map(q => {
    const idTitulo = `questao-${escapeHtml(q.numero)}`;
    const peso = Number(q.peso) || 0;
    const obtida = Number(q.nota) || 0;

    // "Certa" é texto na cor de sucesso; "Errada" pede atenção e ganha selo
    const situacao = q.acertou
      ? `<span class="questao__certa">${icone('certo', 'ic ic--16')}Certa</span>`
      : `<span class="selo selo--perigo">${icone('errado')}Errada</span>`;
    // nota parcial (certa sem o valor todo, ou errada com alguma nota) vem escrita ao lado
    const parcial = (q.acertou && obtida !== peso) || (!q.acertou && obtida > 0)
      ? `<span class="legenda texto-suave">${formatarNumero(obtida)} de ${textoPontos(peso)}</span>`
      : '';

    const alternativas = (Array.isArray(q.alternativas) ? q.alternativas : []).map(alt => {
      const marcada = alt.letra === q.respostaAluno;
      let classe = '';
      let rotulo = '';

      // só a alternativa marcada e a certa se destacam; o rótulo diz o que é cada uma
      if (alt.correta) {
        classe = ' certa';
        rotulo = marcada ? rotuloMarcada : 'Resposta certa';
      } else if (marcada) {
        classe = ' marcada-errada';
        rotulo = rotuloMarcada;
      }

      const explicacao = !alt.correta && alt.explicacaoErro
        ? `<p class="alternativa__explicacao">${escapeHtml(alt.explicacaoErro)}</p>`
        : '';

      return `
        <li class="alternativa${classe}">
          <div class="alternativa__linha">
            <span class="alternativa__letra">${escapeHtml(alt.letra)}</span>
            <span class="alternativa__texto">${escapeHtml(alt.texto)}</span>
            ${rotulo ? `<span class="alternativa__rotulo">${rotulo}</span>` : ''}
          </div>
          ${explicacao}
        </li>
      `;
    }).join('');

    // quem acertou não precisa de rodapé: o "Certa" do topo já diz
    const certa = escapeHtml(q.respostaCorreta || '');
    let rodape = '';
    if (!q.acertou) {
      rodape = q.respostaAluno
        ? `${quem} marcou ${escapeHtml(q.respostaAluno)}; a certa é ${certa}.`
        : `${quem} não marcou nenhuma alternativa; a certa é ${certa}.`;
    }

    return `
      <article class="caixa" aria-labelledby="${idTitulo}">
        <div class="questao__topo">
          <h3 class="titulo-4 mb-0" id="${idTitulo}">Questão ${escapeHtml(q.numero)} <span class="questao__peso">(${textoPontos(peso)})</span></h3>
          <div class="questao__situacao">${situacao}${parcial}</div>
        </div>
        <p class="questao__enunciado">${escapeHtml(q.enunciado)}</p>
        <ol class="alternativas" aria-label="Alternativas da questão ${escapeHtml(q.numero)}">${alternativas}</ol>
        ${rodape ? `<p class="questao__rodape">${rodape}</p>` : ''}
      </article>
    `;
  }).join('');
}

// 4 -> "4 pontos"; 1 -> "1 ponto"; 3.75 -> "3,75 pontos"
function textoPontos(valor) {
  return `${formatarNumero(valor)} ${Number(valor) === 1 ? 'ponto' : 'pontos'}`;
}
