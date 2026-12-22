// gráficos feitos com HTML e CSS (duvidas.css), sem biblioteca: as cores vêm dos tokens da equipe
// (barras de uma série só em --acao; situação com as cores de estado)

function mostrarGraficoTemas(linhasTemas, temaEscolhido) {
    const linhas = relatorioService.ordenarLinhas(linhasTemas, 'total', false);
    let maior = 0;
    for (const linha of linhas) {
        if (linha.total > maior) {
            maior = linha.total;
        }
    }

    let html = '';
    for (const linha of linhas) {
        let largura = 0;
        if (maior > 0) {
            largura = linha.total * 100 / maior;
        }
        const escolhida = linha.id === temaEscolhido;
        html += `
            <button class="grafico-temas__item${escolhida ? ' grafico-temas__item--escolhido' : ''}" type="button" data-tema="${linha.id}" aria-pressed="${escolhida}" title="${textoQuantidade(linha.respondidas, 'respondida', 'respondidas')} e ${linha.semResposta} sem resposta">
                <span class="grafico-temas__nome">${protegerTexto(linha.titulo)}</span>
                <span class="grafico-temas__trilha" role="presentation"><span class="grafico-temas__barra" style="width: ${largura}%"></span></span>
                <span class="grafico-temas__valor">${linha.total}</span>
            </button>`;
    }
    document.getElementById('grafico-temas').innerHTML = html;
}

function destacarBarra(temaId) {
    const barras = document.querySelectorAll('#grafico-temas [data-tema]');
    for (const barra of barras) {
        barra.classList.toggle('grafico-temas__item--destaque', barra.dataset.tema === temaId);
    }
}

// classe de cor de cada situação (duvidas.css): 1 na fila, 2 aguardando, 3 respondida, 4 resolvida, 5 fechada
function classeSituacao(situacao) {
    return 'sit-' + situacao;
}

function mostrarGraficoSituacao(duvidas) {
    const total = duvidas.length;
    const partes = relatorioService.contarPorSituacao(duvidas);

    let barra = '';
    let legenda = '';
    for (const parte of partes) {
        const nome = duvidaService.situacoes[parte.situacao];
        if (parte.quantidade > 0) {
            barra += `<div class="progress" role="progressbar" aria-label="${nome}" aria-valuenow="${parte.quantidade}" aria-valuemin="0" aria-valuemax="${total}" style="width: ${parte.quantidade * 100 / total}%" title="${nome}: ${parte.quantidade}"><div class="progress-bar ${classeSituacao(parte.situacao)}"></div></div>`;
        }
        legenda += `
            <li class="legenda-situacao__item">
                <span class="ponto-situacao ${classeSituacao(parte.situacao)}" aria-hidden="true"></span>
                <span>${nome}</span>
                <span class="legenda-situacao__numeros"><b>${parte.quantidade}</b> (${porcentagem(parte.quantidade, total)}%)</span>
            </li>`;
    }
    document.getElementById('grafico-situacao').innerHTML = barra;
    document.getElementById('legenda-situacao').innerHTML = legenda;
    document.getElementById('situacao-total').textContent = textoQuantidade(total, 'dúvida', 'dúvidas');
}

function mostrarGraficoSemanas(duvidas, inicio, dias) {
    const pedacos = relatorioService.contarPorTempo(duvidas, inicio, dias);
    if (dias === 7) {
        document.getElementById('titulo-semanas').textContent = 'Dúvidas por dia';
        document.getElementById('dica-semanas').textContent = 'Cada coluna é um dia';
    } else {
        document.getElementById('titulo-semanas').textContent = 'Dúvidas por semana';
        document.getElementById('dica-semanas').textContent = 'Cada coluna é uma semana, de segunda a domingo';
    }

    let maior = 0;
    for (const pedaco of pedacos) {
        if (pedaco.quantidade > maior) {
            maior = pedaco.quantidade;
        }
    }

    let html = '';
    for (const pedaco of pedacos) {
        let altura = 0;
        if (maior > 0) {
            altura = pedaco.quantidade * 85 / maior;
        }
        html += `
            <div class="coluna-tempo" title="${pedaco.titulo}: ${textoQuantidade(pedaco.quantidade, 'dúvida', 'dúvidas')}">
                <div class="coluna-tempo__area">
                    <span class="coluna-tempo__valor">${pedaco.quantidade}</span>
                    <span class="coluna-tempo__barra" style="height: ${altura}%"></span>
                </div>
                <span class="coluna-tempo__rotulo">${pedaco.rotulo}</span>
            </div>`;
    }
    document.getElementById('grafico-semanas').innerHTML = html;
}
