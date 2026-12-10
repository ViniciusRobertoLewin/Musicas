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

const cardsMusicas = document.querySelectorAll("#musicas .card");
const listaFavoritos = document.querySelector("#listaFavoritos");

let favoritos = [];

cardsMusicas.forEach(function(card) {
    const botao = document.createElement("button");

    botao.textContent = "Adicionar aos favoritos";

    card.appendChild(botao);

    botao.addEventListener("click", function() {
        const musica = card.querySelector("h3").textContent;

        if (favoritos.includes(musica)) {
            favoritos = favoritos.filter(function(item) {
                return item !== musica;
            });

            botao.textContent = "Adicionar aos favoritos";
        } else {
            favoritos.push(musica);
            botao.textContent = "Remover dos favoritos";
        }

        mostrarFavoritos();
    });
});

function mostrarFavoritos() {
    listaFavoritos.innerHTML = "";

    favoritos.forEach(function(musica) {
        const item = document.createElement("p");

        item.textContent = "🎵 " + musica;

        listaFavoritos.appendChild(item);
    });
}
console.log("Pesquisa e favoritos funcionando!");