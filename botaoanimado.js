const btnNao = document.getElementById("btnNao");
const btnSim = document.getElementById("btnSim");
const area = document.querySelector(".area-botoes");

// Alinhamento inicial
btnSim.style.left = "25%";
btnSim.style.top = "50%";

btnNao.style.left = "75%";
btnNao.style.top = "50%";

btnNao.addEventListener("click", function() {

    const larguraArea = area.clientWidth;
    const alturaArea = area.clientHeight;

    const larguraBotao = btnNao.offsetWidth;
    const alturaBotao = btnNao.offsetHeight;

    const posicaoX = Math.random() * (larguraArea - larguraBotao);
    const posicaoY = Math.random() * (alturaArea - alturaBotao);

    btnNao.style.left = posicaoX + "px";
    btnNao.style.top = posicaoY + "px";

});

btnSim.addEventListener("click", function() {
    document.getElementById("mensagem").style.display = "flex";
});

function fecharMensagem() {
    document.getElementById("mensagem").style.display = "none";
}

const botaoCoracao = document.getElementById("botaoCoracao");

botaoCoracao.addEventListener("click", function () {

    const emojis = ["❤️"];

    for (let i = 0; i < 35; i++) {

        const coracao = document.createElement("span");

        coracao.innerHTML = emojis[
            Math.floor(Math.random() * emojis.length)
        ];

        coracao.style.position = "fixed";
        coracao.style.left = Math.random() * window.innerWidth + "px";
        coracao.style.top = "-50px";
        coracao.style.fontSize = (Math.random() * 20 + 20) + "px";
        coracao.style.zIndex = "99999";
        coracao.style.pointerEvents = "none";

        const duracao = Math.random() * 2 + 3;

        coracao.style.animation = `quedaCoracao ${duracao}s linear forwards`;

        document.body.appendChild(coracao);

        setTimeout(function () {
            coracao.remove();
        }, duracao * 1000);
    }
});