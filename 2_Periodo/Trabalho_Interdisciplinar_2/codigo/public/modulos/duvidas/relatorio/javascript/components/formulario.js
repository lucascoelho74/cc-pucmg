let idEditando = null;

const camposComErro = ['aluno', 'assunto', 'descricao', 'resposta'];

function limparErros() {
    for (const campo of camposComErro) {
        document.getElementById('erro-' + campo).hidden = true;
        document.getElementById('campo-' + campo).classList.remove('is-invalid');
    }
}

function mostrarErros(erros) {
    for (const erro of erros) {
        const aviso = document.getElementById('erro-' + erro.campo);
        aviso.textContent = erro.mensagem;
        aviso.hidden = false;
        document.getElementById('campo-' + erro.campo).classList.add('is-invalid');
    }
    if (erros.length > 0) {
        document.getElementById('campo-' + erros[0].campo).focus();
    }
}

function preencherSelectsDoFormulario(turmaId) {
    let alunos = '<option value="">Escolha o aluno</option>';
    for (const aluno of turmaService.alunosDaTurma(turmaId)) {
        alunos += `<option value="${aluno.id}">${protegerTexto(aluno.nome)}</option>`;
    }
    document.getElementById('campo-aluno').innerHTML = alunos;

    let temas = '<option value="0">Sem tema</option>';
    for (const tema of turmaService.temasDaTurma(turmaId)) {
        temas += `<option value="${tema.id}">${protegerTexto(tema.titulo)}</option>`;
    }
    document.getElementById('campo-tema').innerHTML = temas;
}

function abrirFormulario(duvida, turmaId, temaPadrao) {
    limparErros();
    preencherSelectsDoFormulario(turmaId);

    if (duvida) {
        idEditando = duvida.id;
        document.getElementById('form-titulo').textContent = 'Editar dúvida #' + duvida.id;
        // quem perguntou pode não estar mais como aluno da turma (ex.: virou monitor):
        // sem a opção dele, o campo ficava vazio e a dúvida não salvava
        const campoAluno = document.getElementById('campo-aluno');
        if (!turmaService.alunosDaTurma(turmaId).some(aluno => aluno.id === duvida.autorId)) {
            campoAluno.add(new Option(turmaService.nomeDoUsuario(duvida.autorId), duvida.autorId));
        }
        campoAluno.value = duvida.autorId;
        document.getElementById('campo-tema').value = relatorioService.temaDaDuvida(duvida, turmaService.temasDaTurma(turmaId));
        document.getElementById('campo-assunto').value = duvida.assunto;
        document.getElementById('campo-descricao').value = duvida.descricao;
        document.getElementById('campo-situacao').value = duvida.situacao;
        if (duvida.respostas.length > 0) {
            document.getElementById('campo-resposta').value = duvida.respostas[0].texto;
        } else {
            document.getElementById('campo-resposta').value = '';
        }
    } else {
        idEditando = null;
        document.getElementById('form-duvida').reset();
        document.getElementById('form-titulo').textContent = 'Registrar dúvida';
        document.getElementById('campo-tema').value = temaPadrao;
        document.getElementById('campo-situacao').value = 2;
    }

    bootstrap.Modal.getOrCreateInstance(document.getElementById('modal-form')).show();
}

function fecharFormulario() {
    bootstrap.Modal.getOrCreateInstance(document.getElementById('modal-form')).hide();
    idEditando = null;
}

function lerFormulario(turmaId) {
    return {
        autorId: Number(document.getElementById('campo-aluno').value),
        turmaId: turmaId,
        temaId: Number(document.getElementById('campo-tema').value),
        assunto: document.getElementById('campo-assunto').value.trim(),
        descricao: document.getElementById('campo-descricao').value.trim(),
        situacao: Number(document.getElementById('campo-situacao').value),
        resposta: document.getElementById('campo-resposta').value.trim(),
        monitorId: config.usuarioLogado
    };
}
