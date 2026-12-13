const btnSim = document.getElementById("btnSim");

btnSim.addEventListener("click", function () {

    const emojis = ["💋"];

    for (let i = 0; i < 25; i++) {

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

const btnNao = document.getElementById("btnNao");

btnNao.addEventListener("click", function () {

    const emojis = ["🥲"];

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