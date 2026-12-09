
import {
    obtenerDescripcion,
    obtenerSimbolo
} from "../utils/weatherCodes.js";

import {
    convertirTemperatura,
    formatearTemperatura,
    formatearFecha
} from "../utils/helpers.js";

// Muestra la información meteorológica.
export function mostrarClima(datos, unidad) {
    const { ciudad, current } = datos;

    const temperatura = convertirTemperatura(
        current.temperature_2m,
        unidad
    );

    const sensacion = convertirTemperatura(
        current.apparent_temperature,
        unidad
    );

    document.getElementById("ciudad").textContent =
        `${ciudad.name}, ${ciudad.country}`;

    document.getElementById("fecha").textContent =
        formatearFecha(current.time);

    document.getElementById("temperatura").textContent =
        formatearTemperatura(temperatura);

    document.getElementById("descripcion").textContent =
        obtenerDescripcion(current.weather_code);

    document.getElementById("icono-clima").textContent =
        obtenerSimbolo(current.weather_code, current.is_day);

    document.getElementById("humedad").textContent =
        `${current.relative_humidity_2m}%`;

    document.getElementById("sensacion-termica").textContent =
        formatearTemperatura(sensacion);

    document.getElementById("viento").textContent =
        `${current.wind_speed_10m} km/h`;

    mostrarAlertaTermica(current.apparent_temperature);
}

// Muestra una alerta según la sensación térmica.
function mostrarAlertaTermica(sensacion) {
    const alerta = document.getElementById("alerta-termica");

    if (sensacion >= 35) {
        alerta.textContent = "⚠️ Alerta: sensación térmica elevada.";
        alerta.style.color = "#ff6b6b";
    } else if (sensacion <= 5) {
        alerta.textContent = "❄️ Alerta: sensación térmica baja.";
        alerta.style.color = "#7dd3fc";
    } else {
        alerta.textContent = "✨ Sensación térmica moderada.";
        alerta.style.color = "#d8b56d";
    }
}
