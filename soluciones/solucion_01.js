/**
 * Solución - Ejercicio 01: Variables y Ámbito (let, const)
 * 
 * Explicación detallada:
 * - 'const' se utiliza para declarar variables que no serán reasignadas (referencias constantes). Esto incluye el array 'ventas' y las funciones.
 * - 'let' se usa para variables acumuladoras ('totalMonto') cuyo valor cambia durante las iteraciones.
 * - Se emplea desestructuración para extraer las propiedades de cada objeto venta de manera limpia y concisa ({ cliente, monto }).
 */

// 1. Datos iniciales (constante porque la referencia del array no cambiará)
const ventas = [
  { id: 1, cliente: "Sofía", monto: 120.50 },
  { id: 2, cliente: "Mateo", monto: 450.00 },
  { id: 3, cliente: "Valeria", monto: 85.20 },
  { id: 4, cliente: "Lucas", monto: 300.00 }
];

// 2. Función flecha para procesar estadísticas
const procesarVentas = (listaVentas) => {
  // Verificación básica de seguridad
  if (!listaVentas || listaVentas.length === 0) {
    return { total: 0, promedio: 0, mejorCliente: "N/A", mejorMonto: 0 };
  }

  // Usamos 'let' para acumular el total, ya que su valor se modificará
  let totalMonto = 0;
  
  // Usamos 'let' para rastrear el cliente con la mayor venta
  let mejorCliente = "";
  let mejorMonto = -Infinity;

  // Ciclo for para recorrer e ilustrar variables de bloque
  for (let i = 0; i < listaVentas.length; i++) {
    // Desestructuración del objeto venta actual
    const { cliente, monto } = listaVentas[i];
    
    totalMonto += monto;

    // Condicional para actualizar al cliente estrella
    if (monto > mejorMonto) {
      mejorMonto = monto;
      mejorCliente = cliente;
    }
  }

  // Cálculo del promedio
  const promedio = totalMonto / listaVentas.length;

  // Devolvemos un objeto con las estadísticas calculadas
  return {
    total: totalMonto,
    promedio: promedio,
    mejorCliente: mejorCliente,
    mejorMonto: mejorMonto
  };
};

// 3. Ejecución de la lógica y obtención de resultados
const estadisticas = procesarVentas(ventas);

// 4. Salida formateada con Template Strings
console.log("========================================");
console.log("        ESTADÍSTICAS DE VENTAS          ");
console.log("========================================");
console.log(`Total de Ventas: $ ${estadisticas.total.toFixed(2)}`);
console.log(`Promedio de Venta: $ ${estadisticas.promedio.toFixed(2)}`);
console.log(`Cliente Estrella: ${estadisticas.mejorCliente} ($ ${estadisticas.mejorMonto.toFixed(2)})`);
console.log("========================================");
