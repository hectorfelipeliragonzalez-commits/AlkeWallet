// Espera a que el DOM esté completamente cargado
$(document).ready(function () {

    // Animación de entrada con jQuery
    $(".container").hide().fadeIn(800);

    // Obtener formulario de transferencias
    const transferForm = document.getElementById("transferForm");

    // Obtener usuario desde localStorage
    let user = JSON.parse(localStorage.getItem("user")) || {};
    user.saldo = user.saldo || 0;

    // Evento submit del formulario
    transferForm.addEventListener("submit", (e) => {
        e.preventDefault();

        // Obtener inputs del formulario
        const destinatario = transferForm.querySelector("input[type='email']").value;
        const monto = Number(transferForm.querySelector("input[type='number']").value);

        // Validación del monto
        if (monto <= 0) {
            mostrarMensaje("Ingrese un monto válido", "danger");
            return;
        }

        // Validación de saldo disponible
        if (monto > user.saldo) {
            mostrarMensaje("Saldo insuficiente", "warning");
            return;
        }

        // Descontar saldo al usuario
        user.saldo -= monto;

        // Obtener movimientos existentes o crear arreglo vacío
        const movimientos = JSON.parse(localStorage.getItem("movimientos")) || [];

        // Registrar movimiento
        movimientos.push({
            fecha: new Date().toLocaleString(),
            tipo: `Transferencia a ${destinatario}`,
            monto: -monto
        });

        // Guardar cambios en localStorage
        localStorage.setItem("movimientos", JSON.stringify(movimientos));
        localStorage.setItem("user", JSON.stringify(user));

        // Mensaje de éxito
        mostrarMensaje("Transferencia realizada con éxito", "success");

        // Limpiar formulario
        transferForm.reset();
    });

});


// Función reutilizable para mostrar mensajes visuales
function mostrarMensaje(texto, tipo) {

    $("#mensaje")
        .removeClass("d-none alert-success alert-danger alert-warning")
        .addClass(`alert alert-${tipo}`)
        .text(texto)
        .fadeIn();

    // Oculta el mensaje automáticamente
    setTimeout(() => {
        $("#mensaje").fadeOut();
    }, 2000);
}
