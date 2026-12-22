const turmaService = {
    usuarios: [],
    materias: [],
    temas: [],
    turmas: [],

    async carregar() {
        turmaService.usuarios = await turmaRepository.listarUsuarios();
        turmaService.materias = await turmaRepository.listarMaterias();
        turmaService.temas = await turmaRepository.listarTemas();
        turmaService.turmas = await turmaRepository.listarTurmas();
    },

    acharTurma(id) {
        return turmaService.turmas.find(t => t.id === id);
    },

    acharMateria(id) {
        return turmaService.materias.find(m => m.id === id);
    },

    nomeDoUsuario(id) {
        const usuario = turmaService.usuarios.find(u => u.id === id);
        if (usuario) {
            return usuario.nome;
        }
        return 'Aluno ' + id;
    },

    nomeDaTurma(turma) {
        const materia = turmaService.acharMateria(turma.materiaId);
        // opção do <select>: "AEDS2 · Algoritmos e Estruturas de Dados II, turma 1"
        return materia.sigla + ' · ' + materia.nome + ', turma ' + turma.identificacao;
    },

    // "AEDS2, turma 1"
    siglaDaTurma(turma) {
        const materia = turmaService.acharMateria(turma.materiaId);
        return materia.sigla + ', turma ' + turma.identificacao;
    },

    turmasDoProfessor(usuarioId) {
        const lista = [];
        for (const turma of turmaService.turmas) {
            for (const vinculo of turma.usuarios) {
                if (vinculo.usuarioId === usuarioId && vinculo.roleId === 3 && vinculo.situacao === 2) {
                    lista.push(turma);
                }
            }
        }
        return lista;
    },

    temasDaTurma(turmaId) {
        const turma = turmaService.acharTurma(turmaId);
        return turmaService.temas.filter(t => t.materiaId === turma.materiaId);
    },

    alunosDaTurma(turmaId) {
        const turma = turmaService.acharTurma(turmaId);
        const alunos = [];
        for (const vinculo of turma.usuarios) {
            if (vinculo.roleId === 1) {
                alunos.push({ id: vinculo.usuarioId, nome: turmaService.nomeDoUsuario(vinculo.usuarioId) });
            }
        }
        return alunos;
    }
};
