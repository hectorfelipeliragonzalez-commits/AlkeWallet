$(document).ready(function () {

    // animación de entrada
    $(".container").hide().fadeIn(800);

    // obtener el formulario de depósito desde el DOM
    const depositForm = document.getElementById("depositForm");

    // Obtiene el usuario guardado en localStorage
    let user = JSON.parse(localStorage.getItem("user")) || {};

    user.saldo = user.saldo || 0;

    // evento submit del formulario
    depositForm.addEventListener("submit", (e) => {

        e.preventDefault();

        // convertir el dato a numero
        const monto = Number(depositForm.querySelector("input").value);

        // debe ser mayor a 0
        if (monto <= 0) {
           
            mostrarMensaje("Ingrese un monto válido", "danger");   //mensaje jquery
            return;
        }

        // suma el monto al saldo del usuario
        user.saldo += monto;

        // Actualiza datos del usuario en localStorage
        localStorage.setItem("user", JSON.stringify(user));

        mostrarMensaje("Depósito realizado con éxito", "success");

        // Limpia el formulario
        depositForm.reset();
    });

});


// Función para mostrar mensajes visuales
function mostrarMensaje(texto, tipo) {

    $("#mensaje")
        .removeClass("d-none alert-success alert-danger alert-warning")
        .addClass(`alert alert-${tipo}`)
        .text(texto)
        .fadeIn();
        setTimeout(() => {$("#mensaje").fadeOut();}, 2000);
}
