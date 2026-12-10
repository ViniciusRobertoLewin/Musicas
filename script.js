console.log("MusicPlay iniciado!");
const secaoMusicas = document.querySelector("#musicas");

const pesquisa = document.createElement("input");
pesquisa.type = "text";
pesquisa.placeholder = "Pesquisar música ou artista...";

secaoMusicas.insertBefore(pesquisa, secaoMusicas.querySelector(".cards"));

pesquisa.addEventListener("input", function() {
    const texto = pesquisa.value.toLowerCase();

    const cards = document.querySelectorAll("#musicas .card");

    cards.forEach(function(card) {
        const conteudo = card.textContent.toLowerCase();

        card.style.display = conteudo.includes(texto) ? "block" : "none";
    });
});