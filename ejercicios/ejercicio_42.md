# Ejercicio 42: Patrón de Diseño Singleton para Configuración Global

## Enunciado
En el desarrollo de una SPA, requerimos acceder a servicios de configuración, temas visuales o gestores de endpoints desde múltiples módulos independientes de código. Si cada módulo crea una nueva instancia de la clase de configuración, duplicamos memoria y perdemos consistencia de datos. El patrón **Singleton** garantiza que una clase tenga únicamente una instancia en toda la aplicación y proporciona un punto de acceso global a ella.

Crea un servicio de configuración global persistente usando el patrón Singleton.

### Requisitos:
1. Implementa una clase llamada `AppConfig`.
2. Utiliza una variable estática privada dentro de la clase para almacenar la instancia única: `static #instancia = null;`.
3. Modifica el constructor de la clase para validar si `#instancia` ya existe.
   - Si existe, retorna esa misma instancia guardada.
   - Si no existe, inicializa las propiedades (tema, versión de API, idioma) y asigna `this` a `#instancia`.
4. Añade métodos para actualizar variables específicas (ej. `cambiarIdioma(nuevoIdioma)`).
5. Instancia la clase dos veces y demuestra que ambas constantes referencian exactamente al mismo objeto en memoria utilizando el comparador de igualdad estricta (`===`).

## Conceptos Clave a Practicar:
- Patrones Creacionales de Diseño (Singleton Pattern).
- Control de instanciación con el método constructor.
- Referenciación única de objetos en memoria.
