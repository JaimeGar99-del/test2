# Ejercicio 19: Persistencia de Listas Complejas en localStorage

## Enunciado
Integrar el almacenamiento local (`localStorage`) con colecciones lógicas avanzadas tipo `Map` requiere un proceso de serialización personalizado, dado que los Maps no pueden ser serializados directamente a JSON de forma nativa (`JSON.stringify(map)` retorna un objeto vacío).

Desarrolla un sistema CRUD de tareas con persistencia persistente.

### Requisitos:
1. Crea un `Map` en tu lógica JS.
2. Crea funciones auxiliares:
   - `guardarEnLocalStorage(mapa)`: Convierte el mapa a un array de tuplas (`[...mapa.entries()]`), conviértelo a string JSON y guárdalo.
   - `cargarDesdeLocalStorage()`: Lee el string JSON, reconviértelo a array y pásalo al constructor de `new Map(array)`.
3. Implementa una pequeña lista visual que permita añadir tareas y guardarlas automáticamente.
4. Cada vez que se cargue la página, lee del localStorage y dibuja los elementos.

## Conceptos Clave a Practicar:
- Conversión de estructuras `Map` a `Array` de parejas clave-valor.
- Serialización y deserialización segura con `JSON.stringify()` y `JSON.parse()`.
- Métodos de persistencia automática tras actualización de estado.
