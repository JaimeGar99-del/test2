# Ejercicio 23: Filtrado y Búsqueda Multicriterio en Tiempo Real

## Enunciado
Crear filtros interactivos sobre listados del DOM requiere evaluar de forma lógica múltiples variables de entrada a la vez. Si el usuario escribe una palabra y además selecciona una categoría, la aplicación debe cruzar ambas condiciones.

Desarrolla un catálogo interactivo con búsqueda y filtro de categorías combinados.

### Requisitos:
1. Diseña un catálogo de datos en memoria (array de productos con propiedades `nombre`, `categoria` y `precio`).
2. Agrega en el HTML una barra de búsqueda (`input type="text"`) y un selector (`select`) con categorías (Electrónica, Accesorios, Libros).
3. Escribe una función `filtrarCatalogo()` que lea simultáneamente el valor del buscador y de la categoría seleccionada.
4. Evalúa las condiciones cruzadas: el producto debe incluir el texto ingresado en su nombre **Y** su categoría debe coincidir con la seleccionada (o mostrar todos si se selecciona "Todas").
5. Actualiza la vista de forma reactiva escuchando el evento `input` del buscador y el evento `change` del selector.

## Conceptos Clave a Practicar:
- Filtrado combinado de arrays con múltiples predicados lógicos.
- Eventos `input` y `change`.
- Renderizado interactivo optimizado.
