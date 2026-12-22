const relatorioService = {
    foiRespondida(duvida) {
        return duvida.respostas.length > 0;
    },

    minutosAteResposta(duvida) {
        const abertura = new Date(duvida.dataHoraAbertura);
        const resposta = new Date(duvida.respostas[0].dataHora);
        return (resposta - abertura) / 60000;
    },

    inicioDoPeriodo(dias) {
        if (dias === 0) {
            return new Date(config.inicioSemestre);
        }
        const hoje = inicioDoDia(new Date());
        return somarDias(hoje, -(dias - 1));
    },

    filtrarPeriodo(duvidas, inicio, fim) {
        const resultado = [];
        for (const duvida of duvidas) {
            const data = new Date(duvida.dataHoraAbertura);
            if (data >= inicio && (fim === undefined || data < fim)) {
                resultado.push(duvida);
            }
        }
        return resultado;
    },

    calcularIndicadores(duvidas) {
        const resultado = {
            total: duvidas.length,
            respondidas: 0,
            resolvidas: 0,
            semResposta: 0,
            naFila: 0,
            tempoMedio: 0
        };
        let somaMinutos = 0;
        for (const duvida of duvidas) {
            if (relatorioService.foiRespondida(duvida)) {
                resultado.respondidas++;
                somaMinutos += relatorioService.minutosAteResposta(duvida);
            } else {
                resultado.semResposta++;
            }
            if (duvida.situacao === 4) {
                resultado.resolvidas++;
            }
            if (duvida.situacao === 1) {
                resultado.naFila++;
            }
        }
        if (resultado.respondidas > 0) {
            resultado.tempoMedio = somaMinutos / resultado.respondidas;
        }
        return resultado;
    },

    temaDaDuvida(duvida, temasDaMateria) {
        for (const tema of temasDaMateria) {
            if (tema.id === duvida.temaId) {
                return tema.id;
            }
        }
        return 0;
    },

    contarPorTema(duvidas, temasDaMateria) {
        const linhas = [];
        for (const tema of temasDaMateria) {
            linhas.push({ id: tema.id, titulo: tema.titulo, ordem: tema.ordem, total: 0, respondidas: 0, semResposta: 0, resolvidas: 0 });
        }
        const semTema = { id: 0, titulo: 'Sem tema', ordem: 999, total: 0, respondidas: 0, semResposta: 0, resolvidas: 0 };

        for (const duvida of duvidas) {
            let linha = linhas.find(l => l.id === duvida.temaId);
            if (!linha) {
                linha = semTema;
            }
            linha.total++;
            if (relatorioService.foiRespondida(duvida)) {
                linha.respondidas++;
            } else {
                linha.semResposta++;
            }
            if (duvida.situacao === 4) {
                linha.resolvidas++;
            }
        }

        if (semTema.total > 0) {
            linhas.push(semTema);
        }
        for (const linha of linhas) {
            linha.porcentagem = porcentagem(linha.total, duvidas.length);
        }
        return linhas;
    },

    ordenarLinhas(linhas, coluna, crescente) {
        const copia = linhas.slice();
        copia.sort((a, b) => {
            let resultado;
            if (coluna === 'titulo') {
                resultado = a.titulo.localeCompare(b.titulo, 'pt-BR');
            } else {
                resultado = a[coluna] - b[coluna];
            }
            if (!crescente) {
                resultado = -resultado;
            }
            if (resultado === 0) {
                resultado = a.ordem - b.ordem;
            }
            return resultado;
        });
        return copia;
    },

    contarPorSituacao(duvidas) {
        const ordem = [4, 3, 5, 2, 1];
        const resultado = [];
        for (const situacao of ordem) {
            let quantidade = 0;
            for (const duvida of duvidas) {
                if (duvida.situacao === situacao) {
                    quantidade++;
                }
            }
            resultado.push({ situacao: situacao, quantidade: quantidade });
        }
        return resultado;
    },

    contarPorTempo(duvidas, inicio, dias) {
        const hoje = inicioDoDia(new Date());
        const pedacos = [];

        if (dias === 7) {
            for (let i = 0; i < 7; i++) {
                const dia = somarDias(inicio, i);
                pedacos.push({
                    inicio: dia,
                    fim: somarDias(dia, 1),
                    rotulo: nomesDias[dia.getDay()] + ' ' + diaMes(dia),
                    titulo: diaMesAno(dia)
                });
            }
        } else {
            let comeco = segundaDaSemana(inicio);
            while (comeco <= hoje) {
                const domingo = somarDias(comeco, 6);
                pedacos.push({
                    inicio: comeco,
                    fim: somarDias(comeco, 7),
                    rotulo: diaMes(comeco),
                    titulo: 'Semana de ' + diaMes(comeco) + ' a ' + diaMes(domingo)
                });
                comeco = somarDias(comeco, 7);
            }
        }

        for (const pedaco of pedacos) {
            pedaco.quantidade = relatorioService.filtrarPeriodo(duvidas, pedaco.inicio, pedaco.fim).length;
        }
        return pedacos;
    }
};
