
const musica = document.getElementById("musicaFundo");
const botaoMusica = document.getElementById("botaoMusica");
const textoMusica = document.getElementById("textoMusica");

botaoMusica.addEventListener("click", async function () {
    if (musica.paused) {
        try {
            await musica.play();

            botaoMusica.innerHTML = "❚❚";
            textoMusica.innerHTML = "Pausar música 💗";
        } catch (erro) {
            textoMusica.innerHTML = musica;
        }
    } else {
        musica.pause();

        botaoMusica.innerHTML = "▶";
        textoMusica.innerHTML = "Tocar nossa música 💗";
    }
});
