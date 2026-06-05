# Ejercicio 13: Eventos del DOM y Formularios

## Enunciado
El control de la entrada del usuario en formularios evita el envío de datos corruptos al servidor. Crea una pequeña interfaz para agregar elementos a una agenda de contactos, manipulando eventos de forma segura.

### Requisitos:
1. Crea un formulario HTML con campos de texto para: `Nombre`, `Email` y `Teléfono`.
2. Escucha el evento `submit` del formulario.
3. Previene la acción por defecto (recargar la página) mediante `event.preventDefault()`.
4. Valida en JavaScript que ninguno de los campos esté vacío. Si hay alguno vacío, muestra un mensaje de advertencia flotante o inline y aborta la inserción.
5. Si los datos son válidos, crea una nueva fila (`tr`) dentro de una tabla HTML con columnas para cada dato, añade un botón "Eliminar" en la fila, limpia los campos del formulario y reenfoca el primer campo.
6. Asigna un evento al botón "Eliminar" para que remueva su fila (`tr`) correspondiente del DOM cuando sea pulsado.

## Conceptos Clave a Practicar:
- Interceptación y prevención de eventos por defecto (`preventDefault`).
- Validación básica de valores de entrada en JavaScript.
- Creación de elementos del DOM (`document.createElement`) y asignación de hijos (`appendChild`).
- Eliminación de nodos del DOM (`element.remove()` o `parentElement.removeChild()`).
