const duvidaService = {
    situacoes: {
        1: 'Na fila',
        2: 'Aguardando resposta',
        3: 'Respondida',
        4: 'Resolvida',
        5: 'Fechada'
    },

    validar(dados) {
        const erros = [];
        if (!dados.autorId) {
            erros.push({ campo: 'aluno', mensagem: 'Escolha o aluno que fez a pergunta.' });
        }
        if (dados.assunto.length < 5) {
            erros.push({ campo: 'assunto', mensagem: 'O assunto precisa ter pelo menos 5 letras.' });
        }
        if (dados.descricao.length < 10) {
            erros.push({ campo: 'descricao', mensagem: 'A descrição precisa ter pelo menos 10 letras.' });
        }
        if (dados.situacao >= 3 && dados.resposta === '') {
            erros.push({ campo: 'resposta', mensagem: 'Para essa situação, escreva a resposta do monitor.' });
        }
        if (dados.situacao < 3 && dados.resposta !== '') {
            erros.push({ campo: 'resposta', mensagem: 'Dúvida na fila ou aguardando não tem resposta. Apague a resposta ou escolha Respondida.' });
        }
        return erros;
    },

    montarDuvida(dados, duvidaAntiga) {
        let duvida;
        if (duvidaAntiga) {
            duvida = duvidaAntiga;
        } else {
            duvida = {
                tipo: 1,
                dataHoraAbertura: dataHoraAgora(),
                respostas: [],
                marcacoesUteis: []
            };
        }

        duvida.autorId = dados.autorId;
        duvida.turmaId = dados.turmaId;
        duvida.assunto = dados.assunto;
        duvida.descricao = dados.descricao;
        duvida.situacao = dados.situacao;

        if (dados.temaId > 0) {
            duvida.temaId = dados.temaId;
        } else {
            delete duvida.temaId;
        }

        if (dados.situacao === 4) {
            duvida.resolvida = true;
        } else {
            duvida.resolvida = null;
        }

        if (dados.resposta === '') {
            duvida.respostas = [];
        } else if (duvida.respostas.length > 0) {
            duvida.respostas[0].texto = dados.resposta;
        } else {
            duvida.respostas.push({ autorId: dados.monitorId, texto: dados.resposta, dataHora: dataHoraAgora() });
        }

        return duvida;
    },

    async salvar(dados, id) {
        if (id) {
            const antiga = await duvidaRepository.buscarPorId(id);
            const duvida = duvidaService.montarDuvida(dados, antiga);
            return await duvidaRepository.atualizar(id, duvida);
        }
        const nova = duvidaService.montarDuvida(dados, null);
        return await duvidaRepository.criar(nova);
    },

    async excluir(id) {
        await duvidaRepository.excluir(id);
    }
};
