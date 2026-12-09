
/* =================================
   CONFIGURACIÓN DE LAS API
================================= */

// API para buscar ciudades
export const GEOCODING_API =
    "https://geocoding-api.open-meteo.com/v1/search";

// API para consultar el clima
export const WEATHER_API =
    "https://api.open-meteo.com/v1/forecast";


/* =================================
   CONFIGURACIÓN DEL HISTORIAL
================================= */

// Nombre que tendrá el historial en localStorage
export const HISTORY_KEY = "oraculo_historial";

// Nombre para guardar la unidad de temperatura
export const UNIT_KEY = "oraculo_unidad";

// Cantidad máxima de ciudades guardadas
export const MAX_HISTORY = 5;
