# Ejercicio 10: Asincronía y Promesas Básicas (setTimeout)

## Enunciado
La base de la interacción reactiva y la comunicación de red son las Promesas. Para entender el ciclo de vida de una Promesa (Pendiente, Resuelta, Rechazada), simula un servicio de subida de archivos al servidor.

### Requisitos:
1. Escribe una función `subirArchivo(nombreArchivo, pesoMegabytes)` que devuelva una promesa de JavaScript.
2. La promesa debe simular una demora de 2 segundos usando `setTimeout`.
3. Criterios de resolución:
   - Si `pesoMegabytes` es menor o igual a 10 (límite de subida), resuelve la promesa retornando un objeto: `{ exito: true, archivo: nombreArchivo, mensaje: "Archivo subido correctamente." }`.
   - Si el peso excede los 10MB, rechaza la promesa con un objeto de error: `{ exito: false, mensaje: "El archivo excede el tamaño máximo permitido de 10MB." }`.
4. Consume la función dos veces:
   - Una vez con un caso exitoso y maneja el resultado con `.then()`.
   - Otra vez provocando el error y capturándolo con `.catch()`.
5. Agrega un bloque `.finally()` que imprima un mensaje informando que la operación de subida ha finalizado (independientemente del resultado).

## Conceptos Clave a Practicar:
- Estructura de constructor `new Promise((resolve, reject) => { ... })`.
- Simulación de procesos asíncronos no bloqueantes con `setTimeout`.
- Manejadores de resolución: `.then()`, `.catch()` y `.finally()`.
