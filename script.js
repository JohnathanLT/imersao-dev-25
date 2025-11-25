let cardContainer = document.querySelector(".card-container"); // Corrigido para selecionar a seção correta
let dados = [];
let caixaBusca; // Variável para o campo de busca

async function buscarDados() {
    let resposta = await fetch("data.json");
    dados = await resposta.json();
    // renderizarCards(dados); // Removido para não exibir os cards ao carregar a página
}

function renderizarCards(dados) {
    // Limpa o container para não duplicar os cards se a função for chamada novamente
    cardContainer.innerHTML = ""; 
    for (let item of dados) { // Renomeado o item do loop para 'item'
        let article = document.createElement("article");
        // O CSS já estiliza 'article', então a classe 'card' não é estritamente necessária
        article.innerHTML = `
            <h2>${item.nome}</h2>
            <p><strong>Ano:</strong> ${item.data_criacao}</p>
            <p>${item.descricao}</p>
            <a href="${item.link}" target="_blank">Saiba Mais</a>
        `;
        cardContainer.appendChild(article);
    }
}

function iniciarBusca() {
    // Pega o valor do input, converte para minúsculas para uma busca case-insensitive
    const caixaBusca = document.getElementById('caixa-busca');
    // Usamos .trim() para remover espaços em branco no início e no fim
    const termoBusca = caixaBusca.value.trim().toLowerCase();

    // Mostra o botão de limpar sempre que uma busca é iniciada
    document.getElementById('botao-limpar').classList.remove('hidden');

    // Verifica se o campo de busca está vazio
    if (termoBusca === "") {
        cardContainer.innerHTML = `<div class="card-aviso"><p>Por favor, digite uma linguagem que deseja buscar!</p></div>`;
        return; // Encerra a função para não executar o resto do código
    }
    
    // Filtra o array 'dados'
    const dadosFiltrados = dados.filter(item => {
        // Verifica se o nome ou a descrição da linguagem inclui o termo pesquisado
        return item.nome.toLowerCase().includes(termoBusca) || 
               item.descricao.toLowerCase().includes(termoBusca);
    });

    // Verifica se a busca não retornou resultados
    if (dadosFiltrados.length === 0) {
        cardContainer.innerHTML = `<div class="card-aviso"><p>Linguagem não encontrada</p></div>`;
    } else {
        // Renderiza os cards com os dados filtrados
        renderizarCards(dadosFiltrados);
    }
}

function resetarPagina() {
    // Limpa o campo de busca
    document.getElementById('caixa-busca').value = "";
    // Limpa o contêiner de resultados
    cardContainer.innerHTML = "";
    // Esconde o botão de limpar busca
    document.getElementById('botao-limpar').classList.add('hidden');
}

buscarDados(); // Chama a função para iniciar o processo

// Adiciona listeners quando o DOM estiver carregado
document.addEventListener('DOMContentLoaded', () => {
    // Listener para a tecla "Enter" no campo de busca
    document.getElementById('caixa-busca').addEventListener('keyup', function(event) {
        if (event.key === "Enter") {
            iniciarBusca();
        }
    });

    // Listener para o clique no botão de limpar
    document.getElementById('botao-limpar').addEventListener('click', resetarPagina);

    // Listener para o clique no título
    document.getElementById('link-titulo').addEventListener('click', resetarPagina);
});