// Esperar a que cargue el DOM
document.addEventListener("DOMContentLoaded", () => {
    
    console.log("Página cargada correctamente");

    // Ejemplo 1: cambiar texto de un elemento
    const titulo = document.querySelector("#titulo");
    if (titulo) {
        titulo.textContent = "Texto cambiado con JavaScript";
    }

    // Ejemplo 2: botón que cambia color
    const boton = document.querySelector("#btnColor");
    if (boton) {
        boton.addEventListener("click", () => {
            document.body.style.backgroundColor = "#f0f0f0";
        });
    }

    // Ejemplo 3: mostrar alerta
    const btnAlerta = document.querySelector("#btnAlerta");
    if (btnAlerta) {
        btnAlerta.addEventListener("click", () => {
            alert("¡Hola! Esto es una alerta");
        });
    }

    // Ejemplo 4: formulario simple
    const formulario = document.querySelector("#formulario");
    if (formulario) {
        formulario.addEventListener("submit", (e) => {
            e.preventDefault();
            const input = document.querySelector("#nombre");
            alert("Hola " + input.value);
        });
    }

});