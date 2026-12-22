function mostrarTabela(linhasTemas, duvidas, temaEscolhido, coluna, crescente) {
    let html = '';
    for (const linha of relatorioService.ordenarLinhas(linhasTemas, coluna, crescente)) {
        let classe = '';
        if (linha.id === temaEscolhido) {
            classe = 'table-active fw-semibold';
        }
        html += `
            <tr data-tema="${linha.id}" class="${classe}" tabindex="0">
                <td>${protegerTexto(linha.titulo)}</td>
                <td class="text-end">${linha.total}</td>
                <td class="text-end">${linha.respondidas}</td>
                <td class="text-end">${linha.semResposta}</td>
                <td class="text-end">${linha.porcentagem}%</td>
            </tr>`;
    }
    document.getElementById('tabela-corpo').innerHTML = html;

    const numeros = relatorioService.calcularIndicadores(duvidas);
    document.getElementById('tabela-rodape').innerHTML = `
        <tr>
            <td>Total</td>
            <td class="text-end">${numeros.total}</td>
            <td class="text-end">${numeros.respondidas}</td>
            <td class="text-end">${numeros.semResposta}</td>
            <td class="text-end">100%</td>
        </tr>`;

    const titulos = document.querySelectorAll('#cabecalho-tabela th');
    for (const th of titulos) {
        const botao = th.querySelector('button[data-coluna]');
        if (!botao.dataset.rotulo) {
            botao.dataset.rotulo = botao.textContent;
        }
        if (botao.dataset.coluna !== coluna) {
            th.setAttribute('aria-sort', 'none');
            botao.textContent = botao.dataset.rotulo;
        } else if (crescente) {
            th.setAttribute('aria-sort', 'ascending');
            botao.textContent = botao.dataset.rotulo + ' ▲';
        } else {
            th.setAttribute('aria-sort', 'descending');
            botao.textContent = botao.dataset.rotulo + ' ▼';
        }
    }
}
