const pedra = document.getElementById('pedra');
const papel = document.getElementById('papel');
const tesoura = document.getElementById('tesoura');
const escolhaJogador = document.getElementById('user-choice');
const textoComputador = document.getElementById('computer-choice');
const resultado = document.getElementById('winner');
const vitoriaUsuario = document.querySelector('.pontoUsuario');
const vitoriaComputador = document.querySelector('.pontoComputador');

vitoriaUsuario.textContent = '0';
vitoriaComputador.textContent = '0';

function jogar(escolha) {
    const opcoes = ['pedra', 'papel', 'tesoura'];
    const escolhaComputador = opcoes[Math.floor(Math.random() * opcoes.length)];
    
    escolhaJogador.textContent = `Você escolheu: ${escolha}`;
    textoComputador.textContent = `Computador escolheu: ${escolhaComputador}`;

    if (escolha === escolhaComputador) {
        resultado.textContent = 'Empate!';
    } else if (
        (escolha === 'pedra' && escolhaComputador === 'tesoura') ||
        (escolha === 'papel' && escolhaComputador === 'pedra') ||
        (escolha === 'tesoura' && escolhaComputador === 'papel')
    ) {
        resultado.textContent = 'Você venceu!';
        vitoriaUsuario.textContent = parseInt(vitoriaUsuario.textContent) + 1;
    } else {
        resultado.textContent = 'Computador venceu!';
        vitoriaComputador.textContent = parseInt(vitoriaComputador.textContent) + 1;
    }

    if (parseInt(vitoriaUsuario.textContent) === 5) {
        resultado.textContent = 'Parabéns! Você venceu o jogo!';
        vitoriaUsuario.textContent = '0';
        vitoriaComputador.textContent = '0';
    }else if (parseInt(vitoriaComputador.textContent) === 5) {
        resultado.textContent = 'O computador venceu o jogo!';
        vitoriaUsuario.textContent = '0';
        vitoriaComputador.textContent = '0';
    }
}

pedra.addEventListener('click', () => jogar('pedra'));
papel.addEventListener('click', () => jogar('papel'));
tesoura.addEventListener('click', () => jogar('tesoura'));