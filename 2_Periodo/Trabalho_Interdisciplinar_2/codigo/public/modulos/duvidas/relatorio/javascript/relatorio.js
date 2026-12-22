let minhasTurmas = [];
let duvidasDaTurma = [];
let duvidasDoPeriodo = [];
let linhasTemas = [];

let turmaEscolhida = null;
let diasEscolhidos = 0;
let temaEscolhido = null;
let colunaOrdem = 'total';
let ordemCrescente = false;

const campoTurma = document.getElementById('turma');

function turmaDoEndereco() {
    const parametros = new URLSearchParams(window.location.search);
    return Number(parametros.get('turma'));
}

function preencherTurmas() {
    if (Sessao.tem('adm')) {
        minhasTurmas = turmaService.turmas;
    } else {
        minhasTurmas = turmaService.turmasDoProfessor(config.usuarioLogado);
    }

    let html = '';
    for (const turma of minhasTurmas) {
        html += `<option value="${turma.id}">${protegerTexto(turmaService.nomeDaTurma(turma))}</option>`;
    }
    campoTurma.innerHTML = html;

    const turmaPedida = turmaDoEndereco();
    if (minhasTurmas.some(t => t.id === turmaPedida)) {
        campoTurma.value = turmaPedida;
    }
}

function mostrarPeriodo(inicio) {
    const hoje = new Date();
    const turma = turmaService.acharTurma(turmaEscolhida);
    document.getElementById('periodo-texto').textContent =
        turmaService.siglaDaTurma(turma) + ', de ' + diaMesAno(inicio) + ' a ' + diaMesAno(hoje);
    document.getElementById('rodape-relatorio').textContent =
        'Relatório gerado em ' + diaMesAno(hoje) + ' às ' + horaMinuto(hoje) + ' por ' + turmaService.nomeDoUsuario(config.usuarioLogado) + '.';
}

function mostrarTemaEscolhido() {
    mostrarGraficoTemas(linhasTemas, temaEscolhido);
    mostrarTabela(linhasTemas, duvidasDoPeriodo, temaEscolhido, colunaOrdem, ordemCrescente);
    mostrarDuvidasDoTema(duvidasDoPeriodo, linhasTemas, temaEscolhido, turmaService.temasDaTurma(turmaEscolhida));
}

function atualizarRelatorio() {
    const inicio = relatorioService.inicioDoPeriodo(diasEscolhidos);
    duvidasDoPeriodo = relatorioService.filtrarPeriodo(duvidasDaTurma, inicio);

    mostrarPeriodo(inicio);
    mostrarIndicadores(duvidasDoPeriodo, duvidasDaTurma, inicio, diasEscolhidos);

    const semDuvidas = duvidasDoPeriodo.length === 0;
    document.getElementById('vazio').hidden = !semDuvidas;
    document.getElementById('graficos').hidden = semDuvidas;
    if (semDuvidas) {
        return;
    }

    linhasTemas = relatorioService.contarPorTema(duvidasDoPeriodo, turmaService.temasDaTurma(turmaEscolhida));
    const temaAindaTem = linhasTemas.some(l => l.id === temaEscolhido && l.total > 0);
    if (!temaAindaTem) {
        temaEscolhido = relatorioService.ordenarLinhas(linhasTemas, 'total', false)[0].id;
    }

    mostrarGraficoSituacao(duvidasDoPeriodo);
    mostrarGraficoSemanas(duvidasDoPeriodo, inicio, diasEscolhidos);
    mostrarTemaEscolhido();
}

async function carregarDuvidas() {
    try {
        duvidasDaTurma = await duvidaRepository.listarPorTurma(turmaEscolhida);
    } catch (erro) {
        mostrarErroServidor();
        return;
    }
    esconderErroServidor();
    atualizarRelatorio();
}

function escolherTema(id) {
    temaEscolhido = id;
    mostrarTemaEscolhido();
}

function novaDuvida() {
    let temaPadrao = 0;
    if (temaEscolhido !== null) {
        temaPadrao = temaEscolhido;
    }
    abrirFormulario(null, turmaEscolhida, temaPadrao);
}

async function salvarFormulario(evento) {
    evento.preventDefault();
    limparErros();

    const dados = lerFormulario(turmaEscolhida);
    const erros = duvidaService.validar(dados);
    if (erros.length > 0) {
        mostrarErros(erros);
        return;
    }

    const botao = document.getElementById('btn-salvar');
    // guardado antes do await: fechar a janela durante o envio zera o idEditando
    const id = idEditando;
    botao.disabled = true;
    try {
        const salva = await duvidaService.salvar(dados, id);
        if (id) {
            mostrarToast('Dúvida #' + salva.id + ' alterada.');
        } else {
            mostrarToast('Dúvida #' + salva.id + ' registrada.');
        }
        if (salva.temaId) {
            temaEscolhido = salva.temaId;
        } else {
            temaEscolhido = 0;
        }
        fecharFormulario();
        await carregarDuvidas();
    } catch (erro) {
        if (id && erro.status === 404) {
            fecharFormulario();
            mostrarToast('A dúvida #' + id + ' não existe mais: ela foi excluída pelo aluno.');
            await carregarDuvidas();
        } else {
            // a janela fica aberta para o texto digitado não se perder
            mostrarToast('Não foi possível salvar. Confira se o servidor está rodando (npm start) e tente de novo.');
        }
    }
    botao.disabled = false;
}

