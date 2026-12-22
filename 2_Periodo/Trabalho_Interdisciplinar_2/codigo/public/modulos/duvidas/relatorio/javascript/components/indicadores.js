function mostrarIndicadores(duvidasDoPeriodo, duvidasDaTurma, inicio, dias) {
    const numeros = relatorioService.calcularIndicadores(duvidasDoPeriodo);

    document.getElementById('ind-total').textContent = numeros.total;
    if (dias === 0) {
        document.getElementById('ind-total-nota').textContent = 'desde o início do semestre';
    } else {
        const inicioAnterior = somarDias(inicio, -dias);
        const anteriores = relatorioService.filtrarPeriodo(duvidasDaTurma, inicioAnterior, inicio).length;
        const diferenca = numeros.total - anteriores;
        let texto = 'igual aos ' + dias + ' dias anteriores';
        if (diferenca > 0) {
            texto = diferenca + ' a mais que nos ' + dias + ' dias anteriores';
        }
        if (diferenca < 0) {
            texto = (-diferenca) + ' a menos que nos ' + dias + ' dias anteriores';
        }
        document.getElementById('ind-total-nota').textContent = texto;
    }

    document.getElementById('ind-respondidas').textContent = porcentagem(numeros.respondidas, numeros.total) + '%';
    if (numeros.respondidas > 0) {
        document.getElementById('ind-respondidas-nota').textContent =
            textoQuantidade(numeros.respondidas, 'dúvida', 'dúvidas') + '; a primeira resposta sai em ' + textoTempo(numeros.tempoMedio) + ', em média';
    } else {
        document.getElementById('ind-respondidas-nota').textContent = 'nenhuma resposta no período';
    }

    document.getElementById('ind-resolvidas').textContent = porcentagem(numeros.resolvidas, numeros.total) + '%';
    document.getElementById('ind-resolvidas-nota').textContent = textoQuantidade(numeros.resolvidas, 'confirmada', 'confirmadas') + ' pelo aluno';

    document.getElementById('ind-sem-resposta').textContent = numeros.semResposta;
    let notaSemResposta = 'aguardando um monitor';
    if (numeros.semResposta === 0) {
        notaSemResposta = 'todas foram respondidas';
    } else if (numeros.naFila > 0) {
        notaSemResposta = numeros.naFila + ' na fila, ' + (numeros.naFila === 1 ? 'enviada' : 'enviadas') + ' fora do horário';
    }
    document.getElementById('ind-sem-resposta-nota').textContent = notaSemResposta;
}
