
import { GEOCODING_API } from "../config.js";

// Busca ciudades por su nombre.
export async function buscarCiudades(nombre) {

    const parametros = new URLSearchParams({
        name: nombre,
        count: 10,
        language: "es",
        format: "json"
    });

    const url = `${GEOCODING_API}?${parametros}`;

    try {

        const respuesta = await fetch(url);

        if (!respuesta.ok) {
            throw new Error("No se pudo conectar con el servicio de búsqueda.");
        }

        const datos = await respuesta.json();

        // Si la API no encuentra resultados, devuelve una lista vacía.
        if (!datos.results) {
            return [];
        }

        // Organizamos los datos que necesitamos.
        return datos.results.map(ciudad => ({
            name: ciudad.name,
            country: ciudad.country || "País desconocido",
            latitude: ciudad.latitude,
            longitude: ciudad.longitude,
            timezone: ciudad.timezone || "auto"
        }));

    } catch (error) {

        console.error("Error al buscar ciudades:", error);

        throw new Error(
            "No fue posible buscar la ciudad. Comprueba tu conexión a internet."
        );

    }

}
