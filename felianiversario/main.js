const texto = `Feliz aniversário, meu amor.

Hoje é o dia de celebrar a sua vida, o seu sorriso e esse jeito único que você tem de deixar tudo mais leve.

Que este novo ciclo venha cheio de carinho, saúde, sonhos realizados e momentos que abracem o seu coração.

Você merece tudo aquilo que há de mais bonito.

Feliz aniversário! ❤️`;

const message = document.getElementById("message");
const cursor = document.getElementById("cursor");
const btn = document.getElementById("btn");

let timer;

function escrever(i = 0){

    message.textContent = texto.slice(0, i);

    if(i <= texto.length){

        timer = setTimeout(() => {
            escrever(i + 1);
        }, 35);

        return;
    }

    cursor.style.display = "none";
}

function iniciar(){

    clearTimeout(timer);

    message.textContent = "";

    cursor.style.display = "inline-block";

    escrever();
}

btn.addEventListener("click", iniciar);

iniciar();

setInterval(() => {

    const spark = document.createElement("div");

    spark.className = "spark";

    spark.style.left =
        Math.random() * window.innerWidth + "px";

    spark.style.top =
        Math.random() * window.innerHeight + "px";

    document.body.appendChild(spark);

    setTimeout(() => {
        spark.remove();
    }, 3000);

}, 120);

setInterval(() => {

    const heart = document.createElement("div");

    heart.className = "heart";

    heart.innerHTML = "💖";

    heart.style.left =
        Math.random() * window.innerWidth + "px";

    document.body.appendChild(heart);

    setTimeout(() => {
        heart.remove();
    }, 7000);

}, 1000);

function createGoldParticle(){

    const particle = document.createElement("div");

    particle.className = "gold-particle";

    particle.style.left =
        Math.random() * window.innerWidth + "px";

    particle.style.top =
        Math.random() * window.innerHeight + "px";

    particle.style.animationDuration =
        (Math.random() * 3 + 2) + "s";

    particle.style.opacity =
        Math.random() * .8 + .2;

    document.body.appendChild(particle);

    setTimeout(()=>{
        particle.remove();
    },5000);
}

setInterval(createGoldParticle, 50);