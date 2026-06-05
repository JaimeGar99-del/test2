# Ejercicio 09: Estructuras Set para Datos Únicos e Interactividad del DOM

## Enunciado
El objeto `Set` permite crear colecciones de datos donde los valores no pueden repetirse. Esta propiedad es ideal para filtrar listas dinámicas de categorías, etiquetas o flags del sistema.

Crea un script HTML que tome una lista con categorías duplicadas, extraiga los valores únicos mediante `Set` y genere botones de filtro HTML interactivos que añadan y remuevan clases de CSS activas.

### Estructura HTML sugerida:
```html
<div id="filtros"></div>
<ul id="lista-productos">
  <li class="producto" data-categoria="electronica">Laptop</li>
  <li class="producto" data-categoria="hogar">Lámpara</li>
  <li class="producto" data-categoria="electronica">Móvil</li>
  <li class="producto" data-categoria="libros">Novela</li>
  <li class="producto" data-categoria="hogar">Sartén</li>
</ul>
```

### Requisitos:
1. Lee los atributos `data-categoria` de todos los productos en el HTML.
2. Almacénalos en un `Set` para obtener las categorías únicas presentes en la lista.
3. Genera dinámicamente un botón de filtro por cada categoría única, además de un botón de "Mostrar Todos", usando `innerHTML`.
4. Al hacer clic en un botón de filtro:
   - Añade una clase CSS activa (`.active`) al botón seleccionado y retírasela a los demás.
   - Oculta o muestra los elementos de la lista en el DOM modificando su propiedad `style.display` según coincida su categoría con la seleccionada.

## Conceptos Clave a Practicar:
- Estructura `Set` y su constructor.
- Lectura de data-attributes (`dataset`).
- Modificación dinámica de estilos y clases del DOM (`classList`, `style.display`).
