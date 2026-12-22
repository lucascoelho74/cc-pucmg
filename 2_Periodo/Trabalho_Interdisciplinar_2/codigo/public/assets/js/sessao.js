// Sessão comum do Hub de Estudos (Sprint 2): login, cargos e proteção de página.
//
// Como usar numa página (detalhes no codigo/README.md):
//   <script src="../../assets/js/sessao.js" data-cargos="monitor professor"></script>   no <head>
//   const usuario = Sessao.usuario();   no JS da página
//   if (Sessao.liberada) iniciar();     só carrega os dados se a página não está indo para o login
//
// Sem data-cargos, qualquer pessoa logada abre a página. Com data-publica,
// visitante também abre e Sessao.usuario() devolve null.
// adm (usuarios.administrador) passa em qualquer exigência de cargo.
//
// O login e as permissões são conferidos no servidor (servidor.js, na raiz). Este arquivo guarda
// o token que o login devolve e o envia em todo fetch feito para o próprio site: por isso os
// módulos não precisam mudar seus fetch. O cargo guardado aqui só decide o que a tela mostra;
// quem alterar o localStorage vê a página, mas o servidor recusa os dados.

const Sessao = (() => {
  const CHAVE = 'hub.sessao';
  const CHAVE_VOLTA = 'hub.voltarPara';
  const LOGIN = '/modulos/login/login.html';
  // início do site: o catálogo de estudos (reunião de 24/11/2026). Depois de entrar e de sair a pessoa volta para ele
  const INICIO = '/modulos/estudos/estudos.html';
  const CARGOS = { 1: 'aluno', 2: 'monitor', 3: 'professor', 4: 'adm' };

  // lidos já na carga do arquivo: document.currentScript só existe enquanto o script executa
  const script = document.currentScript;
  const protegida = location.pathname !== LOGIN && !(script && script.hasAttribute('data-publica'));
  const exigidos = script && script.dataset.cargos ? script.dataset.cargos.trim().split(/\s+/) : [];

  // ---------- sessão guardada no navegador ----------

  // { id, nome, email, cargos, turmas, token }, ou null
  function guardada() {
    try {
      const s = JSON.parse(localStorage.getItem(CHAVE));
      // sessão gravada pela metade, mexida à mão ou de antes do token vale como visitante
      return s && Array.isArray(s.cargos) && Array.isArray(s.turmas) && typeof s.token === 'string' && s.token ? s : null;
    } catch {
      return null;
    }
  }

  function usuario() {
    const s = guardada();
    if (!s) return null;
    const { token, ...dados } = s;
    return dados;
  }

  function guardar(dados, token) {
    const sessao = { id: dados.id, nome: dados.nome, email: dados.email, cargos: dados.cargos, turmas: dados.turmas };
    localStorage.setItem(CHAVE, JSON.stringify({ ...sessao, token }));
    return sessao;
  }

  function esquecer() {
    try {
      localStorage.removeItem(CHAVE);
    } catch {
      // sem localStorage não há sessão para apagar
    }
  }

  // ---------- token em todo fetch para o próprio site ----------

  const fetchDoNavegador = window.fetch.bind(window);
  let caiu = false;

  // o servidor não aceitou o token (venceu, o servidor reiniciou sem SEGREDO_SESSAO, a conta saiu):
  // a pessoa entra de novo e volta para esta página. Página pública (e o login) só recarrega,
  // agora como visitante: sem token não há outro 401, então não entra em laço
  function sessaoCaiu() {
    if (caiu) return;
    caiu = true;
    esquecer();
    if (!protegida) {
      location.reload();
      return;
    }
    document.documentElement.hidden = true;
    irParaLogin();
  }

  window.fetch = function fetchComSessao(entrada, opcoes) {
    const s = guardada();
    let destino;
    try {
      destino = new URL(entrada instanceof Request ? entrada.url : String(entrada), location.href);
    } catch {
      return fetchDoNavegador(entrada, opcoes);
    }
    // CDN e qualquer outro site ficam sem o token
    if (!s || destino.origin !== location.origin) return fetchDoNavegador(entrada, opcoes);

    const cabecalhos = new Headers((opcoes && opcoes.headers) || (entrada instanceof Request ? entrada.headers : undefined));
    if (cabecalhos.has('Authorization')) return fetchDoNavegador(entrada, opcoes);
    cabecalhos.set('Authorization', `Bearer ${s.token}`);
    return fetchDoNavegador(entrada, { ...opcoes, headers: cabecalhos }).then((resposta) => {
      if (resposta.status === 401) sessaoCaiu();
      return resposta;
    });
  };

  // ---------- API (servidor.js: JSON Server com login) ----------

  async function api(caminho, opcoes = {}) {
    const resposta = await fetch(caminho, {
      headers: { 'Content-Type': 'application/json' },
      ...opcoes
    });
    if (!resposta.ok) throw new Error(`HTTP ${resposta.status}`);
    return resposta.json();
  }

  // ---------- entrar e criar conta ----------

  // sem o token antigo e sem o tratamento de sessão vencida: aqui o 401 é "senha errada"
  async function enviar(caminho, dados) {
    const resposta = await fetchDoNavegador(caminho, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(dados)
    });
    let corpo = null;
    try {
      corpo = await resposta.json();
    } catch {
      // resposta sem JSON: fica só o status
    }
    return { resposta, corpo: corpo || {} };
  }

  function falha(resposta, corpo) {
    const erro = new Error(corpo.erro || `HTTP ${resposta.status}`);
    erro.status = resposta.status;
    return erro;
  }

  // devolve a sessão, ou null se e-mail ou senha não batem; o erro lançado leva o status (429: muitas tentativas)
  async function entrar(email, senha) {
    const { resposta, corpo } = await enviar('/login', { email: email.trim().toLowerCase(), senha });
    if (resposta.status === 401) return null;
    if (!resposta.ok) throw falha(resposta, corpo);
    return guardar(corpo.usuario, corpo.token);
  }

  // dados: { nome, emailInstitucional, senha, matricula, periodo, turno }. O servidor confere tudo de novo.
  // devolve { sessao }, ou { campos: { email: 'mensagem', ... } } com o que ele recusou
  async function registrar(dados) {
    const { resposta, corpo } = await enviar('/registrar', dados);
    if (corpo.campos && (resposta.status === 400 || resposta.status === 409)) return { campos: corpo.campos };
    if (!resposta.ok) throw falha(resposta, corpo);
    return { sessao: guardar(corpo.usuario, corpo.token) };
  }

  function sair() {
    esquecer();
    // sem isso, a próxima conta a entrar cairia na página que a anterior tinha pedido
    try {
      sessionStorage.removeItem(CHAVE_VOLTA);
    } catch {
      // sem sessionStorage: não há volta guardada
    }
    // o catálogo de estudos é público: quem sai continua no site, como visitante
    location.href = INICIO;
  }

  // ---------- cargos ----------

  function tem(...cargos) {
    const u = usuario();
    if (!u) return false;
    return u.cargos.includes('adm') || cargos.some((c) => u.cargos.includes(c));
  }

  // 'aluno', 'monitor' ou 'professor' nesta turma; null se não tem vínculo
  function cargoNaTurma(turmaId) {
    const u = usuario();
    const vinculo = u && u.turmas.find((v) => v.turmaId === turmaId);
    return vinculo ? vinculo.cargo : null;
  }

  // ids das turmas em que a pessoa tem o cargo (ex.: onde ela é monitora)
  function turmasComo(cargo) {
    const u = usuario();
    return u ? u.turmas.filter((v) => v.cargo === cargo).map((v) => v.turmaId) : [];
  }

  // ---------- proteção da página ----------

  function irParaLogin(parametros = '') {
    try {
      sessionStorage.setItem(CHAVE_VOLTA, location.pathname + location.search);
    } catch {
      // sem sessionStorage: depois do login vai para o início
    }
    location.replace(LOGIN + parametros);
  }

  // devolve false quando a página vai para o login; ela fica em branco até sair
  function proteger(cargos) {
    let parametros = null;
    if (!usuario()) parametros = '';
    else if (cargos.length && !tem(...cargos)) parametros = `?negado=${encodeURIComponent(cargos.join(','))}`;
    if (parametros === null) return true;
    document.documentElement.hidden = true;
    irParaLogin(parametros);
    return false;
  }

  // para onde ir depois do login: a página que pediu login, ou o início
  function destino() {
    let volta = null;
    try {
      volta = sessionStorage.getItem(CHAVE_VOLTA);
      sessionStorage.removeItem(CHAVE_VOLTA);
    } catch {
      volta = null;
    }
    // confere o endereço como o navegador vai resolvê-lo: "/\outro.site" começa com "/" e sai do site
    try {
      const endereco = new URL(volta, location.origin);
      return volta && endereco.origin === location.origin ? endereco.pathname + endereco.search : INICIO;
    } catch {
      return INICIO;
    }
  }

  // ---------- cabeçalho ----------

  function iniciais(nome) {
    const partes = (String(nome || '').trim() || '?').split(/\s+/);
    return (partes[0][0] + (partes.length > 1 ? partes[partes.length - 1][0] : '')).toUpperCase();
  }

  // preenche o elemento com data-sessao: cargo, avatar e Sair (ou Entrar, para visitante)
  // os botões levam as classes do Bootstrap (padrão da equipe) e, até as páginas
  // antigas migrarem, também as do componentes.css; cada CSS ignora as do outro
  function desenharCabecalho() {
    document.querySelectorAll('[data-sessao]').forEach((area) => {
      const u = usuario();
      area.textContent = '';
      if (!u) {
        const entrar = document.createElement('a');
        entrar.className = 'btn btn-outline-secondary btn-sm btn--sec btn--pequeno';
        entrar.href = LOGIN;
        entrar.textContent = 'Entrar';
        entrar.addEventListener('click', (e) => {
          e.preventDefault();
          irParaLogin();
        });
        area.append(entrar);
        return;
      }
      const cargo = document.createElement('span');
      cargo.className = 'selo';
      cargo.textContent = u.cargos.join(' · ');
      const avatar = document.createElement('span');
      avatar.className = 'avatar';
      avatar.textContent = iniciais(u.nome);
      avatar.title = `${u.nome} (${u.email})`;
      avatar.setAttribute('aria-label', u.nome);
      avatar.setAttribute('role', 'img');
      const botao = document.createElement('button');
      botao.className = 'btn btn-link btn-sm btn--discreto btn--pequeno';
      botao.type = 'button';
      botao.textContent = 'Sair';
      botao.addEventListener('click', sair);
      area.append(cargo, avatar, botao);
    });
  }

  // ---------- início ----------

  // liberada: a página pode carregar os dados (false enquanto vai para o login)
  const liberada = protegida ? proteger(exigidos) : true;
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', desenharCabecalho);
  else desenharCabecalho();

  // o que está guardado pode estar velho (o cargo mudou no banco) ou ter sido mexido à mão:
  // o servidor diz quem a pessoa é agora, e a proteção da página roda de novo com a resposta
  async function revalidar() {
    const s = guardada();
    if (!s) return;
    let resposta;
    try {
      resposta = await fetchDoNavegador('/sessao', { headers: { Authorization: `Bearer ${s.token}` } });
    } catch {
      return;   // servidor fora do ar: cada página já avisa quando os dados dela não chegam
    }
    if (resposta.status === 401) {
      sessaoCaiu();
      return;
    }
    if (!resposta.ok) return;
    const antes = JSON.stringify(usuario());
    const { usuario: atual } = await resposta.json();
    // a pessoa saiu ou trocou de conta enquanto a resposta vinha
    if ((guardada() || {}).token !== s.token) return;
    if (JSON.stringify(guardar(atual, s.token)) === antes) return;
    if (protegida && !proteger(exigidos)) return;
    if (document.readyState !== 'loading') desenharCabecalho();
  }
  if (liberada) revalidar().catch(() => {});

  return {
    CARGOS, LOGIN, INICIO, liberada, api, usuario, entrar, registrar, sair, tem, cargoNaTurma, turmasComo, destino, irParaLogin
  };
})();
