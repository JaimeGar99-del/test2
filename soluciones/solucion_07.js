/**
 * Solución - Ejercicio 07: Métodos de Arrays (filter, map, reduce)
 * 
 * Explicación detallada:
 * - .filter() evalúa un predicado booleano y retorna un nuevo array con los elementos que den 'true'. No altera los objetos originales.
 * - .map() proyecta cada elemento a un nuevo formato o valor, retornando un array del mismo tamaño.
 * - .reduce() procesa recursivamente el array para reducirlo a un único valor (en este caso numérico, inicializado en 0).
 * - Encadenando los métodos eliminamos la necesidad de variables temporales intermedias.
 */

const transacciones = [
  { id: 1, tipo: "ingreso", descripcion: "Factura A", monto: 1500 },
  { id: 2, tipo: "egreso", descripcion: "Pago Servidor", monto: 350 },
  { id: 3, tipo: "ingreso", descripcion: "Factura B", monto: 2200 },
  { id: 4, tipo: "egreso", descripcion: "Licencia Software", monto: 120 },
  { id: 5, tipo: "ingreso", descripcion: "Servicios Consultoría", monto: 800 }
];

// Operación en una sola instrucción fluida usando encadenamiento (Chaining)
const totalIngresosNetos = transacciones
  // 1. Filtrar solo los de tipo ingreso
  .filter(t => t.tipo === "ingreso")
  // 2. Extraer y restar el 10% al monto de cada uno
  .map(t => t.monto * 0.9)
  // 3. Sumar todos los ingresos reducidos a un acumulador final (inicializado en 0)
  .reduce((acumulador, montoNeto) => acumulador + montoNeto, 0);

console.log("=== PROCESAMIENTO DECLARATIVO DE TRANSACCIONES ===");
console.log(`Transacciones totales evaluadas: ${transacciones.length}`);
console.log(`Ingresos netos acumulados (después de 10% impuesto): $${totalIngresosNetos.toFixed(2)}`);
