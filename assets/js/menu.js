$(document).ready(function () {

    // Animación de entrada
    $(".container").hide().fadeIn(800);
});

const btnDepositos = document.getElementById("btnDepositos");
const btnEnviar = document.getElementById("btnEnviar");
const btnMovimientos = document.getElementById("btnMovimientos");

btnDepositos.addEventListener("click", () => {
    window.location.href = "depositar.html";
});

btnEnviar.addEventListener("click", () => {
    window.location.href = "transferir.html";
});

btnMovimientos.addEventListener("click", () => {
    window.location.href = "movimientos.html";
});

btnLogout.addEventListener("click", () => {
    localStorage.removeItem("loggedIn");
    alert("Sesión cerrada");
    window.location.href = "login.html";
});