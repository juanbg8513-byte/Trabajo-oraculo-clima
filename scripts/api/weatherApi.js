
import { WEATHER_API } from "../config.js";

// Consulta la información meteorológica de una ciudad.
export async function obtenerClima(latitud, longitud) {

    const parametros = new URLSearchParams({
        latitude: latitud,
        longitude: longitud,
        current: [
            "temperature_2m",
            "relative_humidity_2m",
            "apparent_temperature",
            "is_day",
            "weather_code",
            "wind_speed_10m"
        ].join(","),
        timezone: "auto",
        temperature_unit: "celsius",
        wind_speed_unit: "kmh"
    });

    const url = `${WEATHER_API}?${parametros}`;

    try {

        const respuesta = await fetch(url);

        if (!respuesta.ok) {
            throw new Error("No se pudo consultar el clima.");
        }

        const datos = await respuesta.json();

        if (!datos.current) {
            throw new Error("La API no devolvió información meteorológica.");
        }

        return datos;

    } catch (error) {

        console.error("Error al consultar el clima:", error);

        throw new Error(
            "No fue posible obtener el clima. Comprueba tu conexión."
        );

    }

}
