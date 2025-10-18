const botaoPlayPause = document.getElementById("play-pause");
const botaoProximoCapitulo = document.getElementById("proximo");
const botaoCapituloAnterior = document.getElementById("anterior");
const audio = document.getElementById("audio-capitulo");
const textoCapitulo = document.getElementById("capitulo");
const totalDeCapitulos = 10;

let taTocando = false;
let capituloAtual = 1;


function tocarFaixa() {
    audio.play();
    taTocando = true;

    botaoPlayPause.classList.add("tocando");
}

function pausarFaixa() {
    audio.pause();
    taTocando = false;

    botaoPlayPause.classList.remove("tocando");
}

function tocarOuPausar() {
    if(taTocando === true) {
        pausarFaixa();
    } else{
        tocarFaixa();
    }
}

function proximoCapitulo() {
    pausarFaixa();
    if(capituloAtual < totalDeCapitulos) {
        capituloAtual = capituloAtual + 1;
    } else {
        capituloAtual = 1;
    }

    audio.src = "./audios/" + capituloAtual + ".mp3";
    textoCapitulo.innerText = "Capitulo " + capituloAtual;
}

function capituloAnterior() {
    pausarFaixa();
    if(capituloAtual === 1) {
        capituloAtual = totalDeCapitulos;
    } else {
        capituloAtual = capituloAtual - 1;
    }

    audio.src = "./audios/" + capituloAtual + ".mp3";
    textoCapitulo.innerText = "Capitulo " + capituloAtual;
}

botaoPlayPause.addEventListener('click', tocarOuPausar);
botaoProximoCapitulo.addEventListener('click', proximoCapitulo);
botaoCapituloAnterior.addEventListener('click', capituloAnterior);