const api = {
    async buscar(url) {
        const resposta = await fetch(config.apiUrl + url);
        if (!resposta.ok) {
            const erro = new Error('Erro ' + resposta.status);
            erro.status = resposta.status;
            throw erro;
        }
        const dados = await resposta.json();
        return dados;
    },

    async enviar(url, metodo, objeto) {
        const opcoes = {
            method: metodo,
            headers: { 'Content-Type': 'application/json' }
        };
        if (objeto) {
            opcoes.body = JSON.stringify(objeto);
        }
        const resposta = await fetch(config.apiUrl + url, opcoes);
        if (!resposta.ok) {
            const erro = new Error('Erro ' + resposta.status);
            erro.status = resposta.status;
            throw erro;
        }
        const dados = await resposta.json();
        return dados;
    }
};
