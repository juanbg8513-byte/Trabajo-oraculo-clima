
import { HISTORY_KEY, UNIT_KEY, MAX_HISTORY } from "../config.js";

// Obtiene el historial guardado.
export function obtenerHistorial() {
    const historial = localStorage.getItem(HISTORY_KEY);
    return historial ? JSON.parse(historial) : [];
}

// Guarda el historial.
export function guardarHistorial(historial) {
    localStorage.setItem(HISTORY_KEY, JSON.stringify(historial));
}

// Agrega una ciudad al historial.
export function agregarAlHistorial(ciudad) {
    let historial = obtenerHistorial();

    historial = historial.filter(item =>
        item.latitude !== ciudad.latitude ||
        item.longitude !== ciudad.longitude
    );

    historial.unshift(ciudad);

    historial = historial.slice(0, MAX_HISTORY);

    guardarHistorial(historial);

    return historial;
}

// Elimina una ciudad del historial.
export function eliminarDelHistorial(indice) {
    const historial = obtenerHistorial();

    historial.splice(indice, 1);

    guardarHistorial(historial);

    return historial;
}

// Obtiene la unidad de temperatura.
export function obtenerUnidad() {
    return localStorage.getItem(UNIT_KEY) || "celsius";
}

// Guarda la unidad seleccionada.
export function guardarUnidad(unidad) {
    localStorage.setItem(UNIT_KEY, unidad);
}
