
document.addEventListener("DOMContentLoaded", function () {

    const musica = document.getElementById("musicaFundo");
    const botaoMusica = document.getElementById("botaoMusica");

    console.log("JavaScript carregado!");
    console.log("Botão encontrado:", botaoMusica);
    console.log("Áudio encontrado:", musica);

    if (!musica || !botaoMusica) {
        console.error("Não foi possível encontrar os elementos!");
        return;
    }

    botaoMusica.addEventListener("click", async function () {

        console.log("Botão clicado!");

        if (musica.paused) {

            try {
                await musica.play();
                botaoMusica.textContent = "❚❚";
                console.log("Música reproduzindo!");

            } catch (erro) {
                console.error("Erro ao tocar:", erro);
            }

        } else {

            musica.pause();
            botaoMusica.textContent = "▶";
            console.log("Música pausada!");

        }

    });

});
