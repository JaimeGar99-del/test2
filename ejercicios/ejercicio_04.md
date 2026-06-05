# Ejercicio 04: Clases de ES6 (Programación Orientada a Objetos Moderna)

## Enunciado
Refactoriza la lógica de gestión de productos utilizando la sintaxis de clases de ES6, implementando encapsulamiento estricto a través de propiedades privadas nativas y métodos estáticos de utilidad.

### Requisitos:
1. Crea una clase `Producto` que tenga los siguientes campos privados: `#id`, `#nombre` y `#precio`.
2. Define un `constructor` para inicializar estos atributos.
3. Implementa getters y setters para la propiedad privada `#precio`. El setter debe impedir valores negativos o nulos (mostrando un mensaje de error o lanzando un error).
4. Implementa un getter para `#nombre` que retorne el nombre en mayúsculas.
5. Agrega un método público `obtenerFicha()` que retorne los datos formateados del producto.
6. Agrega un **método estático** llamado `compararPrecio(p1, p2)` que reciba dos instancias de `Producto` e indique cuál es más costoso.

## Conceptos Clave a Practicar:
- Declaración de clases y propiedades privadas con el prefijo `#`.
- Control de lectura/escritura mediante `get` y `set`.
- Métodos estáticos de clase (`static`) para utilidades globales.
