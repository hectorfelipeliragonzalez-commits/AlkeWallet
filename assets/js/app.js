$(document).ready(function () {

    // Animación de entrada
    $(".container").hide().fadeIn(800);
});

const btnIngreso = document.getElementById('btnIngreso')
const btnRegistro = document.getElementById('btnRegistro');


//Funcionalidad botones pantalla principal
btnIngreso.addEventListener("click", () => {
    window.location.href = "login.html";
});

btnRegistro.addEventListener("click", () => {
    window.location.href = "register.html";
});

