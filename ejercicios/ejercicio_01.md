# Ejercicio 01: Variables y Ámbito (let, const)

## Enunciado
Crea un script en JavaScript que procese un listado de transacciones de ventas diarias y genere estadísticas descriptivas básicas.

El listado viene representado por un array de objetos con el siguiente formato:
```javascript
const ventas = [
  { id: 1, cliente: "Sofía", monto: 120.50 },
  { id: 2, cliente: "Mateo", monto: 450.00 },
  { id: 3, cliente: "Valeria", monto: 85.20 },
  { id: 4, cliente: "Lucas", monto: 300.00 }
];
```

### Requisitos:
1. Utiliza `const` para declarar constantes (como las funciones auxiliares y el array de origen) y `let` para variables cuyo valor deba cambiar (como contadores o acumuladores).
2. Crea una función flecha (`arrow function`) que calcule:
   - El monto total de las ventas.
   - El promedio de venta por cliente.
   - El cliente con la mayor venta (usando desestructuración).
3. Devuelve los resultados dentro de un objeto.
4. Genera una salida formateada por consola utilizando **Template Strings** que imprima estos tres resultados de forma legible.

## Conceptos Clave a Practicar:
- Diferencia de ámbito (scope) y reasignación entre `let` y `const`.
- Sintaxis de funciones flecha y desestructuración.
- Concatenación limpia con Template Strings.
