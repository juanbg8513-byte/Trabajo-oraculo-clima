
 // Convierte la temperatura según la unidad seleccionada.
export function convertirTemperatura(celsius, unidad) {
    if (unidad === "fahrenheit") {
        return (celsius * 9 / 5) + 32;
    }

    return celsius;
}

// Formatea la temperatura.
export function formatearTemperatura(valor) {
    return `${Math.round(valor)}°`;
}

// Formatea la fecha y la hora local de la ciudad.
export function formatearFecha(fecha) {
    const fechaLocal = new Date(fecha);

    return fechaLocal.toLocaleString("es-CO", {
        day: "numeric",
        month: "long",
        year: "numeric",
        hour: "2-digit",
        minute: "2-digit"
    });
}
