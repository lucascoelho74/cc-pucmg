const nomesDias = ['dom', 'seg', 'ter', 'qua', 'qui', 'sex', 'sáb'];

function inicioDoDia(data) {
    return new Date(data.getFullYear(), data.getMonth(), data.getDate());
}

function somarDias(data, dias) {
    const nova = new Date(data);
    nova.setDate(nova.getDate() + dias);
    return nova;
}

function segundaDaSemana(data) {
    let voltar = data.getDay() - 1;
    if (data.getDay() === 0) {
        voltar = 6;
    }
    return somarDias(inicioDoDia(data), -voltar);
}

function diaMes(data) {
    return doisDigitos(data.getDate()) + '/' + doisDigitos(data.getMonth() + 1);
}

function diaMesAno(data) {
    return diaMes(data) + '/' + data.getFullYear();
}

function horaMinuto(data) {
    return doisDigitos(data.getHours()) + ':' + doisDigitos(data.getMinutes());
}

function dataHoraAgora() {
    const d = new Date();
    return d.getFullYear() + '-' + doisDigitos(d.getMonth() + 1) + '-' + doisDigitos(d.getDate()) +
        'T' + doisDigitos(d.getHours()) + ':' + doisDigitos(d.getMinutes()) + ':' + doisDigitos(d.getSeconds());
}
