// Função que calcula o saldo
function calcularSaldo(vitorias, derrotas) {
    return vitorias - derrotas;
}

// Função que verifica se o jogador é Imortal
function ehImortal(vitorias) {
    return vitorias >= 101;
}

// Função que retorna o nível do jogador
function definirNivel(vitorias) {
    if (vitorias < 10) {
        return "Ferro";
    } else if (vitorias >= 11 && vitorias <= 20) {
        return "Bronze";
    } else if (vitorias >= 21 && vitorias <= 50) {
        return "Prata";
    } else if (vitorias >= 51 && vitorias <= 80) {
        return "Ouro";
    } else if (vitorias >= 81 && vitorias <= 90) {
        return "Diamante";
    } else if (vitorias >= 91 && vitorias <= 100) {
        return "Lendário";
    } else if (ehImortal(vitorias)) {
        return "Imortal";
    }
}

// Função que monta a mensagem final
function gerarMensagem(saldo, nivel) {
    return `O Herói tem de saldo de ${saldo} está no nível de ${nivel}`;
}

// Função principal que junta tudo
function calcularRanked(vitorias, derrotas) {
    let saldo = calcularSaldo(vitorias, derrotas);
    let nivel = definirNivel(vitorias);
    return gerarMensagem(saldo, nivel);
}

// Exemplo de uso
console.log(calcularRanked(85, 30)); 
console.log(calcularRanked(8, 3));
console.log(calcularRanked(150, 20));
