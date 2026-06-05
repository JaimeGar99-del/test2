# Ejercicio 18: Delegación de Eventos para Rendimiento Óptimo

## Enunciado
Asociar múltiples manejadores de eventos (event listeners) a cientos de elementos individuales del DOM consume recursos y degrada el rendimiento de la aplicación. La **Delegación de Eventos** aprovecha la propagación de eventos (Event Bubbling) para escuchar todos los clics en un único ancestro común.

Crea un listado dinámico e interactivo de tareas que utilice delegación de eventos para tachar o eliminar elementos de la lista.

### Requisitos:
1. Diseña una lista HTML desordenada (`ul id="contenedor-tareas"`).
2. Agrega dinámicamente varios elementos de lista (`li`) con un checkbox y un botón "Eliminar" con la clase `.btn-eliminar`.
3. Asocia **un único** event listener de tipo `click` al contenedor padre `ul id="contenedor-tareas"`.
4. Dentro del manejador del evento:
   - Utiliza `e.target` para identificar qué elemento fue pulsado.
   - Si el elemento es un botón con la clase `.btn-eliminar`, localiza el `li` correspondiente (usando `.closest('li')`) y remuévelo del DOM.
   - Si es el checkbox, alterna una clase de estilos `.completado` en el texto del `li`.

## Conceptos Clave a Practicar:
- Propagación de eventos (Event Bubbling).
- Uso del objeto de evento y la propiedad `e.target`.
- Método `element.closest()` para navegar eficientemente hacia arriba en el árbol del DOM.
