/**
 * Solución - Ejercicio 08: Estructuras Map para Colecciones Eficientes
 * 
 * Explicación de lógica:
 * - Un Map mantiene la igualdad por referencia para objetos clave (es decir, el objeto 'p1' exacto es la clave).
 * - Utilizamos 'map.has()' para comprobar existencia, 'map.get()' para leer la cantidad actual y 'map.set()' para actualizarla.
 * - Para calcular el total iteramos por las llaves y valores mediante el bucle 'for (const [producto, cantidad] of this.items)' del Map.
 */

// 1. Productos representados como objetos literales de datos
const p1 = { id: 101, nombre: "Ratón Gamer", precio: 45.00 };
const p2 = { id: 102, nombre: "Teclado Mecánico", precio: 90.00 };
const p3 = { id: 103, nombre: "Monitor 24\"", precio: 150.00 };

// 2. Clase Carrito
class CarritoCompras {
  constructor() {
    // Almacenamos el estado en un Map nativo
    this.items = new Map();
  }

  // Registra o incrementa cantidad del producto
  agregarProducto(producto, cantidad) {
    if (this.items.has(producto)) {
      const cantidadActual = this.items.get(producto);
      this.items.set(producto, cantidadActual + cantidad);
    } else {
      this.items.set(producto, cantidad);
    }
    console.log(`Agregado: ${producto.nombre} x${cantidad}`);
  }

  // Remueve por completo la llave/objeto del Map
  eliminarProducto(producto) {
    if (this.items.has(producto)) {
      this.items.delete(producto);
      console.log(`Eliminado del carrito: ${producto.nombre}`);
    } else {
      console.log(`El producto ${producto.nombre} no está en el carrito.`);
    }
  }

  // Obtiene cantidad
  obtenerCantidad(producto) {
    return this.items.get(producto) || 0;
  }

  // Calcula total iterando sobre las parejas clave-valor del Map
  calcularTotal() {
    let total = 0;
    
    // El Map se puede recorrer desestructurando la tupla [clave, valor]
    for (const [producto, cantidad] of this.items) {
      total += producto.precio * cantidad;
    }
    
    return total;
  }

  // Imprime resumen legible
  mostrarResumen() {
    console.log("\n--- Resumen del Carrito ---");
    if (this.items.size === 0) {
      console.log("El carrito está vacío.");
      return;
    }
    this.items.forEach((cantidad, producto) => {
      console.log(`- ${producto.nombre} (Precio: $${producto.precio}) x ${cantidad} = $${producto.precio * cantidad}`);
    });
    console.log(`Total a pagar: $${this.calcularTotal().toFixed(2)}`);
    console.log("---------------------------");
  }
}

// 3. Ejecución del flujo
const carrito = new CarritoCompras();

carrito.agregarProducto(p1, 2);
carrito.agregarProducto(p2, 1);
// Agregamos nuevamente el mismo producto (debe acumularse la cantidad)
carrito.agregarProducto(p1, 1); 

carrito.mostrarResumen(); // Total esperado: (3 * 45) + (1 * 90) = 135 + 90 = 225

// Eliminar el teclado mecánico
carrito.eliminarProducto(p2);
carrito.mostrarResumen(); // Total esperado: 3 * 45 = 135
