
export function mostrarHistorial(historial) {
    const lista = document.getElementById("historial");

    lista.innerHTML = "";

    if (historial.length === 0) {
        const elemento = document.createElement("li");

        elemento.textContent = "Aún no hay consultas registradas.";

        lista.appendChild(elemento);

        return;
    }

    historial.forEach((ciudad, indice) => {
        const elemento = document.createElement("li");

        const botonCiudad = document.createElement("button");

        botonCiudad.textContent =
            `${ciudad.name}, ${ciudad.country}`;

        botonCiudad.dataset.historyIndex = indice;

        const botonEliminar = document.createElement("button");

        botonEliminar.textContent = "✕";
        botonEliminar.title = "Eliminar del historial";
        botonEliminar.dataset.deleteIndex = indice;

        elemento.appendChild(botonCiudad);
        elemento.appendChild(botonEliminar);

        lista.appendChild(elemento);
    });
}
