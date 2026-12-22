const turmaRepository = {
    listarTurmas() {
        return api.buscar('/turmas');
    },

    listarMaterias() {
        return api.buscar('/materias');
    },

    listarTemas() {
        return api.buscar('/temas');
    },

    listarUsuarios() {
        return api.buscar('/usuarios');
    }
};
