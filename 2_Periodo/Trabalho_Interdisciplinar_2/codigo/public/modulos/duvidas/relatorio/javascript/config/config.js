const config = {
    apiUrl: '',
    paginaRelatorio: window.location.pathname,
    usuarioLogado: 0,
    inicioSemestre: '2026-08-03T00:00:00'
};

if (Sessao.usuario()) {
    config.usuarioLogado = Sessao.usuario().id;
}
