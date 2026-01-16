$(document).ready(function () {

    // Animación de entrada con jQuery
    $(".container").hide().fadeIn(800);

    const registerForm = document.getElementById("registerForm");
    const btnLogin = document.getElementById("btnLogin");

    registerForm.addEventListener("submit", (e) => {
        e.preventDefault();

        // Obtener valores del formulario
        const nombre = document.getElementById("regNombre").value;
        const apellido = document.getElementById("regApellido").value;
        const dni = document.getElementById("regDni").value;
        const email = document.getElementById("regEmail").value;
        const password = document.getElementById("regPassword").value;

        // Validación simple
        if (!nombre || !apellido || !dni || !email || !password) {
            mostrarMensaje("Todos los campos son obligatorios", "danger");
            return;
        }

        // Crear objeto usuario
        const user = {
            nombre,
            apellido,
            dni,
            email,
            password,
            saldo: 0
        };

        // Guardar usuario en localStorage
        localStorage.setItem("user", JSON.stringify(user));

        // Mensaje de éxito
        mostrarMensaje("Usuario registrado correctamente", "success");

        // Limpiar formulario
        registerForm.reset();

        // Mostrar en consola (solo para pruebas)
        console.log("Usuario registrado:", user);
    });

    // Botón para ir al login
    btnLogin.addEventListener("click", () => {
        window.location.href = "login.html";
    });

});


// Función reutilizable para mensajes visuales
function mostrarMensaje(texto, tipo) {

    $("#mensaje")
        .removeClass("d-none alert-success alert-danger alert-warning")
        .addClass(`alert alert-${tipo}`)
        .text(texto)
        .fadeIn();

    setTimeout(() => {
        $("#mensaje").fadeOut();
    }, 2000);
}
