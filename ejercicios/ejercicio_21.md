# Ejercicio 21: Validación de Formularios Avanzada con Expresiones Regulares

## Enunciado
La validación del lado del cliente previene errores de formato antes de transmitir datos. Implementa un sistema de control que valide inputs en tiempo real (eventos `input`) utilizando Expresiones Regulares (Regex) e inyecte estilos visuales interactivos.

### Requisitos:
1. Crea un formulario HTML con tres campos y sus respectivos contenedores de error:
   - **Email**: Debe coincidir con un formato estándar de correo electrónico.
   - **Contraseña**: Debe poseer mínimo 8 caracteres, incluir al menos una mayúscula y un número.
   - **Edad**: Debe ser obligatoriamente un número entero mayor o igual a 18.
2. Escucha el evento `input` en cada campo para dar retroalimentación visual al instante.
3. Si el campo es inválido:
   - Añade la clase CSS `.invalido` al input (ej. borde rojo).
   - Muestra el texto explicativo de error bajo el campo.
4. Si el campo es válido:
   - Remueve `.invalido` y añade `.valido` (ej. borde verde).
   - Oculta el mensaje de error.
5. Controla el submit de forma que si algún campo no cumple las reglas, bloquee el envío y muestre una alerta global.

## Conceptos Clave a Practicar:
- Expresiones Regulares en JavaScript (`RegExp.prototype.test()`).
- Eventos de teclado y tiempo real (`input`).
- Modificación dinámica de clases CSS según estados de validación.
