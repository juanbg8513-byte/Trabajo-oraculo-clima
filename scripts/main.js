
import {
    buscarUbicaciones,
    consultarClima
} from "./services/weatherService.js";

import {
    obtenerHistorial,
    agregarAlHistorial,
    eliminarDelHistorial,
    obtenerUnidad,
    guardarUnidad
} from "./services/storageService.js";

import { mostrarClima } from "./ui/renderWeather.js";
import { mostrarHistorial } from "./ui/renderHistory.js";

import {
    mostrarMensaje,
    limpiarMensaje,
    cambiarEstadoCarga,
    mostrarResultados,
    limpiarResultados
} from "./ui/renderMessages.js";

// Elementos del HTML.
const formulario = document.getElementById("form-busqueda");
const inputCiudad = document.getElementById("input-ciudad");
const botonCelsius = document.getElementById("unidad-celsius");
const botonFahrenheit = document.getElementById("unidad-fahrenheit");
const listaHistorial = document.getElementById("historial");

// Estado de la aplicación.
let unidadActual = obtenerUnidad();
let ultimoClima = null;
let cargando = false;

// Inicializa la aplicación.
function iniciarAplicacion() {
    mostrarHistorial(obtenerHistorial());
    actualizarBotonesUnidad();
}

// Busca ciudades.
formulario.addEventListener("submit", async (evento) => {
    evento.preventDefault();

    if (cargando) return;

    const nombre = inputCiudad.value.trim();

    limpiarMensaje();
    limpiarResultados();

    if (nombre.length < 2) {
        mostrarMensaje(
            "Escribe un nombre de ciudad válido.",
            "error"
        );
        return;
    }

    try {
        cargando = true;
        cambiarEstadoCarga(true);

        mostrarMensaje("Buscando ciudades...");

        const ciudades = await buscarUbicaciones(nombre);

        if (ciudades.length === 0) {
    mostrarMensaje(
        `🔮 El oráculo no encontró la ciudad "${nombre}". Verifica el nombre e inténtalo nuevamente.`,
        "error"
    );
    return;
}

        if (ciudades.length === 1) {
            cargando = false;
            await seleccionarCiudad(ciudades[0]);
        } else {
            mostrarMensaje("Selecciona una ciudad:");

            mostrarResultados(ciudades, seleccionarCiudad);
        }

    } catch (error) {
        mostrarMensaje(error.message, "error");

    } finally {
        cargando = false;
        cambiarEstadoCarga(false);
    }
});

// Consulta el clima de la ciudad seleccionada.
async function seleccionarCiudad(ciudad) {
    if (cargando) return;

    try {
        cargando = true;

        limpiarResultados();
        cambiarEstadoCarga(true);

        mostrarMensaje("Consultando el oráculo...");

        ultimoClima = await consultarClima(ciudad);

        mostrarClima(ultimoClima, unidadActual);

        const historial = agregarAlHistorial(ciudad);

        mostrarHistorial(historial);

        limpiarMensaje();

    } catch (error) {
        mostrarMensaje(error.message, "error");

    } finally {
        cargando = false;
        cambiarEstadoCarga(false);
    }
}

// Cambia la unidad de temperatura.
function cambiarUnidad(unidad) {
    unidadActual = unidad;

    guardarUnidad(unidad);

    actualizarBotonesUnidad();

    if (ultimoClima) {
        mostrarClima(ultimoClima, unidadActual);
    }
}

// Actualiza los botones de temperatura.
function actualizarBotonesUnidad() {
    botonCelsius.classList.toggle(
        "active",
        unidadActual === "celsius"
    );

    botonFahrenheit.classList.toggle(
        "active",
        unidadActual === "fahrenheit"
    );
}

// Eventos de los botones de temperatura.
botonCelsius.addEventListener("click", () => {
    cambiarUnidad("celsius");
});

botonFahrenheit.addEventListener("click", () => {
    cambiarUnidad("fahrenheit");
});

// Gestiona los botones del historial.
listaHistorial.addEventListener("click", (evento) => {
    if (cargando) return;

    const boton = evento.target.closest("button");

    if (!boton) return;

    if (boton.dataset.historyIndex !== undefined) {
        const indice = Number(boton.dataset.historyIndex);

        const historial = obtenerHistorial();

        const ciudad = historial[indice];

        if (ciudad) {
            seleccionarCiudad(ciudad);
        }
    }

    if (boton.dataset.deleteIndex !== undefined) {
        const indice = Number(boton.dataset.deleteIndex);

        const historial = eliminarDelHistorial(indice);

        mostrarHistorial(historial);
    }
});

// Ejecuta la aplicación.
iniciarAplicacion();
