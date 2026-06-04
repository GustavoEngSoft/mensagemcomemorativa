const scene = document.querySelector(".scene");
const envelope = document.getElementById("envelope");
const petals = document.getElementById("petals");
const message = document.getElementById("message");
const cursor = document.getElementById("cursor");
const surpriseButton = document.getElementById("surpriseButton");

const mothersDayMessage = `Feliz Dia dos Pais.

Hoje é um dia para celebrar alguém que vai muito além das palavras.

Pai, obrigado por cada ensinamento, por cada conselho dado no momento certo e por cada gesto de cuidado, mesmo quando ele veio em silêncio.

Você me mostrou o valor da honestidade, da perseverança e da responsabilidade. Com seu exemplo, aprendi que a verdadeira força está no caráter, e que o amor se demonstra nas pequenas atitudes do dia a dia.

Obrigado por acreditar em mim, por me apoiar nos desafios e por estar presente em tantos momentos importantes da minha vida.

Que Deus continue abençoando seus caminhos com saúde, paz, alegria e muitas conquistas.

Hoje e sempre, minha gratidão será maior do que qualquer palavra poderia expressar.

Feliz Dia dos Pais!

Com amor.
`;

let typingTimer;
let petalTimer;
let openingTimer;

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

function openLetter(){
    clearTimeout(typingTimer);
    clearTimeout(openingTimer);
    scene.classList.add("open");
    message.textContent = "";
    cursor.style.display = "inline-block";
    surpriseButton.textContent = "abrindo carta...";

    openingTimer = setTimeout(() => {
        typeMessage();
    }, 520);
}

function createPetal(){
    const petal = document.createElement("span");
    const size = Math.random() * 12 + 12;
    const fallTime = Math.random() * 4 + 6;

    petal.classList.add("petal");
    petal.style.left = Math.random() * innerWidth + "px";
    petal.style.width = size + "px";
    petal.style.height = size * 1.38 + "px";
    petal.style.opacity = Math.random() * .45 + .35;
    petal.style.animationDuration = fallTime + "s";
    petal.style.setProperty("--drift", (Math.random() * 220 - 110) + "px");

    petals.appendChild(petal);

    setTimeout(() => {
        petal.remove();
    }, fallTime * 1000);
}

function startPetals(){
    clearInterval(petalTimer);
    petalTimer = setInterval(createPetal, 420);
}

surpriseButton.addEventListener("click", openLetter);
envelope.addEventListener("click", openLetter);

startPetals();
