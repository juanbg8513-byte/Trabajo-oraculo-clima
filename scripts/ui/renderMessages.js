
 // Muestra un mensaje al usuario.
export function mostrarMensaje(texto, tipo = "info") {
    const mensaje = document.getElementById("mensaje");

    mensaje.textContent = texto;
    mensaje.className = `mensaje-${tipo}`;
}

export function limpiarMensaje() {
    const mensaje = document.getElementById("mensaje");

    mensaje.textContent = "";
    mensaje.className = "";
}
// Controla el estado de carga.
export function cambiarEstadoCarga(cargando) {
    const boton = document.getElementById("btn-buscar");

    boton.disabled = cargando;

    boton.textContent = cargando
        ? "Consultando..."
        : "Buscar";
}

// Muestra las ciudades encontradas.
export function mostrarResultados(ciudades, alSeleccionar) {
    const contenedor = document.getElementById(
        "resultados-ciudades"
    );

    contenedor.innerHTML = "";

    ciudades.forEach(ciudad => {
        const boton = document.createElement("button");

        boton.type = "button";

        boton.textContent =
            `${ciudad.name}, ${ciudad.country}`;

        boton.addEventListener("click", () => {
            alSeleccionar(ciudad);
        });

        contenedor.appendChild(boton);
    });
}

// Limpia los resultados de búsqueda.
export function limpiarResultados() {
    document.getElementById(
        "resultados-ciudades"
    ).innerHTML = "";
}
