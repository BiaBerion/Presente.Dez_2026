const envelope = document.getElementById("envelope");
const carta = document.getElementById("carta");
const fecharCarta = document.getElementById("fecharCarta");

// Clique no envelope: abre
envelope.addEventListener("click", function () {
    if (!envelope.classList.contains("aberto")) {
        envelope.classList.add("aberto");
    }
});

// Clique na carta: aumenta
carta.addEventListener("click", function () {
    if (envelope.classList.contains("aberto")) {
        carta.classList.add("expandida");
    }
});

// Clique no X: fecha
fecharCarta.addEventListener("click", function (evento) {
    evento.stopPropagation();

    carta.classList.remove("expandida");
    envelope.classList.remove("aberto");
});