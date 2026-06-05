# Ejercicio 20: Clases y Composición de Objetos

## Enunciado
La composición es un principio de diseño en la Programación Orientada a Objetos donde clases complejas se construyen combinando instancias de otras clases más simples, en lugar de depender únicamente de la herencia.

Diseña un sistema de control de usuarios simulando cargas asíncronas utilizando composición de clases.

### Requisitos:
1. Crea una clase `Usuario` que represente un usuario individual (con propiedades `id`, `nombre` e `email`). Incluye un método público `obtenerPresentacion()` que devuelva un string descriptivo.
2. Crea una clase `GestorUsuarios` que tenga una propiedad interna `usuarios` inicializada como un array vacío.
3. Agrega a `GestorUsuarios` el método asíncrono `importarDesdeAPI()`. Este método debe consultar `https://jsonplaceholder.typicode.com/users` usando `fetch`. Por cada objeto recibido, debe instanciar un objeto de clase `Usuario` (Composición) y agregarlo a su listado.
4. Implementa en `GestorUsuarios` un método para buscar un usuario por su `id` y otro para renderizar a todos en la consola de manera legible.

## Conceptos Clave a Practicar:
- Composición de clases frente a herencia.
- Instanciación dinámica dentro de flujos de control asíncronos.
- Métodos de filtrado de colecciones de objetos (`Array.prototype.find`).
