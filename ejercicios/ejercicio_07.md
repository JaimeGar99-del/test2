# Ejercicio 07: Métodos de Arrays (filter, map, reduce)

## Enunciado
El procesamiento funcional de datos es clave para la optimización en JavaScript. Dado un listado mixto de transacciones monetarias en una cuenta empresarial, realiza las siguientes tareas de cálculo usando únicamente métodos declarativos de arrays.

```javascript
const transacciones = [
  { id: 1, tipo: "ingreso", descripcion: "Factura A", monto: 1500 },
  { id: 2, tipo: "egreso", descripcion: "Pago Servidor", monto: 350 },
  { id: 3, tipo: "ingreso", descripcion: "Factura B", monto: 2200 },
  { id: 4, tipo: "egreso", descripcion: "Licencia Software", monto: 120 },
  { id: 5, tipo: "ingreso", descripcion: "Servicios Consultoría", monto: 800 }
];
```

### Requisitos:
1. Filtra las transacciones para obtener solo los "ingresos" usando `.filter()`.
2. Aplica un impuesto de retención del 10% a todos los ingresos (es decir, multiplica cada monto de ingreso por 0.90) y devuelve un nuevo listado con los montos transformados utilizando `.map()`.
3. Calcula el total neto final de ingresos después de impuestos utilizando `.reduce()`.
4. Todo el proceso debe realizarse mediante **encadenamiento de métodos** (`method chaining`) en una única instrucción fluida.
5. Imprime el resultado total acumulado por consola.

## Conceptos Clave a Practicar:
- Programación declarativa frente a la imperativa.
- Comportamientos y retornos de `.filter()`, `.map()` y `.reduce()`.
- Patrón de encadenamiento de funciones en JavaScript.
