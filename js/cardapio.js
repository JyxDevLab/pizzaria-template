
/* =========================================
            CARDÁPIO
   Edite este arquivo para adicionar,
   remover ou modificar produtos.
========================================= */


/* =========================================
   1. LISTA DE PRODUTOS
========================================= */

const CARDAPIO = [

    // =====================================
    // PIZZAS TRADICIONAIS
    // =====================================

    {
        id: 1,
        nome: "Margherita",
        descricao: "Molho de tomate, mussarela, tomate e manjericão.",
        preco: 39.90,
        categoria: "tradicionais",
        imagem: "assets/pizzas/margherita.png"
    },

    {
        id: 2,
        nome: "Calabresa",
        descricao: "Molho de tomate, mussarela, calabresa e cebola.",
        preco: 42.90,
        categoria: "tradicionais",
        imagem: "assets/pizzas/calabresa.png"
    },


    // =====================================
    // PIZZAS ESPECIAIS
    // =====================================

    {
        id: 3,
        nome: "Quatro Queijos",
        descricao: "Mussarela, provolone, parmesão e gorgonzola.",
        preco: 49.90,
        categoria: "especiais",
        imagem: "assets/pizzas/quatro-queijos.png"
    },


    // =====================================
    // PIZZAS DOCES
    // =====================================

    {
        id: 4,
        nome: "Chocolate",
        descricao: "Chocolate cremoso com cobertura especial.",
        preco: 44.90,
        categoria: "doces",
        imagem: "assets/pizzas/chocolate.png"
    }

];


/* =========================================
   2. FORMATAR PREÇOS
========================================= */

function formatarPreco(preco) {

    return preco.toLocaleString("pt-BR", {
        style: "currency",
        currency: "BRL"
    });

}


/* =========================================
   3. MOSTRAR PRODUTOS NA TELA
========================================= */

function mostrarProdutos(produtos) {

    const listaProdutos = document.querySelector(
        "#lista-produtos"
    );

    // Limpar os produtos anteriores
    listaProdutos.innerHTML = "";

    // Verificar se existem produtos
    if (produtos.length === 0) {

        listaProdutos.innerHTML =
            "<p>Nenhum produto encontrado.</p>";

        return;
    }

    // Criar um card para cada produto
    produtos.forEach(function(produto) {

        const card = document.createElement("div");

        card.classList.add("produto-card");

        card.innerHTML = `

            <img
                src="${produto.imagem}"
                alt="${produto.nome}"
            >

            <div class="produto-info">

                <h3>${produto.nome}</h3>

                <p>${produto.descricao}</p>

                <span class="produto-preco">
                    ${formatarPreco(produto.preco)}
                </span>

            </div>

        `;

        // Adicionar o card na página
        listaProdutos.appendChild(card);

    });

}


/* =========================================
   4. FILTRAR CATEGORIAS
========================================= */

function iniciarFiltros() {

    const botoes = document.querySelectorAll(
        ".categoria"
    );

    botoes.forEach(function(botao) {

        botao.addEventListener("click", function() {

            // Remover seleção anterior
            botoes.forEach(function(item) {
                item.classList.remove("ativa");
            });

            // Ativar botão clicado
            botao.classList.add("ativa");

            // Descobrir categoria selecionada
            const categoria = botao.dataset.categoria;

            // Mostrar todos os produtos
            if (categoria === "todas") {

                mostrarProdutos(CARDAPIO);

                return;
            }

            // Filtrar produtos pela categoria
            const produtosFiltrados = CARDAPIO.filter(
                function(produto) {
                    return produto.categoria === categoria;
                }
            );

            mostrarProdutos(produtosFiltrados);

        });

    });

}


/* =========================================
   5. INICIAR CARDÁPIO
========================================= */

function iniciarCardapio() {

    // Mostrar todos os produtos inicialmente
    mostrarProdutos(CARDAPIO);

    // Ativar os filtros
    iniciarFiltros();

}
