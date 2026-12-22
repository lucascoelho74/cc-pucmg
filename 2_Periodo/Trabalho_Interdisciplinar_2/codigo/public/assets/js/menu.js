// Topo comum do Hub de Estudos (reunião de 24/11/2026): o mesmo menu em todas as páginas.
//
// Como usar: logo depois de <body>, com a chave da página atual em data-ativo:
//   <script src="../../assets/js/menu.js" data-ativo="duvidas"></script>
// O <nav> entra no lugar do script, antes do resto da página; o rodapé com o link
// "Sobre o projeto e contas de teste" entra no fim do <body>.
// Precisa do sessao.js no <head> (área [data-sessao] e links por cargo) e do
// bootstrap.bundle no fim da página (menu hambúrguer e o "Gerenciar").
//
// Para mudar um link do menu, mude só aqui: as páginas não têm cópia do menu.

(() => {
  const INICIO = '/modulos/estudos/estudos.html';

  // chave · texto · endereço. "Estudos" é o início do site.
  const LINKS = [
    ['estudos', 'Estudos', INICIO],
    ['duvidas', 'Dúvidas', '/modulos/duvidas/cadastro-duvidas.html'],
    ['monitoria', 'Monitoria', '/modulos/horarios/consulta-horarios.html'],
    ['calendario', 'Calendário', '/modulos/calendario/calendario-academico.html'],
    ['enquetes', 'Enquetes', '/modulos/enquetes/index.html'],
    ['desempenho', 'Desempenho', '/modulos/relatorio/index.html']
  ];

  // só para a equipe: ficam no menu "Gerenciar", escondidos para quem não tem o cargo
  const EQUIPE = [
    ['publicar', 'Publicar estudos', '/modulos/publicarEstudo/index.html', 'monitor professor'],
    ['cadastro-estudos', 'Cadastro de estudos', '/modulos/estudos/cadastro-estudos.html', 'monitor professor'],
    ['cadastro-eventos', 'Cadastro de eventos', '/modulos/calendario/cadastro-eventos.html', 'monitor professor'],
    ['cadastro-horarios', 'Cadastro de horários', '/modulos/horarios/cadastro-horarios.html', 'monitor professor'],
    ['relatorio-duvidas', 'Relatório de dúvidas', '/modulos/duvidas/relatorio/pages/relatorio.html', 'professor']
  ];

  const script = document.currentScript;
  const ativo = (script && script.dataset.ativo) || '';

  // ---------- tema claro / escuro ----------
  // O tema é o atributo data-bs-theme do <html>: o Bootstrap troca as cores dele e o hub.css troca
  // as nossas (bloco "tema escuro"). A escolha fica no localStorage e volta na próxima visita.
  const CHAVE_TEMA = 'hub.tema';

  function temaSalvo() {
    try {
      return localStorage.getItem(CHAVE_TEMA) === 'dark' ? 'dark' : 'light';
    } catch {
      return 'light'; // sem localStorage (modo privado de alguns navegadores): fica no claro
    }
  }

  function aplicarTema(tema) {
    document.documentElement.setAttribute('data-bs-theme', tema);
    const botao = document.getElementById('botao-tema');
    if (!botao) return;
    const escuro = tema === 'dark';
    botao.setAttribute('aria-pressed', String(escuro));
    botao.title = escuro ? 'Voltar para o tema claro' : 'Usar o tema escuro';
    botao.setAttribute('aria-label', botao.title);
  }

  // chamada pelo onclick do botão do topo
  function trocarTema() {
    const novo = document.documentElement.getAttribute('data-bs-theme') === 'dark' ? 'light' : 'dark';
    aplicarTema(novo);
    try {
      localStorage.setItem(CHAVE_TEMA, novo);
    } catch {
      // sem localStorage o tema vale só até sair da página
    }
  }

  // aplica antes de montar o topo: o menu.js roda no começo do <body>, então a página já nasce
  // no tema certo, sem piscar branco antes de ficar escura
  aplicarTema(temaSalvo());

  // sem o sessao.js (ou visitante), nenhum link de equipe aparece
  function temCargo(cargos) {
    return typeof Sessao !== 'undefined' && Sessao.tem(...cargos.split(' '));
  }

  function atual(chave) {
    return chave === ativo ? ' active" aria-current="page' : '';
  }

  const itens = LINKS.map(([chave, texto, href]) =>
    `<li class="nav-item"><a class="nav-link${atual(chave)}" href="${href}">${texto}</a></li>`).join('');

  const equipeVisivel = EQUIPE.filter(([, , , cargos]) => temCargo(cargos));
  const equipeAtiva = EQUIPE.some(([chave]) => chave === ativo);
  const gerenciar = equipeVisivel.length === 0 ? '' : `
          <li class="nav-item dropdown" data-so-cargos="monitor professor">
            <a class="nav-link dropdown-toggle${equipeAtiva ? ' active' : ''}" href="#" role="button" data-bs-toggle="dropdown" aria-expanded="false">Gerenciar</a>
            <ul class="dropdown-menu">
              ${equipeVisivel.map(([chave, texto, href, cargos]) =>
                `<li data-so-cargos="${cargos}"><a class="dropdown-item${atual(chave)}" href="${href}">${texto}</a></li>`).join('')}
            </ul>
          </li>`;

  const topo = `
  <header class="hub-topo d-print-none">
    <nav class="navbar navbar-expand-xl border-bottom" aria-label="Principal">
      <div class="container">
        <a class="navbar-brand" href="${INICIO}">Hub de Estudos</a>
        <button class="btn botao-tema order-xl-last" type="button" id="botao-tema" aria-pressed="false">
          <svg class="ic" viewBox="0 0 24 24" aria-hidden="true"><circle cx="12" cy="12" r="8" fill="none" stroke="currentColor" stroke-width="1.75"/><path d="M12 4a8 8 0 0 1 0 16z" fill="currentColor"/></svg>
        </button>
        <div class="order-xl-last" data-sessao></div>
        <button class="navbar-toggler ms-2" type="button" data-bs-toggle="collapse" data-bs-target="#menu" aria-controls="menu" aria-expanded="false" aria-label="Abrir o menu">
          <span class="navbar-toggler-icon"></span>
        </button>
        <div class="collapse navbar-collapse" id="menu">
          <ul class="navbar-nav gap-xl-3 ms-xl-3">${itens}${gerenciar}
          </ul>
        </div>
      </div>
    </nav>
  </header>`;

  const rodape = `
  <footer class="hub-rodape border-top mt-5 py-3 small text-body-secondary d-print-none">
    <div class="container d-flex flex-column flex-sm-row justify-content-between gap-2">
      <span>Hub de Estudos · Ciência da Computação · PUC Minas</span>
      <a class="link-secondary" href="/sobre.html">Sobre o projeto e contas de teste</a>
    </div>
  </footer>`;

  if (script) script.insertAdjacentHTML('beforebegin', topo);
  else document.body.insertAdjacentHTML('afterbegin', topo);

  // o botão só existe depois de o topo entrar na página: liga o clique e acerta o rótulo agora
  document.getElementById('botao-tema').onclick = trocarTema;
  aplicarTema(temaSalvo());

  function poeRodape() {
    if (!document.querySelector('.hub-rodape')) document.body.insertAdjacentHTML('beforeend', rodape);
  }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', poeRodape);
  else poeRodape();
})();
