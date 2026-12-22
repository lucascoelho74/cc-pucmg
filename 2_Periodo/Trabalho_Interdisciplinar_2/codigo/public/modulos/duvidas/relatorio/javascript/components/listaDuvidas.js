// como no cadastro de dúvidas: só "Na fila" pede atenção e vira selo (hub.css);
// as outras situações são texto na cor do estado, com um ponto antes (.situacao no duvidas.css)
function marcaSituacao(situacao) {
    const nome = protegerTexto(duvidaService.situacoes[situacao] || 'Sem situação');
    if (situacao === 1) {
        return `<span class="selo selo--aviso">${nome}</span>`;
    }
    return `<span class="situacao sit-${situacao}">${nome}</span>`;
}

function mostrarDuvidasDoTema(duvidas, linhasTemas, temaEscolhido, temasDaMateria) {
    const linha = linhasTemas.find(l => l.id === temaEscolhido);
    const lista = [];
    for (const duvida of duvidas) {
        if (relatorioService.temaDaDuvida(duvida, temasDaMateria) === temaEscolhido) {
            lista.push(duvida);
        }
    }
    lista.sort((a, b) => b.dataHoraAbertura.localeCompare(a.dataHoraAbertura));

    document.getElementById('titulo-lista').textContent = 'Dúvidas de ' + linha.titulo;

    if (lista.length === 0) {
        document.getElementById('tema-escolhido').textContent = 'Nenhuma dúvida deste tema no período escolhido.';
        document.getElementById('lista-duvidas').innerHTML = '';
        document.getElementById('lista-duvidas').hidden = true;
        return;
    }

    document.getElementById('lista-duvidas').hidden = false;
    document.getElementById('tema-escolhido').textContent =
        textoQuantidade(lista.length, 'dúvida', 'dúvidas') + ', ' + textoQuantidade(linha.respondidas, 'respondida', 'respondidas') +
        ' e ' + textoQuantidade(linha.resolvidas, 'resolvida', 'resolvidas') + '.';

    let html = '';
    for (const duvida of lista) {
        const data = new Date(duvida.dataHoraAbertura);
        let tempo = '';
        if (relatorioService.foiRespondida(duvida)) {
            tempo = '<span>resposta em ' + textoTempo(relatorioService.minutosAteResposta(duvida)) + '</span>';
        }
        html += `
            <li class="list-group-item px-0 bg-transparent d-flex flex-wrap flex-sm-nowrap align-items-start gap-2">
                <span class="numero text-secondary">#${duvida.id}</span>
                <div class="flex-grow-1">
                    <p class="fw-semibold mb-1">${protegerTexto(duvida.assunto)}</p>
                    <div class="d-flex flex-wrap align-items-center gap-2 legenda text-secondary">
                        <span>${protegerTexto(turmaService.nomeDoUsuario(duvida.autorId))} perguntou em ${diaMes(data)}</span>
                        ${marcaSituacao(duvida.situacao)}
                        ${tempo}
                    </div>
                </div>
                <div class="d-flex gap-1 ms-auto d-print-none">
                    <button class="btn btn-outline-secondary btn-sm" type="button" data-acao="editar" data-id="${duvida.id}">Editar</button>
                    <button class="btn btn-outline-danger btn-sm" type="button" data-acao="excluir" data-id="${duvida.id}">Excluir</button>
                </div>
            </li>`;
    }
    document.getElementById('lista-duvidas').innerHTML = html;
}
