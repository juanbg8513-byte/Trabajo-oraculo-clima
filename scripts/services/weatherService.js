
import { buscarCiudades } from "../api/geocodingApi.js";
import { obtenerClima } from "../api/weatherApi.js";

// Busca ciudades por su nombre.
export async function buscarUbicaciones(nombre) {
    const ciudades = await buscarCiudades(nombre);
    return ciudades;
}

// Consulta el clima de una ciudad seleccionada.
export async function consultarClima(ciudad) {
    if (
        !ciudad ||
        typeof ciudad.latitude !== "number" ||
        typeof ciudad.longitude !== "number"
    ) {
        throw new Error("La ciudad seleccionada no tiene coordenadas válidas.");
    }

    const datos = await obtenerClima(
        ciudad.latitude,
        ciudad.longitude
    );

    return {
        ciudad: ciudad,
        current: datos.current,
        timezone: datos.timezone,
        units: datos.current_units
    };
}
