const pokemonList = document.getElementById('pokemonList')
const loadMoreButton = document.getElementById('loadMoreButton')
// pokemonList → é a área da página onde as figurinhas dos Pokémons vão aparecer.
// loadMoreButton → é o botão para carregar mais figurinhas.

const maxRecords = 151
const limit = 10
let offset = 0;
// maxRecords → total de figurinhas (Pokémons) no álbum: 151 (primeira geração).
// limit → quantas figurinhas colocar na página por vez: 10.
// offset → de onde começar a buscar (no início é 0).

function convertPokemonToLi(pokemon) {
    return `
        <li class="pokemon ${pokemon.type}">
            <span class="number">#${pokemon.number}</span>
            <span class="name">${pokemon.name}</span>

            <div class="detail">
                <ol class="types">
                    ${pokemon.types.map((type) => `<li class="type ${type}">${type}</li>`).join('')}
                </ol>

                <img src="${pokemon.photo}"
                    alt="${pokemon.name}">
            </div>
        </li>
    `
// Aqui se cria o cartão HTML de cada Pokémon:
// Nome e número
// Tipos (ex: fogo, água…)
// Foto bonita
// 💡 map(...).join('') pega todos os tipos do Pokémon e transforma numa lista HTML.
}

function loadPokemonItens(offset, limit) {
    pokeApi.getPokemons(offset, limit).then((pokemons = []) => {
        const newHtml = pokemons.map(convertPokemonToLi).join('')
        pokemonList.innerHTML += newHtml
    })
// Pede para a pokeApi buscar Pokémons.
// Transforma cada um em HTML com convertPokemonToLi.
// Cola tudo no pokemonList.
}


loadPokemonItens(offset, limit)
// Quando a página abre, já coloca os 10 primeiros.

loadMoreButton.addEventListener('click', () => {
// offset += limit → pula para a próxima página (ex: se tava em 0, vai pra 10).
// Calcula quantos Pokémons teríamos na próxima página.
    offset += limit
    const qtdRecordsWithNexPage = offset + limit

    if (qtdRecordsWithNexPage >= maxRecords) {
        const newLimit = maxRecords - offset
        loadPokemonItens(offset, newLimit)

        loadMoreButton.parentElement.removeChild(loadMoreButton)
    } else {
        loadPokemonItens(offset, limit)
    }
// Se já vai passar dos 151 Pokémons:
// Busca só os que faltam (newLimit).
// Remove o botão (porque não tem mais nada para carregar).
// Caso contrário, só carrega mais 10.
})