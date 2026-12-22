// Hub de Estudos - Cadastro de eventos do calendário
// Os dados ficam no JSON Server (codigo/db/db.json). Para rodar: npm start, na raiz do repositório.
// Os endereços abaixo são relativos ("/eventos"): a página e a API saem do mesmo servidor.
// A página não está no menu: monitor e professor chegam aqui pelo botão "Cadastrar eventos" do calendário.

const URL_API = '';

const nomesMeses = ['Janeiro', 'Fevereiro', 'Março', 'Abril', 'Maio', 'Junho', 'Julho',
    'Agosto', 'Setembro', 'Outubro', 'Novembro', 'Dezembro'];
const nomesDias = ['Domingo', 'Segunda-feira', 'Terça-feira', 'Quarta-feira',
    'Quinta-feira', 'Sexta-feira', 'Sábado'];
const nomesTipos = { prova: 'Prova', trabalho: 'Trabalho', tarefa: 'Tarefa', quiz: 'Quiz', aulao: 'Aulão' };

let materias = [];
let eventos = [];

const hoje = new Date();
let anoAtual = hoje.getFullYear();
let mesAtual = hoje.getMonth();      // janeiro = 0
let diaSelecionado = montarData(anoAtual, mesAtual + 1, hoje.getDate());
let filtro = 'todas';


// ===== Funções de apoio =====


function montarData(ano, mes, dia) {
    if (mes < 10) mes = '0' + mes;
    if (dia < 10) dia = '0' + dia;
    return `${ano}-${mes}-${dia}`;
}


function formatarData(data) {
    const partes = data.split('-');
    return `${partes[2]}/${partes[1]}/${partes[0]}`;
}

// tipo e hora do evento em uma frase: "Prova às 14:00" ou "Tarefa, o dia todo"
function textoTipoHora(ev) {
    const tipo = nomesTipos[ev.tipo] || ev.tipo;
    if (ev.hora) return `${tipo} às ${ev.hora}`;
    return `${tipo}, o dia todo`;
}

function buscarMateria(id) {
    return materias.find(m => m.id == id);
}

// cor fixa por matéria (cor-mat-1 a 6 = --mat-1 a --mat-6), pela ordem da lista, igual às outras telas
function classeDaMateria(id) {
    const posicao = materias.findIndex(m => m.id == id);
    if (posicao === -1) return '';
    return `cor-mat-${(posicao % 6) + 1}`;
}

// etiqueta da matéria: sigla + quadradinho na cor dela (o nome completo fica no title)
function etiquetaDaMateria(id) {
    const materia = buscarMateria(id);
    if (!materia) return '<span class="etiqueta-mat">?</span>';
    return `<span class="etiqueta-mat ${classeDaMateria(id)}" title="${escaparHtml(materia.nome)}">${escaparHtml(materia.sigla)}</span>`;
}

// eventos de um dia, respeitando o filtro e ordenados pela hora
function eventosDoDia(data) {
    const lista = eventos.filter(ev => ev.data === data && (filtro === 'todas' || ev.materiaId == filtro));
    lista.sort((a, b) => a.hora > b.hora ? 1 : -1);
    return lista;
}

// erro = true pinta a mensagem de vermelho (classe "erro" do CSS)
function mostrarMensagem(texto, erro) {
    const mensagem = document.getElementById('mensagem');
    mensagem.innerText = texto;
    mensagem.classList.toggle('erro', erro === true);
}

