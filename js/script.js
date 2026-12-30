
/* =========================================
   1. APLICAR CONFIGURAÇÕES VISUAIS
========================================= */

function aplicarVisual() {

    const visual = CONFIG.visual;

    // Cores
    document.documentElement.style.setProperty(
        "--cor-principal",
        visual.corPrincipal
    );

    document.documentElement.style.setProperty(
        "--cor-secundaria",
        visual.corSecundaria
    );

    document.documentElement.style.setProperty(
        "--cor-destaque",
        visual.corDestaque
    );

    document.documentElement.style.setProperty(
        "--cor-texto",
        visual.corTexto
    );

    document.documentElement.style.setProperty(
        "--cor-texto-claro",
        visual.corTextoClaro
    );

    document.documentElement.style.setProperty(
        "--cor-branca",
        visual.corBranca
    );

    // Fontes
    document.documentElement.style.setProperty(
        "--fonte-titulo",
        visual.fonteTitulos
    );

    document.documentElement.style.setProperty(
        "--fonte-texto",
        visual.fonteTextos
    );

}


/* =========================================
   2. APLICAR INFORMAÇÕES DA PIZZARIA
========================================= */

function aplicarInformacoes() {

    const pizzaria = CONFIG.pizzaria;

    // Nome da pizzaria
    document.querySelector(".logo").textContent =
        pizzaria.nome;

    document.querySelector(".rodape-marca h2").textContent =
        pizzaria.nome;

    // Slogan
    document.querySelector(".hero h1").textContent =
        pizzaria.slogan;

    document.querySelector(".rodape-marca p").textContent =
        pizzaria.slogan;

    // Descrição principal
    document.querySelector(".hero p").textContent =
        pizzaria.descricao;

    // Sobre a pizzaria
    document.querySelector(".sobre h2").textContent =
        pizzaria.sobreTitulo;

    document.querySelector(".sobre p").textContent =
        pizzaria.sobreDescricao;

    // Nome da página
    document.title = pizzaria.nome + " | Pizzaria";

    // Atualizar a descrição da página
    document.querySelector('meta[name="description"]')
        .content = pizzaria.descricao;

    // Atualizar os direitos autorais
    document.querySelector(".rodape-final p:first-child")
        .textContent = "© " + new Date().getFullYear() +
        " " + pizzaria.nome + ". Todos os direitos reservados.";

}


/* =========================================
   3. APLICAR IMAGENS
========================================= */

function aplicarImagens() {

    const imagens = CONFIG.imagens;

    const imagemHero = document.querySelector(
        ".hero-imagem img"
    );

    const imagemSobre = document.querySelector(
        ".sobre-imagem img"
    );

    imagemHero.src = imagens.hero;
    imagemSobre.src = imagens.sobre;

}


/* =========================================
   4. APLICAR CONTATOS
========================================= */

function aplicarContato() {

    const contato = CONFIG.contato;

    // Informações de contato
    const itens = document.querySelectorAll(".contato-item");

    itens[0].querySelector("p").textContent =
        contato.endereco;

    itens[1].querySelector("p").textContent =
        contato.horario;

    itens[2].querySelector("p").textContent =
        contato.telefone;

    // Link do WhatsApp
    const botaoWhatsApp = document.querySelector(
        "#link-whatsapp"
    );

    const mensagem = encodeURIComponent(
        contato.mensagemWhatsapp
    );

    botaoWhatsApp.href =
        "https://wa.me/" + contato.whatsapp +
        "?text=" + mensagem;

    botaoWhatsApp.target = "_blank";

    botaoWhatsApp.rel = "noopener noreferrer";

}


/* =========================================
   5. APLICAR REDES SOCIAIS
========================================= */

function aplicarRedesSociais() {

    const redes = CONFIG.redesSociais;

    document.querySelector("#link-instagram").href =
        redes.instagram;

    document.querySelector("#link-facebook").href =
        redes.facebook;

}


/* =========================================
   6. APLICAR PROMOÇÕES
========================================= */

function aplicarPromocoes() {

    const promocoes = CONFIG.promocoes;

    document.querySelector(".promocoes h2").textContent =
        promocoes.titulo;

    document.querySelector(".promocoes p").textContent =
        promocoes.descricao;

}


/* =========================================
   7. INICIAR PERSONALIZAÇÃO
========================================= */

function iniciarSite() {

    aplicarVisual();

    aplicarInformacoes();

    aplicarImagens();

    aplicarContato();

    aplicarRedesSociais();

    aplicarPromocoes();

    iniciarCardapio();
}

// Executar quando o HTML estiver carregado
document.addEventListener("DOMContentLoaded", iniciarSite);
