/**
 * Solución - Ejercicio 02: Operadores y Estructuras de Control
 * 
 * Explicación detallada:
 * - Usamos 'for...of' para recorrer de manera directa el array de inventario sin necesidad de índices numéricos.
 * - Los operadores relacionales (precio < 50) y lógicos (precio >= 50 && precio <= 150) permiten establecer rangos precisos.
 * - El uso de condicionales anidados o paralelos ayuda a separar la lógica comercial (precio) de la de almacenamiento (stock).
 */

const inventario = [
  { nombre: "Teclado Mecánico", precio: 85.00, stock: 12 },
  { nombre: "Mouse Inalámbrico", precio: 45.00, stock: 3 },
  { nombre: "Monitor 4K", precio: 350.00, stock: 0 },
  { nombre: "Audífonos Bluetooth", precio: 120.00, stock: 15 },
  { nombre: "Cable HDMI 2.1", precio: 15.00, stock: 50 }
];

console.log("=== INFORME DE INVENTARIO Y CLASIFICACIÓN ===\n");

// Recorremos cada producto del inventario de forma declarativa
for (const producto of inventario) {
  const { nombre, precio, stock } = producto;
  
  // 1. Clasificación por precio (Categoría Comercial)
  let categoria = "";
  if (precio < 50) {
    categoria = "Económico";
  } else if (precio >= 50 && precio <= 150) {
    categoria = "Estándar";
  } else {
    categoria = "Premium";
  }

  // 2. Clasificación por stock (Estado de Reabastecimiento)
  let estadoStock = "";
  let requiereAlerta = false;

  if (stock === 0) {
    estadoStock = "Agotado 🚨";
    requiereAlerta = true;
  } else if (stock > 0 && stock <= 5) {
    estadoStock = "Crítico ⚠️";
    requiereAlerta = true;
  } else {
    estadoStock = "Suficiente ✅";
  }

  // 3. Imprimir ficha de control
  console.log(`Producto: ${nombre}`);
  console.log(`- Precio: $${precio.toFixed(2)} (Gama: ${categoria})`);
  console.log(`- Unidades: ${stock} (${estadoStock})`);
  
  if (requiereAlerta) {
    console.log(`  >>> ALERTA: Programar pedido de reabastecimiento para ${nombre}.`);
  }
  console.log("----------------------------------------");
}
