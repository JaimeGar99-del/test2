# Ejercicio 35: Gestor de Estado Global (Patrón Store en Vanilla JS)

## Enunciado
En aplicaciones SPA complejas, compartir información entre componentes distantes se vuelve insostenible si pasamos parámetros de forma manual hacia abajo y eventos hacia arriba. El patrón **Store** centraliza el estado en un único objeto reactivo, permitiendo a cualquier componente suscribirse para actualizar su vista automáticamente cuando cambian los datos.

Implementa un gestor de estado basado en el patrón PubSub (Publicar-Suscribirse) nativo.

### Requisitos:
1. Crea una clase `Store` que contenga:
   - Un objeto `estado` inicializable.
   - Un array de callbacks llamado `suscriptores` para almacenar listeners.
   - Un método `suscribir(callback)` para registrar nuevos observadores.
   - Un método `actualizarEstado(nuevoEstado)` que fusione el estado anterior con el nuevo y llame a todos los suscriptores.
2. Crea dos componentes visuales en una misma interfaz web:
   - **Componente A (Formulario de Agregación)**: Añade productos al estado global.
   - **Componente B (Contador de Productos y Listado)**: Escucha la Store y actualiza el contador de stock y la lista en el DOM de forma independiente.
3. Ambos componentes deben operar de forma desacoplada, interactuando únicamente con el objeto global de la Store.

## Conceptos Clave a Practicar:
- Patrón de diseño Observador (Observer Pattern / PubSub).
- Estado global reactivo en Vanilla JS.
- Desacoplamiento arquitectónico de componentes.
