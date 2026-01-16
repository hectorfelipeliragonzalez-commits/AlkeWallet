$(document).ready(function () {

    // Animación de entrada
    $(".container").hide().fadeIn(800);

    // Obtener usuario y movimientos desde localStorage
    const user = JSON.parse(localStorage.getItem("user")) || {};
    const movimientos = JSON.parse(localStorage.getItem("movimientos")) || [];

    // Mostrar saldo actual
    const saldo = user.saldo || 0;
    $("#saldoActual").text(saldo);

    const lista = $("#listaMovimientos");

    // Si no hay movimientos registrados
    if (movimientos.length === 0) {
        lista.append(`
            <li class="list-group-item text-center text-muted">
                No hay movimientos registrados
            </li>
        `);
        return;
    }

    // Recorrer y mostrar movimientos
    movimientos.forEach(mov => {

        const claseMonto = mov.monto < 0 ? "text-danger" : "text-success";
        const signo = mov.monto < 0 ? "-" : "+";

        lista.append(`
            <li class="list-group-item d-flex justify-content-between align-items-center">
                <div>
                    <strong>${mov.tipo}</strong><br>
                    <small class="text-muted">${mov.fecha}</small>
                </div>
                <span class="${claseMonto}">
                    ${signo}$${Math.abs(mov.monto)}
                </span>
            </li>
        `);
    });

});
