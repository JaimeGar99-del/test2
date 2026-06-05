# Ejercicio 08: Estructuras Map para Colecciones Eficientes

## Enunciado
El objeto de JavaScript estándar restringe las claves únicamente a strings o símbolos. Para estructurar relaciones complejas de datos, como asociar un objeto de configuración o entidad directamente con valores de control, la estructura `Map` es óptima.

Implementa un gestor de carrito de compras que asocie referencias de objetos `Producto` con su cantidad de compra en un `Map`.

### Requisitos:
1. Declara tres objetos producto simples: `p1`, `p2`, `p3`.
2. Crea un objeto de clase `CarritoCompras` que contenga internamente un `Map` privado o público.
3. El carrito debe proveer métodos para:
   - `agregarProducto(producto, cantidad)`: Si el producto ya está, suma la cantidad; si no, lo registra.
   - `eliminarProducto(producto)`: Elimina el producto del carrito.
   - `obtenerCantidad(producto)`: Retorna la cantidad guardada.
   - `calcularTotal()`: Recorre el `Map` y calcula el costo total (multiplicando cantidad por precio del producto).
4. Ejecuta pruebas añadiendo y removiendo productos e imprimiendo el costo total.

## Conceptos Clave a Practicar:
- Estructura de datos `Map`.
- Diferencia de usar objetos como llaves frente a strings en objetos normales de JS.
- Métodos clave: `set()`, `get()`, `has()`, `delete()` e iteración del Map.
