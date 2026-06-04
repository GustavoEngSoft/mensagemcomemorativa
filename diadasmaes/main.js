const scene = document.querySelector(".scene");
const envelope = document.getElementById("envelope");
const petals = document.getElementById("petals");
const message = document.getElementById("message");
const cursor = document.getElementById("cursor");
const surpriseButton = document.getElementById("surpriseButton");

const text = `Feliz Dia das Mães.

Hoje celebramos quem transforma amor em cuidado e carinho em força.

Obrigado por cada abraço, cada conselho e cada gesto de dedicação.

Seu amor é capaz de aquecer corações, trazer esperança e transformar dias comuns em momentos especiais.

Que esta data seja repleta de felicidade, carinho e reconhecimento por tudo o que você representa.

Você merece todas as homenagens, flores e abraços do mundo.

Feliz Dia das Mães!

Com muito amor.`;

let typingTimer;

/* ==========================
   EFEITO DE DIGITAÇÃO
========================== */

function typeMessage(index = 0){

    message.textContent = mothersDayMessage.slice(0, index);

    // Faz a caixa acompanhar a digitação
    const messageBox = document.querySelector(".message-box");
    messageBox.scrollTop = messageBox.scrollHeight;

    if(index <= mothersDayMessage.length){
        typingTimer = setTimeout(() => {
            typeMessage(index + 1);
        }, 30);

        return;
    }

    cursor.style.display = "none";
    surpriseButton.textContent = "reler carta";
}

/* ==========================
   ABRIR CARTA
========================== */

function openLetter() {

    clearTimeout(typingTimer);

    scene.classList.add("open");

    message.textContent = "";

    cursor.style.display = "inline-block";

    surpriseButton.textContent = "abrindo carta...";

    setTimeout(() => {
        typeMessage();
    }, 500);
}

/* ==========================
   PÉTALAS CAINDO
========================== */

function createPetal() {

    const petal = document.createElement("span");

    petal.classList.add("petal");

    const size = Math.random() * 10 + 8;
    const duration = Math.random() * 4 + 5;

    petal.style.left =
        Math.random() * window.innerWidth + "px";

    petal.style.width = size + "px";
    petal.style.height = size * 1.5 + "px";

    petal.style.animationDuration =
        duration + "s";

    petal.style.setProperty(
        "--drift",
        (Math.random() * 200 - 100) + "px"
    );

    petals.appendChild(petal);

    setTimeout(() => {
        petal.remove();
    }, duration * 1000);
}

setInterval(createPetal, 350);

/* ==========================
   EVENTOS
========================== */

if (envelope) {
    envelope.addEventListener("click", openLetter);
}

if (surpriseButton) {
    surpriseButton.addEventListener("click", openLetter);
}