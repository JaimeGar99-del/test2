# Ejercicio 06: Manipulación Dinámica del DOM con innerHTML

## Enunciado
Dada una lista de productos en formato JSON en tu script, debes crear dinámicamente un catálogo de tarjetas visuales en una página web.

Este ejercicio requiere interacción con el DOM, por lo que crearemos un archivo HTML básico e inyectaremos la estructura mediante JavaScript usando la propiedad `innerHTML`.

### Estructura HTML sugerida:
```html
<!DOCTYPE html>
<html lang="es">
<head>
  <meta charset="UTF-8">
  <title>Catálogo de Productos</title>
</head>
<body>
  <h1>Catálogo Comercial</h1>
  <div id="contenedor-productos"></div>
</body>
</html>
```

### Requisitos:
1. Crea una función `renderizarCatalogo(productos, idContenedor)`.
2. Utiliza un Template String dinámico que cree una tarjeta HTML por cada producto en el array. La tarjeta debe contener el nombre del producto, el precio y un botón de "Comprar".
3. Inyecta este string acumulado en el elemento del DOM correspondiente utilizando la propiedad `innerHTML`.
4. Añade estilos en línea o una etiqueta de estilos para dar una visualización agradable (Grid o Flexbox).

## Conceptos Clave a Practicar:
- Manipulación de elementos del DOM por su ID (`document.getElementById`).
- Creación de markup HTML dinámico usando bucles y literales de plantilla.
- La propiedad `innerHTML` y su correcto uso.
