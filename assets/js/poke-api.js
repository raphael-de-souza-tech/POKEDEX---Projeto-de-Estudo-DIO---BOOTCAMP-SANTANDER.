
const pokeApi = {}

function convertPokeApiDetailToPokemon(pokeDetail) {
// Essa função pega um monte de informações bagunçadas que vêm da internet (pokeDetail) e coloca tudo arrumado dentro de um objeto Pokemon (como se fosse uma ficha de personagem).
    const pokemon = new Pokemon()
    pokemon.number = pokeDetail.id
    pokemon.name = pokeDetail.name
//aqui busca-se no sistema o nome e a identificação dos pokemon

    const types = pokeDetail.types.map((typeSlot) => typeSlot.type.name)
    const [type] = types
// types é uma lista com todos os tipos do Pokémon (ex: ["fire", "flying"]).
// [type] = types pega só o primeiro tipo (ex: "fire").
    pokemon.types = types
    pokemon.type = type

    pokemon.photo = pokeDetail.sprites.other.dream_world.front_default
// aqui pegando a foto diretamente da documentação 
    return pokemon
// aqui pronto pra usar o pokemon
}

pokeApi.getPokemonDetail = (pokemon) => {
    return fetch(pokemon.url)
        .then((response) => response.json())
        .then(convertPokeApiDetailToPokemon)
//Isso é o robô indo até um endereço da internet (pokemon.url), pegando as informações e passando para aquela função que arruma tudo (convertPokeApiDetailToPokemon).
}

pokeApi.getPokemons = (offset = 0, limit = 5) => {
    const url = `https://pokeapi.co/api/v2/pokemon?offset=${offset}&limit=${limit}`

    return fetch(url)
        .then((response) => response.json())
//Vai lá buscar os Pokémons e transforma o que veio em formato JSON (que é tipo um texto organizado).
        .then((jsonBody) => jsonBody.results)
//Pega só a lista de Pokémons (cada um com nome e url).
        .then((pokemons) => pokemons.map(pokeApi.getPokemonDetail))
//Para cada Pokémon da lista, ele chama getPokemonDetail para buscar os detalhes.
        .then((detailRequests) => Promise.all(detailRequests))
//Espera TODOS os pedidos terminarem (porque demora um pouco para vir da internet).
        .then((pokemonsDetails) => pokemonsDetails)
//Quando tudo terminar, ele devolve a lista de Pokémons completinha.
}

// Esse código faz:
// Vai até a PokéAPI.
// Pega a lista de Pokémons.
// Para cada um, busca as informações completas.
// Organiza tudo numa ficha bonitinha.