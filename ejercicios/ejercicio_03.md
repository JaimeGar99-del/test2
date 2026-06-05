# Ejercicio 03: Objetos y Constructores (JavaScript Clásico)

## Enunciado
Antes de las clases en ES6, JavaScript usaba funciones constructoras y prototipos para emular la programación orientada a objetos (POO).

Crea una estructura de base de datos de usuarios en memoria utilizando este enfoque clásico de JavaScript.

### Requisitos:
1. Crea una **función constructora** llamada `Usuario` que acepte los parámetros: `id`, `nombre`, `email` y `rol`.
2. Asigna las propiedades al objeto en construcción usando `this`.
3. Simula la privacidad agregando una variable local dentro del constructor (por ejemplo, `const claveSecreta = "12345";`) y proporciona un método de acceso (getter) privilegiado dentro del constructor para comprobar si una contraseña ingresada coincide.
4. Define un método llamado `obtenerDetalles` en el **prototipo** (`Usuario.prototype`) de la función constructora, para evitar duplicar código en memoria para cada instancia. Este método debe retornar un string formateado con los datos del usuario.
5. Instancia dos usuarios diferentes y demuestra el uso del método del prototipo y del método de validación de clave.

## Conceptos Clave a Practicar:
- Funciones constructoras y palabra clave `new`.
- Encapsulación y variables locales como "miembros privados" (clausuras o closures).
- El objeto `prototype` y la eficiencia en la asignación de memoria.
