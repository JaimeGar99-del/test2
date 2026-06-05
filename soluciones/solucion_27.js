/**
 * Solución - Ejercicio 27: Desestructuración y Parámetros Rest/Spread
 * 
 * Explicación detallada:
 * - El operador rest '...datosPublicos' en el lado izquierdo de la asignación agrupa todas las propiedades que no desestructuramos.
 * - El operador spread '...objeto' en el lado derecho esparce las propiedades en un nuevo objeto literal.
 * - La fusión de objetos antepone los valores por defecto y agrega los del usuario después; las llaves coincidentes se sobrescriben en orden de lectura.
 */

const respuestaDb = {
  id: 504,
  username: "dev_junior",
  claveHash: "9a2f7c001b",
  tokenSesion: "jwt_tok_99182",
  perfil: { nombre: "Lucas Torres", pais: "Argentina" }
};

console.log("=== DATOS ORIGINALES DE BASE DE DATOS ===");
console.log(respuestaDb);

// Aislamiento de datos sensibles usando Desestructuración + Rest
const { claveHash, tokenSesion, ...datosPublicos } = respuestaDb;

console.log("\n=== DATOS PRIVADOS EXTRAÍDOS ===");
console.log(`Clave Hash: ${claveHash}`);
console.log(`Token Sesión: ${tokenSesion}`);

console.log("\n=== OBJETO PÚBLICO SANITIZADO (REST) ===");
console.log(datosPublicos);

// Fusión de configuraciones con el operador Spread
const configDefecto = {
  tema: "claro",
  idioma: "es",
  notificaciones: true,
  moneda: "USD"
};

const configUsuario = {
  tema: "oscuro",
  notificaciones: false
};

const configuracionFinal = {
  ...configDefecto,
  ...configUsuario
};

console.log("\n=== PREFERENCIAS FINALES APLICADAS (SPREAD) ===");
console.log(configuracionFinal);
