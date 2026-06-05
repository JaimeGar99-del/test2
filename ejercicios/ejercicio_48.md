# Ejercicio 48: Sistema de Cacheo Asíncrono con TTL (Time-To-Live)

## Enunciado
Hacer peticiones recurrentes de red a endpoints de catálogo cuyos datos cambian poco consume ancho de banda y degrada el rendimiento. Crear un envoltorio de servicios asíncrono que almacene en caché las respuestas con un tiempo de vida (TTL) determinado en milisegundos permite que llamadas duplicadas se resuelvan de inmediato desde la memoria RAM del cliente.

Diseña un servicio de caché de peticiones asíncronas con temporizador de caducidad.

### Requisitos:
1. Crea una clase `CacheService`.
2. Almacena las entradas en un `Map` interno: la clave será la URL consultada y el valor será un objeto: `{ datos: respuesta, expiraTimestamp: timestamp }`.
3. Provee un método asíncrono `obtener(url, callbackPeticion, ttlMs)`:
   - Comprueba si existe la URL en el `Map`.
   - Si existe y la fecha actual es menor a `expiraTimestamp`, retorna los datos guardados directamente avisando por consola ("Retornado desde caché").
   - Si no existe o ya caducó (Time-To-Live superado), ejecuta la petición real (`callbackPeticion`), guarda la respuesta con el vencimiento calculado e infórmala.
4. Lanza peticiones de prueba consecutivas para corroborar el desvío.

## Conceptos Clave a Practicar:
- Estrategias de caché e inyección de datos optimizada en cliente.
- Patrones de caducidad por fecha absoluta (Time-To-Live / TTL).
- Delegación asíncrona mediante callbacks pasados como parámetros.
