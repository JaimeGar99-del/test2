/**
 * Solución - Ejercicio 10: Asincronía y Promesas Básicas
 * 
 * Explicación detallada:
 * - Una Promesa encapsula una tarea diferida en el tiempo.
 * - 'resolve' es la función callback para reportar éxito y pasar datos al '.then()'.
 * - 'reject' es la función callback para reportar un fallo y desviar el flujo al '.catch()'.
 * - '.finally()' se ejecuta siempre al terminar el ciclo, ideal para cerrar loaders de interfaz o limpiar estados de carga.
 */

// 1. Definición del servicio de subida simulado
const subirArchivo = (nombreArchivo, pesoMegabytes) => {
  return new Promise((resolve, reject) => {
    console.log(`Iniciando subida de "${nombreArchivo}" (${pesoMegabytes} MB)... ⏳`);

    // Simulamos un retraso de red de 2000 milisegundos (2 segundos)
    setTimeout(() => {
      const LIMITE_MAXIMO_MB = 10;

      if (pesoMegabytes <= LIMITE_MAXIMO_MB) {
        // Operación exitosa
        resolve({
          exito: true,
          archivo: nombreArchivo,
          mensaje: "Subida completada con éxito en el servidor."
        });
      } else {
        // Operación fallida
        reject({
          exito: false,
          error: "Error de almacenamiento",
          mensaje: `El archivo "${nombreArchivo}" de ${pesoMegabytes}MB supera el límite permitido de ${LIMITE_MAXIMO_MB}MB.`
        });
      }
    }, 2000);
  });
};

// 2. Ejecución: Caso Exitoso
console.log("=== CASO 1: Subida de imagen ===");
subirArchivo("foto_perfil.png", 4.2)
  .then((respuesta) => {
    console.log("Resultado Caso 1 ✅:", respuesta.mensaje);
    console.log("Detalles del archivo subido:", respuesta.archivo);
  })
  .catch((error) => {
    console.error("Fallo Caso 1 ❌:", error.mensaje);
  })
  .finally(() => {
    console.log("Limpieza Caso 1: Loader ocultado.\n");
  });

// 3. Ejecución: Caso Fallido
// Usamos un pequeño delay externo para que los logs no se mezclen de forma confusa
setTimeout(() => {
  console.log("=== CASO 2: Subida de video pesado ===");
  subirArchivo("proyecto_final.mp4", 45.0)
    .then((respuesta) => {
      console.log("Resultado Caso 2 ✅:", respuesta.mensaje);
    })
    .catch((error) => {
      console.error("Fallo Caso 2 ❌:", error.mensaje);
      console.log(`Causa del fallo: ${error.error}`);
    })
    .finally(() => {
      console.log("Limpieza Caso 2: Loader ocultado.\n");
    });
}, 2500);
