var regras = document.getElementById("regras");

function abrirRegras(){
    regras.style.display = "flex";
}

function fecharRegras(){
    regras.style.display = "none";
}

var pedra = document.querySelector(".pedra");
var papel = document.querySelector(".papel");
var tesoura = document.querySelector(".tesoura");
var lagarto = document.querySelector(".lagarto");
var spock = document.querySelector(".spock");
var cards = document.querySelectorAll(".card");
var escolhaJogador = "";
var escolhaCPU = "";
var scorePlayer = 0;
var scoreCPU = 0;
var placares = document.querySelectorAll(".jogador h2");
var rodadaNumero = document.querySelector(".numero-rodada span");
var rodada = 1;

cards.forEach(card => {
    card.addEventListener("click", () => {
        cards.forEach(c => {
            c.classList.remove("ativo");
        });
        card.classList.add("ativo");
        var button = card.querySelector("button");
        escolhaJogador = button.value;
    });
});

var botaoDuelo = document.querySelector(".botao-duelo");
botaoDuelo.addEventListener("click", iniciarDuelo);
function iniciarDuelo(){
    if(escolhaJogador == ""){
        alert("Escolha uma carta primeiro!");
        return;
    }
    var escolhas = [
        "pedra",
        "papel",
        "tesoura",
        "lagarto",
        "spock"
    ];

    var random = Math.floor(Math.random() * 5);
    escolhaCPU = escolhas[random];
    verificarResultado();
}

function verificarResultado(){
    var venceu = false;
    if(
        escolhaJogador == "pedra" && (escolhaCPU == "tesoura" || escolhaCPU == "lagarto") ||
        escolhaJogador == "papel" && (escolhaCPU == "pedra" || escolhaCPU == "spock") ||
        escolhaJogador == "tesoura" && (escolhaCPU == "papel" || escolhaCPU == "lagarto") ||
        escolhaJogador == "lagarto" && (escolhaCPU == "papel" || escolhaCPU == "spock") ||
        escolhaJogador == "spock" && (escolhaCPU == "pedra" || escolhaCPU == "tesoura")
    ){
        venceu = true;
    }
    if(escolhaJogador == escolhaCPU){
        mostrarResultado(
            "EMPATE",
            "Você e o computador escolheram " + escolhaJogador.toUpperCase()
        );
    }

    else if(venceu){
        scorePlayer++;
        placares[0].innerHTML = scorePlayer;
        mostrarResultado(
            "VOCÊ GANHOU",
            "O computador escolheu " + escolhaCPU.toUpperCase()
        );
    }

    else{
        scoreCPU++;
        placares[1].innerHTML = scoreCPU;
        mostrarResultado(
            "VOCÊ PERDEU",
            "O computador escolheu " + escolhaCPU.toUpperCase()
        );
    }

    rodada++;
    rodadaNumero.innerHTML = rodada;

}

function mostrarResultado(titulo, texto){
    var popup = document.createElement("div");
    popup.classList.add("popup-resultado");
    popup.innerHTML = `
    
        <div class="popup-box">
            <h2>${titulo}</h2>
            <p>${texto}</p>
            <button onclick="fecharPopup()">
                CONTINUAR
            </button>
        </div>
    `;
    document.body.appendChild(popup);
}

function fecharPopup(){
    document.querySelector(".popup-resultado").remove();
}