// os textos do banco entram na tela por innerHTML, então os caracteres do HTML são trocados antes
function escaparHtml(texto) {
    return String(texto)
        .replace(/&/g, '&amp;')
        .replace(/</g, '&lt;')
        .replace(/>/g, '&gt;')
        .replace(/"/g, '&quot;')
        .replace(/'/g, '&#39;');
}

// o fetch só cai no catch quando o servidor não responde; erro 404 ou 500 precisa ser conferido aqui
function conferirResposta(resposta) {
    if (!resposta.ok) throw new Error(`Erro ${resposta.status}`);
    return resposta.json();
}

// trava o botão enquanto a gravação não termina, para o duplo clique não cadastrar duas vezes
function travarSalvar(travado) {
    document.getElementById('btnSalvar').disabled = travado;
}


// ===== Comunicação com o JSON Server =====

function carregarDados() {
    fetch(URL_API + '/materias')
        .then(conferirResposta)
        .then(dados => {
            materias = dados;
            montarSelects();
            montarLegenda();
            carregarEventos();
        })
        .catch(erro => {
            console.log(erro);
            mostrarMensagem('Não foi possível acessar o servidor. Confira se ele está rodando (npm start, porta 3000) e recarregue a página.', true);
        });
}

// READ - busca todos os eventos e redesenha a tela
function carregarEventos() {
    fetch(URL_API + '/eventos')
        .then(conferirResposta)
        .then(dados => {
            eventos = dados;
            montarCalendario();
            montarEventosDoDia();
        })
        .catch(erro => {
            console.log(erro);
            mostrarMensagem('Não foi possível carregar os eventos. Confira se o npm start está rodando e recarregue a página.', true);
        });
}

// CREATE
function incluirEvento(evento) {
    travarSalvar(true);
    fetch(URL_API + '/eventos', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(evento)
    })
        .then(conferirResposta)
        .then(() => {
            mostrarMensagem('Evento cadastrado.');
            limparFormulario();
            carregarEventos();
        })
        .catch(erro => {
            console.log(erro);
            mostrarMensagem('Não foi possível cadastrar o evento. Tente de novo.', true);
            // o salvarEvento já trocou o mês e o dia; redesenha para a tela não ficar diferente deles
            montarCalendario();
            montarEventosDoDia();
        })
        .finally(() => travarSalvar(false));
}

// UPDATE
function alterarEvento(id, evento) {
    travarSalvar(true);
    fetch(URL_API + '/eventos/' + encodeURIComponent(id), {
        method: 'PUT',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(evento)
    })
        .then(conferirResposta)
        .then(() => {
            mostrarMensagem('Evento alterado.');
            limparFormulario();
            carregarEventos();
        })
        .catch(erro => {
            console.log(erro);
            mostrarMensagem('Não foi possível alterar o evento. Ele pode ter sido excluído; a lista foi atualizada.', true);
            carregarEventosDepoisDoErro();
        })
        .finally(() => travarSalvar(false));
}

// confirmação de exclusão no modal do Bootstrap (#modal-excluir): chama aoConfirmar só se a pessoa confirmar
function confirmarExclusao(aoConfirmar) {
    const janela = document.getElementById('modal-excluir');
    const botao = document.getElementById('btn-confirmar-exclusao');
    const modal = bootstrap.Modal.getOrCreateInstance(janela);
    const confirmar = () => {
        modal.hide();
        aoConfirmar();
    };
    botao.addEventListener('click', confirmar, { once: true });
    janela.addEventListener('hidden.bs.modal', () => botao.removeEventListener('click', confirmar), { once: true });
    modal.show();
}

// DELETE
function excluirEvento(id) {
    confirmarExclusao(() => apagarEvento(id));
}

function apagarEvento(id) {
    fetch(URL_API + '/eventos/' + encodeURIComponent(id), { method: 'DELETE' })
        .then(conferirResposta)
        .then(() => {
            mostrarMensagem('Evento excluído.');
            limparFormulario();
            carregarEventos();
        })
        .catch(erro => {
            console.log(erro);
            mostrarMensagem('Não foi possível excluir o evento. Ele pode já ter sido excluído; a lista foi atualizada.', true);
            carregarEventosDepoisDoErro();
        });
}

// redesenha a tela com o que está no servidor, sem apagar a mensagem de erro que já apareceu
function carregarEventosDepoisDoErro() {
    fetch(URL_API + '/eventos')
        .then(conferirResposta)
        .then(dados => {
            eventos = dados;
            montarCalendario();
            montarEventosDoDia();
        })
        .catch(erro => console.log(erro));
}




function montarSelects() {
    let opcoesFiltro = '<option value="todas">Todas as matérias</option>';
    let opcoesForm = '';
    for (let i = 0; i < materias.length; i++) {
        const m = materias[i];
        opcoesFiltro += `<option value="${escaparHtml(m.id)}">${escaparHtml(m.sigla)}</option>`;
        opcoesForm += `<option value="${escaparHtml(m.id)}">${escaparHtml(m.sigla)} - ${escaparHtml(m.nome)}</option>`;
    }
    document.getElementById('filtroMateria').innerHTML = opcoesFiltro;
    document.getElementById('materia').innerHTML = opcoesForm;
}

function montarLegenda() {
    let html = '';
    materias.forEach(m => {
        html += etiquetaDaMateria(m.id);
    });
    document.getElementById('legenda').innerHTML = html;
}

function montarCalendario() {
    document.getElementById('tituloMes').innerText = `${nomesMeses[mesAtual]} de ${anoAtual}`;

    const primeiroDiaSemana = new Date(anoAtual, mesAtual, 1).getDay();   // 0 = domingo
    const totalDias = new Date(anoAtual, mesAtual + 1, 0).getDate();      // dia 0 do mês seguinte = último dia deste mês
    const dataHoje = montarData(hoje.getFullYear(), hoje.getMonth() + 1, hoje.getDate());

    let html = '';

    // espaços vazios antes do dia 1
    for (let i = 0; i < primeiroDiaSemana; i++) {
        html += '<div class="dia-vazio"></div>';
    }

    for (let dia = 1; dia <= totalDias; dia++) {
        const data = montarData(anoAtual, mesAtual + 1, dia);

        let classes = 'dia';
        if (data === dataHoje) classes += ' hoje';
        if (data === diaSelecionado) classes += ' selecionado';

        let eventosHtml = '';
        const lista = eventosDoDia(data);
        for (let i = 0; i < lista.length; i++) {
            const ev = lista[i];
            const materia = buscarMateria(ev.materiaId);
            const dica = `${ev.titulo} (${materia ? materia.sigla : '?'}, ${textoTipoHora(ev)})`;
            eventosHtml += `<div class="evento-mini ${classeDaMateria(ev.materiaId)}" title="${escaparHtml(dica)}"><span class="evento-mini-titulo">${escaparHtml(ev.titulo)}</span></div>`;
        }

        html += `<div class="${classes}" onclick="selecionarDia('${data}')">
                    <span class="dia-numero">${dia}</span>
                    ${eventosHtml}
                 </div>`;
    }

    document.getElementById('grade').innerHTML = html;
}

function montarEventosDoDia() {
    const partes = diaSelecionado.split('-');
    const diaDaSemana = new Date(partes[0], partes[1] - 1, partes[2]).getDay();
    document.getElementById('tituloDia').innerText = `${nomesDias[diaDaSemana]}, ${formatarData(diaSelecionado)}`;

    const lista = eventosDoDia(diaSelecionado);

    if (lista.length === 0) {
        document.getElementById('eventosDia').innerHTML = '<p class="sem-evento">Nada marcado neste dia.</p>';
        return;
    }

    let html = '';
    lista.forEach(ev => {
        // "Prova às 14:00, sala 310" ou "Tarefa, o dia todo"
        let detalhes = textoTipoHora(ev);
        if (ev.sala) detalhes += `, sala ${ev.sala}`;

        // o id vai para o onclick como valor do JavaScript (JSON) e escapado para o atributo
        const idNoOnclick = escaparHtml(JSON.stringify(ev.id));

        html += `<div class="evento">
                    <h4 class="evento-titulo">${escaparHtml(ev.titulo)}</h4>
                    <p class="evento-detalhes">${etiquetaDaMateria(ev.materiaId)}<span>${escaparHtml(detalhes)}</span></p>
                    <div class="evento-acoes">
                        <button class="btn btn-outline-primary btn-sm" type="button" onclick="editarEvento(${idNoOnclick})">Editar</button>
                        <button class="btn btn-outline-danger btn-sm" type="button" onclick="excluirEvento(${idNoOnclick})">Excluir</button>
                    </div>
                 </div>`;
    });
    document.getElementById('eventosDia').innerHTML = html;
}



function selecionarDia(data) {
    diaSelecionado = data;
    montarCalendario();
    montarEventosDoDia();
    if (document.getElementById('eventoId').value === '') {
        document.getElementById('data').value = data;
    }
}

function mudarMes(quantidade) {
    mesAtual = mesAtual + quantidade;
    if (mesAtual < 0) {
        mesAtual = 11;
        anoAtual--;
    }
    if (mesAtual > 11) {
        mesAtual = 0;
        anoAtual++;
    }
    montarCalendario();
}

function irParaHoje() {
    anoAtual = hoje.getFullYear();
    mesAtual = hoje.getMonth();
    selecionarDia(montarData(anoAtual, mesAtual + 1, hoje.getDate()));
}


function editarEvento(id) {
    const ev = eventos.find(item => item.id == id);
    if (!ev) {
        mostrarMensagem('Este evento não existe mais. A lista foi atualizada.', true);
        carregarEventosDepoisDoErro();
        return;
    }
    document.getElementById('eventoId').value = ev.id;
    document.getElementById('titulo').value = ev.titulo;
    document.getElementById('materia').value = ev.materiaId;
    document.getElementById('tipo').value = ev.tipo;
    document.getElementById('data').value = ev.data;
    document.getElementById('hora').value = ev.hora || '';
    document.getElementById('sala').value = ev.sala || '';

    document.getElementById('tituloForm').innerText = 'Editar evento';
    document.getElementById('btnSalvar').innerText = 'Salvar alterações';
    mostrarMensagem('');
    document.getElementById('titulo').focus();
}

function limparFormulario() {
    document.getElementById('formEvento').reset();
    document.getElementById('eventoId').value = '';
    document.getElementById('data').value = diaSelecionado;
    document.getElementById('tituloForm').innerText = 'Novo evento';
    document.getElementById('btnSalvar').innerText = 'Salvar evento';
}

function salvarEvento(event) {
    event.preventDefault();

    const evento = {
        titulo: document.getElementById('titulo').value.trim(),
        materiaId: Number(document.getElementById('materia').value),
        tipo: document.getElementById('tipo').value,
        data: document.getElementById('data').value,
        hora: document.getElementById('hora').value,
        sala: document.getElementById('sala').value.trim()
    };

    if (evento.titulo === '') {
        mostrarMensagem('Escreva o título do evento.', true);
        return;
    }

    // matéria que não existe em /materias faria o JSON Server apagar o evento na próxima exclusão
    if (!buscarMateria(evento.materiaId)) {
        mostrarMensagem('Escolha a matéria do evento.', true);
        return;
    }

    // o campo de data aceita ano com mais de 4 dígitos, e o calendário só entende AAAA-MM-DD
    if (!/^\d{4}-\d{2}-\d{2}$/.test(evento.data)) {
        mostrarMensagem('Escolha uma data válida.', true);
        return;
    }

    // mostra no calendário o mês do evento salvo
    const partes = evento.data.split('-');
    anoAtual = Number(partes[0]);
    mesAtual = Number(partes[1]) - 1;
    diaSelecionado = evento.data;

    const id = document.getElementById('eventoId').value;
    if (id === '') {
        incluirEvento(evento);
    } else {
        alterarEvento(id, evento);
    }
}


document.getElementById('btnAnterior').addEventListener('click', function () {
    mudarMes(-1);
});

document.getElementById('btnProximo').addEventListener('click', function () {
    mudarMes(1);
});

document.getElementById('btnHoje').addEventListener('click', irParaHoje);

document.getElementById('filtroMateria').addEventListener('change', function () {
    filtro = this.value;
    montarCalendario();
    montarEventosDoDia();
});

document.getElementById('formEvento').addEventListener('submit', salvarEvento);

document.getElementById('btnLimpar').addEventListener('click', function () {
    limparFormulario();
    mostrarMensagem('');
});

// Sessao.liberada é false enquanto a página está indo para o login (assets/js/sessao.js)
if (Sessao.liberada) {
    window.addEventListener('load', function () {
        document.getElementById('data').value = diaSelecionado;
        carregarDados();
    });
}
