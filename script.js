function calcularInteres() {
    let nombre = document.getElementById("nombre").value;
    let deposito = parseFloat(document.getElementById("deposito").value);

    if (isNaN(deposito) || deposito <= 0) {
        alert("Por favor, ingrese una cantidad válida mayor a cero.");
        return;
    }

    let interes = deposito * 0.20;
    let total = deposito + interes;

    let mensaje = `${nombre}, con un interés del 20%, la cantidad final es Q${total.toFixed(2)}.`;

    document.getElementById("resultado").textContent = mensaje;
}
