
/* =====================================
   MENU RESPONSIVO
===================================== */

const menuToggle = document.getElementById("menu-toggle");
const navLinks = document.getElementById("nav-links");

// ABRIR E FECHAR MENU

menuToggle.addEventListener("click", function () {

    navLinks.classList.toggle("open");

    const menuAberto = navLinks.classList.contains("open");

    menuToggle.textContent = menuAberto ? "✕" : "☰";

    menuToggle.setAttribute(
        "aria-expanded",
        menuAberto
    );

    menuToggle.setAttribute(
        "aria-label",
        menuAberto ? "Fechar menu" : "Abrir menu"
    );

});


/* =====================================
   FECHAR MENU AO CLICAR NOS LINKS
===================================== */

const linksMenu = document.querySelectorAll(".nav-links a");

linksMenu.forEach(function(link) {

    link.addEventListener("click", function() {

        navLinks.classList.remove("open");

        menuToggle.textContent = "☰";

        menuToggle.setAttribute(
            "aria-expanded",
            "false"
        );

        menuToggle.setAttribute(
            "aria-label",
            "Abrir menu"
        );

    });

});


/* =====================================
   ATUALIZAR ANO DO RODAPÉ
===================================== */

const ano = document.getElementById("ano");

ano.textContent = new Date().getFullYear();


/* =====================================
   MENSAGEM DE VERIFICAÇÃO
===================================== */

console.log("Portfólio de Franklin carregado com sucesso!");
