// tela de login e de criar conta; a sessão e os cargos ficam no assets/js/sessao.js
// quem confere a senha e grava a conta é o servidor (POST /login e POST /registrar, no servidor.js);
// as regras daqui são as mesmas de lá e só adiantam o erro para a pessoa

const EMAIL_INSTITUCIONAL = /^[a-z0-9]+([._-][a-z0-9]+)*@(sga\.)?pucminas\.br$/;
const REGRAS_SENHA = [
  ['Pelo menos 8 caracteres', (s) => s.length >= 8],
  ['Uma letra maiúscula', (s) => /\p{Lu}/u.test(s)],
  ['Uma letra minúscula', (s) => /\p{Ll}/u.test(s)],
  ['Um número', (s) => /\d/.test(s)],
  ['Um caractere especial (# % ! @ …)', (s) => /[^\p{L}\d\s]/u.test(s)]
];

const $ = (id) => document.getElementById(id);

const ICONES = {
  erro: '<path d="M18 6 6 18M6 6l12 12"/>',
  sucesso: '<path d="M20 6 9 17l-5-5"/>',
  info: '<circle cx="12" cy="12" r="9"/><path d="M12 11v5M12 8h.01"/>'
};
const icone = (tipo, classe = 'ic') => `<svg class="${classe}" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.75" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${ICONES[tipo]}</svg>`;

function escapar(texto) {
  return String(texto)
    .replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;').replace(/'/g, '&#39;');
}

// "monitor,professor" → "monitor ou professor"
function emLista(cargos) {
  return cargos.length > 1 ? `${cargos.slice(0, -1).join(', ')} ou ${cargos[cargos.length - 1]}` : cargos[0];
}

// ---------- avisos ----------

// alert do Bootstrap: erro → danger, sucesso → success, info → info
const CORES_AVISO = { erro: 'danger', sucesso: 'success', info: 'info' };

function mostrarAviso(tipo, titulo, texto, acoes = '') {
  const area = $('aviso');
  area.hidden = false;
  area.innerHTML = `<div class="alert alert-${CORES_AVISO[tipo]} d-flex gap-2 mb-0" role="${tipo === 'erro' ? 'alert' : 'status'}">${icone(tipo)}<div class="flex-grow-1"><p class="fw-semibold mb-0">${titulo}</p>${texto ? `<p class="mt-1 mb-0">${texto}</p>` : ''}${acoes ? `<div class="d-flex flex-wrap gap-2 mt-2">${acoes}</div>` : ''}</div></div>`;
}

function esconderAviso() {
  $('aviso').hidden = true;
  $('aviso').innerHTML = '';
}

function avisoServidor() {
  mostrarAviso('erro', 'Não foi possível falar com o servidor', 'Confira se o servidor está rodando (npm start) e tente de novo.');
}

// 429: o servidor trava o login por alguns minutos depois de várias senhas erradas
function avisoFalha(erro) {
  if (erro && erro.status === 429) mostrarAviso('erro', 'Muitas tentativas seguidas', escapar(erro.message));
  else avisoServidor();
}

// ---------- erros por campo (padrão do Bootstrap: .is-invalid + .invalid-feedback) ----------

const CAMPOS = 'form .form-control, form .form-select';

function mostrarErro(campo, mensagem) {
  const grupo = campo.closest('.campo-grupo');
  campo.classList.add('is-invalid');
  campo.setAttribute('aria-invalid', 'true');
  let erro = grupo.querySelector('.invalid-feedback');
  if (!erro) {
    erro = document.createElement('div');
    erro.className = 'invalid-feedback d-flex align-items-center gap-1';
    erro.id = `${campo.id}-erro`;
    grupo.appendChild(erro);
  }
  erro.innerHTML = `${icone('erro', 'ic ic--16')} ${escapar(mensagem)}`;
  const descritores = (campo.getAttribute('aria-describedby') || '').split(' ').filter(Boolean);
  if (!descritores.includes(erro.id)) campo.setAttribute('aria-describedby', [...descritores, erro.id].join(' '));
}

