let idExcluindo = null;

function abrirExclusao(duvida) {
    idExcluindo = duvida.id;
    document.getElementById('excluir-texto').textContent =
        'A dúvida #' + duvida.id + ' (“' + duvida.assunto + '”) sai do relatório e não dá para desfazer.';
    bootstrap.Modal.getOrCreateInstance(document.getElementById('modal-excluir')).show();
}

function fecharExclusao() {
    bootstrap.Modal.getOrCreateInstance(document.getElementById('modal-excluir')).hide();
    idExcluindo = null;
}
