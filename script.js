// Seleção dos elementos do DOM
const btnNao = document.getElementById('btn-nao');
const btnSim = document.getElementById('btn-sim');
const painelInterativo = document.getElementById('painel-interativo');
const painelSurpresa = document.getElementById('painel-surpresa');
const textoEfeito = document.getElementById('texto-efeito');
const btnMaisAmor = document.getElementById('btn-mais-amor');
const btnSilencio = document.getElementById('btn-silencio');
const sparkleField = document.querySelector('.sparkle-field');

// Personalize sua mensagem romântica aqui
const mensagensAmor = [
    "Desde que você entrou na minha vida, tudo ganhou cor, calma e sentido. O que eu sinto por você é cuidado, admiração e um amor que cresce em silêncio e brilho.",
    "Você é o abraço que acalma, o sorriso que ilumina e a presença que faz o meu coração morar em casa. Feliz Dia dos Namorados, meu amor.",
    "Se eu pudesse, te daria um céu inteiro de estrelas, mas escolho te dar o que é mais verdadeiro: tempo, afeto, lealdade e um amor inteiro.",
    "Com você, até o comum vira raro. Até o simples vira inesquecível. Obrigado por existir e por ser o meu lugar favorito no mundo."
];

let indiceMensagem = 0;

// 1. Lógica do botão "Não" fugir do mouse
btnNao.addEventListener('mouseover', () => {
    const container = document.querySelector('.btn-container');
    
    // Calcula os limites máximos que o botão pode se mover dentro do container
    const maxX = container.clientWidth - btnNao.clientWidth;
    const maxY = container.clientHeight - btnNao.clientHeight;

    // Gera coordenadas aleatórias (com margem extra para maior movimentação)
    const randomX = Math.floor(Math.random() * (maxX + 120)) - 60;
    const randomY = Math.floor(Math.random() * (maxY + 60)) - 30;

    // Aplica a nova posição ao botão
    btnNao.style.left = `${randomX}px`;
    btnNao.style.top = `${randomY}px`;
});

btnNao.addEventListener('touchstart', (event) => {
    event.preventDefault();
    btnNao.dispatchEvent(new MouseEvent('mouseover'));
}, { passive: false });

// 2. Lógica do clique no botão "SIM"
btnSim.addEventListener('click', () => {
    // Transiciona as telas
    painelInterativo.classList.add('hidden');
    painelSurpresa.classList.remove('hidden');
    
    // Dispara as funções de emoção
    textoEfeito.innerHTML = '';
    indiceMensagem = 0;
    fazerEfeitoDigitacao(mensagensAmor[indiceMensagem], 0);
    soltarCoracoes();
    criarBrilhoAmbiente();
});

btnMaisAmor.addEventListener('click', () => {
    indiceMensagem = (indiceMensagem + 1) % mensagensAmor.length;
    textoEfeito.innerHTML = '';
    fazerEfeitoDigitacao(mensagensAmor[indiceMensagem], 0);
    soltarCoracoes(18);
});

btnSilencio.addEventListener('click', () => {
    soltarCoracoes(10);
    criarBrilhoAmbiente();
});

// 3. Efeito Máquina de Escrever (Digitação fluida)
function fazerEfeitoDigitacao(texto, index) {
    if (index < texto.length) {
        textoEfeito.innerHTML += texto.charAt(index);
        setTimeout(() => fazerEfeitoDigitacao(texto, index + 1), 32);
    }
}

// 4. Efeito de chuva de corações flutuantes
function soltarCoracoes(quantidade = 28) {
    for (let i = 0; i < quantidade; i++) {
        const coracao = document.createElement('div');
        coracao.classList.add('coracao-flutuante');
        coracao.innerHTML = Math.random() > 0.5 ? '❤️' : '💖';
        
        // Estilização aleatória de tamanho, posição e opacidade
        coracao.style.left = Math.random() * 100 + 'vw';
        coracao.style.fontSize = Math.random() * 22 + 14 + 'px';
        coracao.style.opacity = Math.random() * 0.7 + 0.3;
        coracao.style.transform = `rotate(${Math.random() * 360}deg) scale(${Math.random() * 0.6 + 0.8})`;
        
        document.body.appendChild(coracao);

        // Força o navegador a processar o elemento antes da animação começar
        setTimeout(() => {
            coracao.style.top = '-10vh';
            coracao.style.transform = `rotate(${Math.random() * 720}deg) translateX(${Math.random() * 120 - 60}px) scale(${Math.random() * 0.5 + 0.9})`;
        }, 50);

        // Remove o elemento após o término da animação para não sobrecarregar a memória
        setTimeout(() => coracao.remove(), 3050);
    }
}

function criarBrilhoAmbiente() {
    if (!sparkleField) {
        return;
    }

    for (let i = 0; i < 6; i++) {
        const brilho = document.createElement('span');
        brilho.style.position = 'absolute';
        brilho.style.left = `${Math.random() * 100}%`;
        brilho.style.top = `${Math.random() * 100}%`;
        brilho.style.width = `${Math.random() * 5 + 2}px`;
        brilho.style.height = brilho.style.width;
        brilho.style.borderRadius = '50%';
        brilho.style.background = Math.random() > 0.5 ? 'rgba(255, 209, 102, 0.95)' : 'rgba(114, 241, 255, 0.95)';
        brilho.style.boxShadow = '0 0 18px rgba(255, 255, 255, 0.55)';
        brilho.style.pointerEvents = 'none';
        brilho.style.animation = 'pulse 1.4s ease-in-out 1';
        sparkleField.appendChild(brilho);

        setTimeout(() => brilho.remove(), 1600);
    }
}

setInterval(() => {
    if (!painelSurpresa.classList.contains('hidden')) {
        criarBrilhoAmbiente();
    }
}, 2600);