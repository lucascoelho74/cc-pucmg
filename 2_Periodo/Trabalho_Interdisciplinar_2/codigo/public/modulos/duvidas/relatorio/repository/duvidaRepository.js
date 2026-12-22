const duvidaRepository = {
    listarPorTurma(turmaId) {
        return api.buscar('/duvidas?turmaId=' + turmaId);
    },

    buscarPorId(id) {
        return api.buscar('/duvidas/' + id);
    },

    criar(duvida) {
        return api.enviar('/duvidas', 'POST', duvida);
    },

    atualizar(id, duvida) {
        return api.enviar('/duvidas/' + id, 'PUT', duvida);
    },

    excluir(id) {
        return api.enviar('/duvidas/' + id, 'DELETE');
    }
};
