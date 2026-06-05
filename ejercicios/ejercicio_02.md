# Ejercicio 02: Operadores y Estructuras de Control

## Enunciado
Tienes un inventario de una tienda de tecnología representado por un array de productos. Necesitas clasificarlos en base a sus precios y stock actual para automatizar alertas de reabastecimiento y categorías comerciales.

```javascript
const inventario = [
  { nombre: "Teclado Mecánico", precio: 85.00, stock: 12 },
  { nombre: "Mouse Inalámbrico", precio: 45.00, stock: 3 },
  { nombre: "Monitor 4K", precio: 350.00, stock: 0 },
  { nombre: "Audífonos Bluetooth", precio: 120.00, stock: 15 },
  { nombre: "Cable HDMI 2.1", precio: 15.00, stock: 50 }
];
```

### Requisitos:
1. Recorre el inventario usando un bucle `for...of`.
2. Dentro del bucle, usa estructuras de control condicionales (`if`, `else if`, `else`) y operadores lógicos (`&&`, `||`, `!`) para determinar lo siguiente de cada producto:
   - **Categoría comercial**:
     - "Económico" si el precio es menor a $50.
     - "Estándar" si el precio está entre $50 y $150 (inclusive).
     - "Premium" si el precio es mayor a $150.
   - **Estado de Stock**:
     - "Agotado" si stock es igual a 0.
     - "Crítico" si stock es mayor a 0 y menor o igual a 5 (necesita reabastecimiento inmediato).
     - "Suficiente" en cualquier otro caso.
3. Imprime por consola una ficha técnica de cada producto que muestre su clasificación.

## Conceptos Clave a Practicar:
- Estructuras condicionales ramificadas.
- Operadores de comparación y lógicos para evaluar rangos.
- Recorrido eficiente de arrays con `for...of`.