function limparErro(campo) {
  const grupo = campo.closest('.campo-grupo');
  campo.classList.remove('is-invalid');
  campo.removeAttribute('aria-invalid');
  const erro = grupo.querySelector('.invalid-feedback');
  if (!erro) return;
  const descritores = (campo.getAttribute('aria-describedby') || '').split(' ').filter((d) => d !== erro.id);
  if (descritores.length) campo.setAttribute('aria-describedby', descritores.join(' '));
  else campo.removeAttribute('aria-describedby');
  erro.remove();
}

// aplica os erros { idDoCampo: mensagem } e foca o primeiro
function aplicarErros(form, erros) {
  form.querySelectorAll('.form-control, .form-select').forEach(limparErro);
  Object.entries(erros).forEach(([id, mensagem]) => mostrarErro($(id), mensagem));
  const primeiro = Object.keys(erros)[0];
  if (primeiro) $(primeiro).focus();
  return !primeiro;
}

document.querySelectorAll(CAMPOS).forEach((campo) => {
  campo.addEventListener(campo.tagName === 'SELECT' ? 'change' : 'input', () => limparErro(campo));
});

// ---------- abas ----------

const abas = [$('aba-entrar'), $('aba-criar')];

function trocarAba(aba) {
  abas.forEach((a) => {
    const ativa = a === aba;
    a.classList.toggle('active', ativa);
    a.setAttribute('aria-selected', String(ativa));
    a.tabIndex = ativa ? 0 : -1;
    $(a.getAttribute('aria-controls')).hidden = !ativa;
  });
  $('login-titulo').textContent = aba.textContent;
  esconderAviso();
}

abas.forEach((aba, i) => {
  aba.addEventListener('click', () => trocarAba(aba));
  aba.addEventListener('keydown', (e) => {
    if (e.key !== 'ArrowLeft' && e.key !== 'ArrowRight') return;
    const outra = abas[(i + 1) % abas.length];
    trocarAba(outra);
    outra.focus();
  });
});

// ---------- mostrar senha ----------

document.querySelectorAll('[data-mostrar]').forEach((botao) => {
  botao.addEventListener('click', () => {
    const mostrar = botao.getAttribute('aria-pressed') !== 'true';
    botao.dataset.mostrar.split(' ').forEach((id) => { $(id).type = mostrar ? 'text' : 'password'; });
    botao.setAttribute('aria-pressed', String(mostrar));
    botao.textContent = mostrar ? 'Ocultar' : 'Mostrar';
  });
});

// ---------- entrar ----------

$('form-entrar').addEventListener('submit', async (e) => {
  e.preventDefault();
  if ($('btn-entrar').disabled) return;   // já está entrando
  const email = $('entrar-email').value.trim().toLowerCase();
  const senha = $('entrar-senha').value;
  const erros = {};
  if (!email) erros['entrar-email'] = 'Informe seu e-mail institucional.';
  else if (!EMAIL_INSTITUCIONAL.test(email)) erros['entrar-email'] = 'Use o e-mail da PUC Minas (@sga.pucminas.br ou @pucminas.br).';
  if (!senha) erros['entrar-senha'] = 'Informe sua senha.';
  if (!aplicarErros(e.target, erros)) return;

  const botao = $('btn-entrar');
  botao.disabled = true;
  try {
    const sessao = await Sessao.entrar(email, senha);
    if (!sessao) {
      mostrarAviso('erro', 'E-mail ou senha incorretos', 'Confira os dois e tente de novo.');
      $('entrar-senha').select();
      return;
    }
    location.replace(Sessao.destino());
  } catch (erro) {
    avisoFalha(erro);
  } finally {
    botao.disabled = false;
  }
});

// ---------- criar conta ----------

function desenharRegras() {
  const senha = $('criar-senha').value;
  $('regras-senha').innerHTML = REGRAS_SENHA
    .map(([texto, ok]) => (ok(senha)
      ? `<li class="requisitos__ok">${texto}<span class="visually-hidden"> (atendida)</span></li>`
      : `<li>${texto}<span class="visually-hidden"> (pendente)</span></li>`))
    .join('');
}
$('criar-senha').addEventListener('input', desenharRegras);

$('criar-periodo').insertAdjacentHTML('beforeend',
  Array.from({ length: 12 }, (_, i) => `<option value="${i + 1}">${i + 1}º período</option>`).join(''));

