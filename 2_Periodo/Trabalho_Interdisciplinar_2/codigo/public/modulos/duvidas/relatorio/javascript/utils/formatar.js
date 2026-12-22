function protegerTexto(texto) {
    return String(texto)
        .replaceAll('&', '&amp;')
        .replaceAll('<', '&lt;')
        .replaceAll('>', '&gt;')
        .replaceAll('"', '&quot;')
        .replaceAll("'", '&#39;');
}

function doisDigitos(numero) {
    return String(numero).padStart(2, '0');
}

function porcentagem(parte, total) {
    if (total === 0) {
        return 0;
    }
    return Math.round(parte * 100 / total);
}

function textoQuantidade(numero, singular, plural) {
    if (numero === 1) {
        return '1 ' + singular;
    }
    return numero + ' ' + plural;
}

function textoTempo(minutos) {
    minutos = Math.round(minutos);
    if (minutos < 60) {
        return minutos + ' min';
    }
    const horas = Math.floor(minutos / 60);
    const resto = minutos % 60;
    if (resto === 0) {
        return horas + ' h';
    }
    return horas + ' h ' + resto + ' min';
}
