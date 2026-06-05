# Ejercicio 28: Operaciones Avanzadas con Set (Filtrado de Tags)

## Enunciado
El objeto `Set` cuenta con múltiples utilidades que facilitan operaciones de álgebra de conjuntos (Intersección, Unión, Diferencia). Estas son sumamente útiles para sistemas de búsqueda donde deseamos buscar productos que tengan **todas** las etiquetas elegidas (intersección) o **al menos una** (unión).

Implementa un buscador que use métodos de `Set` para filtrar productos por etiquetas múltiples.

### Requisitos:
1. Crea un array de productos. Cada producto es un objeto con un `nombre` y un `Set` de etiquetas (ej: `tags: new Set(["electro", "premium", "oferta"])`).
2. El usuario selecciona un conjunto de etiquetas de búsqueda: `const busquedaTags = new Set(["electro", "oferta"]);`.
3. Implementa dos funciones de filtrado:
   - `filtrarPorInterseccion(productos, tagsBuscados)`: Retorna productos que contengan **todos** los tags buscados.
   - `filtrarPorUnion(productos, tagsBuscados)`: Retorna productos que contengan **al menos uno** de los tags buscados.
4. Muestra por consola las clasificaciones obtenidas al aplicar las búsquedas.

## Conceptos Clave a Practicar:
- Operaciones lógicas de conjuntos usando JavaScript.
- Combinación de métodos como `Set.prototype.has()` y `Array.prototype.every()` o `some()`.
