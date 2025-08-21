console.log("Está funcionando isso aqui meu fio, vai com Fé que vai dar tudo certo! Confia no seu processo ")

const pokemonList = document.getElementById('pokemonList');
const loadMoreButton = document.getElementById('loadMoreButton');

const maxRecords = 252;
const limit = 8;
let offset = 0;


function loadPokemonItens(offset, limit) {
    pokeApi.getPokemons(offset, limit).then((pokemons = []) => {
        const newHtml = pokemons.map((pokemon) => `
          <li class="pokemon ${pokemon.type}" data-id="${pokemon.number}" id="pokemon-fix">
                     <span class="number">#${pokemon.number}</span>
                     <span class="nome">${pokemon.name}</span>

                     <div class="detail">
                         <ol class="types">
                             ${pokemon.types.map((type) => `<li class="type ${type}">${type}</li>`).join('')}
                         </ol>
                         <img src="${pokemon.photo}" alt="${pokemon.name}">
                     </div>
                 </li>
        `).join('');
        pokemonList.innerHTML += newHtml;
})




}

loadPokemonItens(offset, limit);

loadMoreButton.addEventListener('click', () => {
    offset += limit;

    const qtdRecordsNexPage = offset + limit;

    if (qtdRecordsNexPage >= maxRecords) {
        const newLimit = maxRecords - offset;
        loadPokemonItens(offset, newLimit);
        loadMoreButton.parentElement.removeChild(loadMoreButton);

    } else{
        loadPokemonItens(offset, limit)

    }

})




//parte do button que sobre a página
const backBtn = document.getElementById('backToTop');

function scrollToTop() {
    window.scrollTo({ top: 0, behavior: 'smooth' });
}

backBtn.addEventListener('click', scrollToTop);

