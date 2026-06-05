/**
 * Solución - Ejercicio 05: Herencia en Clases
 * 
 * Explicación detallada:
 * - 'extends' le dice a JS que la clase hija hereda las propiedades y métodos de la clase base.
 * - 'super()' llama al constructor padre y debe invocarse obligatoriamente antes de usar 'this' en el constructor de la clase hija.
 * - 'super.obtenerInfo()' nos permite reutilizar el código del método padre dentro del método sobrescrito de la clase hija.
 */

// 1. Clase Base
class Dispositivo {
  constructor(marca, modelo, numeroSerie) {
    this.marca = marca;
    this.modelo = modelo;
    this.numeroSerie = numeroSerie;
  }

  encender() {
    console.log(`El dispositivo ${this.marca} ${this.modelo} se ha ENCENDIDO. 🟢`);
  }

  obtenerInfo() {
    return `Marca: ${this.marca} | Modelo: ${this.modelo} | S/N: ${this.numeroSerie}`;
  }
}

// 2. Clase Hija - Telefono
class Telefono extends Dispositivo {
  constructor(marca, modelo, numeroSerie, operador) {
    // Llama al constructor de Dispositivo
    super(marca, modelo, numeroSerie);
    this.operador = operador;
  }

  // Sobrescribe el método obtenerInfo
  obtenerInfo() {
    return `${super.obtenerInfo()} | Operador: ${this.operador} (Tipo: Móvil)`;
  }
}

// 3. Clase Hija - Laptop
class Laptop extends Dispositivo {
  constructor(marca, modelo, numeroSerie, memoriaRAM) {
    // Llama al constructor de Dispositivo
    super(marca, modelo, numeroSerie);
    this.memoriaRAM = memoriaRAM;
  }

  // Sobrescribe el método obtenerInfo
  obtenerInfo() {
    return `${super.obtenerInfo()} | Memoria RAM: ${this.memoriaRAM}GB (Tipo: Computadora)`;
  }
}

// 4. Demostración y pruebas
console.log("=== INSTANCIACIÓN DE CLASES HEREDADAS ===");
const miTelefono = new Telefono("Apple", "iPhone 15", "IPH15-9988", "Movistar");
const miLaptop = new Laptop("Lenovo", "ThinkPad T14", "TPAD-1122", 16);

// Ejecución de método heredado puro
miTelefono.encender();
miLaptop.encender();

console.log("\n=== IMPRESIÓN DE DETALLES ESPECIALIZADOS ===");
// Llamada a métodos sobrescritos
console.log(miTelefono.obtenerInfo());
console.log(miLaptop.obtenerInfo());
