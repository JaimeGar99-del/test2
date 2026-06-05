# Ejercicio 46: FormBuilder Dinámico Orientado a Objetos (Esquemas JSON)

## Enunciado
En sistemas escalables, programar formularios HTML uno a uno es ineficiente y propenso a errores. Las arquitecturas modernas leen esquemas de configuración JSON (Schema-Driven) para autogenerar dinámicamente el markup, las clases de CSS y las reglas de validación en el DOM, abstrayendo la manipulación directa de nodos.

Diseña un generador de formularios dinámico a partir de esquemas JSON.

### Requisitos:
1. Crea una definición JSON del formulario con campos como:
   - `nombre`: tipo `text`, placeholder, requerido.
   - `email`: tipo `email`, regla de validación regex, mensaje de error.
   - `suscripcion`: tipo `select`, opciones de catálogo.
2. Implementa una clase `FormBuilder(esquemaJSON)`.
3. Método `build(idContenedor)`:
   - Limpia el contenedor.
   - Genera dinámicamente las etiquetas (`<label>`), controles (`<input>`, `<select>`) y divs de error de forma nativa (`document.createElement`).
   - Configura los event listeners para las validaciones dinámicas según las reglas del JSON.
4. Provee un método `obtenerDatos()` que lea los valores actuales y retorne un objeto limpio si todo es válido, o lance excepciones si el formulario está incompleto.

## Conceptos Clave a Practicar:
- Desarrollo guiado por esquemas de datos (Schema-Driven UI).
- Creación de markup dinámico limpio de forma programática.
- Abstracción de validaciones en objetos reutilizables.
