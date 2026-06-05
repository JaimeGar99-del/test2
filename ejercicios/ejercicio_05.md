# Ejercicio 05: Herencia en Clases

## Enunciado
Implementa un sistema de gestión de dispositivos en una empresa. Para reutilizar código y establecer una arquitectura clara, utiliza herencia de clases de ES6.

### Requisitos:
1. Crea una clase base llamada `Dispositivo` con las propiedades: `marca`, `modelo` y `numeroSerie`.
2. Incluye un método público en la clase base llamado `encender()` que imprima por consola que el dispositivo está encendido.
3. Agrega un método `obtenerInfo()` que devuelva un string descriptivo básico.
4. Crea una clase derivada llamada `Telefono` que extienda (`extends`) de `Dispositivo`. Agrega una propiedad adicional: `operador`. Sobrescribe (`override`) el método `obtenerInfo()` para incluir el operador, llamando internamente al método de la clase base usando `super`.
5. Crea otra clase derivada llamada `Laptop` que extienda de `Dispositivo`. Agrega la propiedad: `memoriaRAM`. Sobrescribe `obtenerInfo()` llamando a `super.obtenerInfo()` e incluyendo la cantidad de RAM.
6. Instancia objetos de ambas subclases, ejecútales el método heredado `encender()` y muestra su información detallada.

## Conceptos Clave a Practicar:
- Extensión de clases con la palabra clave `extends`.
- Invocación de constructores y métodos padres mediante `super`.
- Sobrescritura de métodos para especializar comportamientos.