function validarConta() {
  const erros = {};
  const nome = $('criar-nome').value.trim();
  const email = $('criar-email').value.trim().toLowerCase();
  const matricula = $('criar-matricula').value.trim();
  const senha = $('criar-senha').value;

  if (nome.length < 3) erros['criar-nome'] = 'Escreva seu nome, com pelo menos 3 letras.';
  if (!EMAIL_INSTITUCIONAL.test(email)) erros['criar-email'] = 'Use o e-mail da PUC Minas (@sga.pucminas.br ou @pucminas.br).';
  if (!/^\d{5,10}$/.test(matricula)) erros['criar-matricula'] = 'A matrícula tem de 5 a 10 números.';
  if (!$('criar-periodo').value) erros['criar-periodo'] = 'Escolha o período.';
  if (!$('criar-turno').value) erros['criar-turno'] = 'Escolha o turno.';
  if (!REGRAS_SENHA.every(([, ok]) => ok(senha))) erros['criar-senha'] = 'A senha ainda não cumpre todas as regras abaixo.';
  else if ($('criar-confirmacao').value !== senha) erros['criar-confirmacao'] = 'As duas senhas não são iguais.';
  return erros;
}

$('form-criar').addEventListener('submit', async (e) => {
  e.preventDefault();
  if ($('btn-criar').disabled) return;   // já está criando: um segundo envio gravaria a conta duas vezes
  esconderAviso();
  if (!aplicarErros(e.target, validarConta())) return;

  const botao = $('btn-criar');
  botao.disabled = true;
  try {
    // o servidor confere de novo, calcula o hash da senha e completa o registro (curso, preferências, aluno)
    const resultado = await Sessao.registrar({
      nome: $('criar-nome').value.trim().replace(/\s+/g, ' '),
      emailInstitucional: $('criar-email').value.trim().toLowerCase(),
      senha: $('criar-senha').value,
      matricula: $('criar-matricula').value.trim(),
      periodo: Number($('criar-periodo').value),
      turno: Number($('criar-turno').value)
    });
    if (resultado.campos) {
      // { email: 'Já existe…' } → { 'criar-email': 'Já existe…' }
      const erros = {};
      Object.entries(resultado.campos).forEach(([campo, mensagem]) => {
        if ($(`criar-${campo}`)) erros[`criar-${campo}`] = mensagem;
      });
      if (!aplicarErros(e.target, erros)) return;
      mostrarAviso('erro', 'A conta não foi criada', 'O servidor recusou os dados. Confira os campos e tente de novo.');
      return;
    }
    location.replace(Sessao.destino());
  } catch (erro) {
    avisoFalha(erro);
  } finally {
    botao.disabled = false;
  }
});

// ---------- início ----------

function iniciar() {
  desenharRegras();
  const usuario = Sessao.usuario();
  const negado = new URLSearchParams(location.search).get('negado');
  if (!usuario) return;

  const quem = `${escapar(usuario.nome)} (${escapar(usuario.cargos.join(', '))})`;
  if (negado) {
    // veio de uma página que o cargo não abre: pode entrar com outra conta
    mostrarAviso('erro', 'Sua conta não abre essa página',
      `Você entrou como ${quem}. Ela é só para ${escapar(emLista(negado.split(',')))}. Entre com outra conta ou volte.`,
      '<button class="btn btn-outline-secondary btn-sm" type="button" id="btn-voltar">Voltar</button>');
    $('btn-voltar').addEventListener('click', () => {
      // desistiu da página negada: o próximo login não volta para ela
      Sessao.destino();
      if (history.length > 1) history.back();
      else location.assign(Sessao.INICIO);
    });
    return;
  }

  $('area-formularios').hidden = true;
  $('login-intro').hidden = true;
  $('login-titulo').textContent = 'Você já entrou';
  mostrarAviso('sucesso', `Conectado como ${quem}`, escapar(usuario.email),
    '<button class="btn btn-primary btn-sm" type="button" id="btn-continuar">Continuar</button><button class="btn btn-outline-secondary btn-sm" type="button" id="btn-sair">Sair</button>');
  $('btn-continuar').addEventListener('click', () => location.replace(Sessao.destino()));
  $('btn-sair').addEventListener('click', () => Sessao.sair());
}

iniciar();