async function confirmarExclusao() {
    const id = idExcluindo;
    if (!id) {
        return;
    }
    fecharExclusao();
    try {
        await duvidaService.excluir(id);
        mostrarToast('Dúvida #' + id + ' excluída.');
        await carregarDuvidas();
    } catch (erro) {
        if (erro.status === 404) {
            mostrarToast('A dúvida #' + id + ' já tinha sido excluída.');
            await carregarDuvidas();
        } else {
            mostrarErroServidor();
        }
    }
}

campoTurma.addEventListener('change', () => {
    window.location.href = config.paginaRelatorio + '?turma=' + campoTurma.value;
});

document.getElementById('periodo').addEventListener('click', evento => {
    const botao = evento.target.closest('button[data-dias]');
    if (!botao) {
        return;
    }
    diasEscolhidos = Number(botao.dataset.dias);
    const botoes = document.querySelectorAll('#periodo button');
    for (const b of botoes) {
        b.setAttribute('aria-pressed', b === botao ? 'true' : 'false');
        b.classList.toggle('active', b === botao);
    }
    atualizarRelatorio();
});

document.getElementById('grafico-temas').addEventListener('click', evento => {
    const barra = evento.target.closest('button[data-tema]');
    if (barra) {
        escolherTema(Number(barra.dataset.tema));
    }
});

document.getElementById('cabecalho-tabela').addEventListener('click', evento => {
    const botao = evento.target.closest('button[data-coluna]');
    if (!botao) {
        return;
    }
    const coluna = botao.dataset.coluna;
    if (coluna === colunaOrdem) {
        ordemCrescente = !ordemCrescente;
    } else {
        colunaOrdem = coluna;
        ordemCrescente = coluna === 'titulo';
    }
    mostrarTabela(linhasTemas, duvidasDoPeriodo, temaEscolhido, colunaOrdem, ordemCrescente);
});

document.getElementById('tabela-corpo').addEventListener('click', evento => {
    const linha = evento.target.closest('tr[data-tema]');
    if (linha) {
        escolherTema(Number(linha.dataset.tema));
    }
});

document.getElementById('tabela-corpo').addEventListener('keydown', evento => {
    const linha = evento.target.closest('tr[data-tema]');
    if (linha && evento.key === 'Enter') {
        escolherTema(Number(linha.dataset.tema));
    }
});

document.getElementById('tabela-corpo').addEventListener('mouseover', evento => {
    const linha = evento.target.closest('tr[data-tema]');
    if (linha) {
        destacarBarra(linha.dataset.tema);
    }
});

document.getElementById('tabela-corpo').addEventListener('mouseleave', () => {
    destacarBarra('');
});

document.getElementById('lista-duvidas').addEventListener('click', evento => {
    const botao = evento.target.closest('button[data-acao]');
    if (!botao) {
        return;
    }
    const duvida = duvidasDaTurma.find(d => d.id === Number(botao.dataset.id));
    if (!duvida) {
        return;
    }
    if (botao.dataset.acao === 'editar') {
        abrirFormulario(duvida, turmaEscolhida, 0);
    } else {
        abrirExclusao(duvida);
    }
});

document.getElementById('btn-nova').addEventListener('click', novaDuvida);
document.getElementById('btn-nova-vazio').addEventListener('click', novaDuvida);

document.getElementById('form-duvida').addEventListener('submit', salvarFormulario);

document.getElementById('form-duvida').addEventListener('input', evento => {
    const campo = evento.target;
    campo.classList.remove('is-invalid');
    const aviso = document.getElementById(campo.id.replace('campo-', 'erro-'));
    if (aviso) {
        aviso.hidden = true;
    }
});

document.getElementById('btn-confirmar-exclusao').addEventListener('click', confirmarExclusao);

document.getElementById('modal-form').addEventListener('shown.bs.modal', () => {
    document.getElementById('campo-aluno').focus();
});

document.getElementById('modal-form').addEventListener('hidden.bs.modal', () => {
    idEditando = null;
});

document.getElementById('modal-excluir').addEventListener('shown.bs.modal', () => {
    document.getElementById('btn-cancelar-exclusao').focus();
});

document.getElementById('modal-excluir').addEventListener('hidden.bs.modal', () => {
    idExcluindo = null;
});

document.getElementById('btn-imprimir').addEventListener('click', () => {
    window.print();
});

async function iniciar() {
    try {
        await turmaService.carregar();
    } catch (erro) {
        mostrarErroServidor();
        document.getElementById('graficos').hidden = true;
        return;
    }

    preencherTurmas();
    if (minhasTurmas.length === 0) {
        document.getElementById('vazio-titulo').textContent = 'Você não acompanha nenhuma turma';
        document.getElementById('vazio-texto').textContent = 'O relatório aparece para os professores das turmas.';
        document.getElementById('btn-nova-vazio').hidden = true;
        document.getElementById('vazio').hidden = false;
        document.getElementById('graficos').hidden = true;
        return;
    }

    turmaEscolhida = Number(campoTurma.value);
    await carregarDuvidas();
}

// o nome, as iniciais e o Sair do cabeçalho vêm do sessao.js (data-sessao no menu)
if (Sessao.liberada) {
    window.addEventListener('load', iniciar);
}
