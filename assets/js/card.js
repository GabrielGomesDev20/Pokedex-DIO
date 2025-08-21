

//Parte para abrir o card + overlay
const testeCard = document.getElementById("pokemonList");
const openCard = document.getElementById("card");
const openOverlay = document.getElementById("overlay");

function addCardTela() {
    openCard.classList.remove('hidden');
    openOverlay.classList.remove('hidden');
    console.log('funcionou o click')
}

testeCard.addEventListener("click", addCardTela);


//Parte de fechar o card + overlay

const closeBtn = document.getElementById('closeBtn');
const closeCard = document.getElementById('card');

function closeModal() {
    closeCard.classList.add('hidden');
    openOverlay.classList.add('hidden');
    console.log('Botão X funcionando')
}

closeBtn.addEventListener('click', closeModal);

// Parte que lê qual pokemon tem na tela



// Parte que adicona os dados no card maior

// Função para buscar os detalhes de um Pokémon específico
// Essa função deve ser adaptada para a sua 'pokeApi'




