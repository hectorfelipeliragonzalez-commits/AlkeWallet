$(document).ready(function () {

    // Animación de entrada
    $(".container").hide().fadeIn(800);
});

const loginForm = document.getElementById("loginForm");

loginForm.addEventListener("submit", (e) => {
    e.preventDefault();

    const email = document.getElementById("email").value;
    const password = document.getElementById("password").value;

    

// Obtener usuario guardado
    const user = JSON.parse(localStorage.getItem("user"));

    if (!user) {
        alert("No hay usuarios registrados");
        return;
    }

    if (email === user.email && password === user.password) {
        alert("Inicio de sesión exitoso");
        window.location.href = "menu.html";
    } 
    
    else {
        alert("Correo o contraseña incorrectos");
    }
});

btnRegister.addEventListener("click", () => {
    window.location.href = "register.html";
});

