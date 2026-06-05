/**
 * Solución - Ejercicio 04: Clases de ES6
 * 
 * Explicación detallada:
 * - La sintaxis '#nombrePropiedad' define propiedades verdaderamente privadas a nivel de lenguaje en JS moderno.
 * - Los getters/setters interceptan el acceso directo a las propiedades privadas permitiendo añadir lógica de validación intermedia.
 * - El método estático 'compararPrecio' se ejecuta a nivel de clase (Producto.compararPrecio) y no requiere una instancia activa para ser invocado.
 */

class Producto {
  // Definición de campos privados nativos
  #id;
  #nombre;
  #precio;

  constructor(id, nombre, precio) {
    this.#id = id;
    this.#nombre = nombre;
    this.precio = precio; // Llama al setter para validar el precio inicial
  }

  // Getter y Setter para Precio
  get precio() {
    return this.#precio;
  }

  set precio(nuevoPrecio) {
    if (typeof nuevoPrecio !== 'number' || nuevoPrecio <= 0) {
      throw new Error("El precio del producto debe ser un número mayor a cero.");
    }
    this.#precio = nuevoPrecio;
  }

  // Getter para Nombre (retorna formateado)
  get nombre() {
    return this.#nombre.toUpperCase();
  }

  // Método público
  obtenerFicha() {
    return `[ID: ${this.#id}] ${this.nombre} - Precio: $${this.#precio.toFixed(2)}`;
  }

  // Método estático de utilidad
  static compararPrecio(p1, p2) {
    if (!(p1 instanceof Producto) || !(p2 instanceof Producto)) {
      return "Ambos parámetros deben ser instancias de la clase Producto.";
    }

    if (p1.precio > p2.precio) {
      return `El producto "${p1.nombre}" es más caro que "${p2.nombre}".`;
    } else if (p1.precio < p2.precio) {
      return `El producto "${p2.nombre}" es más caro que "${p1.nombre}".`;
    } else {
      return `Ambos productos cuestan lo mismo ($${p1.precio.toFixed(2)}).`;
    }
  }
}

// Demostración de uso:
try {
  const teclado = new Producto(101, "Teclado mecánico", 85.00);
  const monitor = new Producto(102, "Monitor IPS 24\"", 180.00);

  console.log("=== FICHAS DE PRODUCTO ===");
  console.log(teclado.obtenerFicha());
  console.log(monitor.obtenerFicha());

  console.log("\n=== COMPARACIÓN ESTÁTICA ===");
  console.log(Producto.compararPrecio(teclado, monitor));

  console.log("\n=== PRUEBA DE VALIDACIONES ===");
  // Intentar asignar un precio negativo
  teclado.precio = -10; // Debería disparar el error del setter
} catch (error) {
  console.error(`Captura de Validación: ${error.message}`);
}
