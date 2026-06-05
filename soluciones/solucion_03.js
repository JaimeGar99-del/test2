/**
 * Solución - Ejercicio 03: Objetos y Constructores (JavaScript Clásico)
 * 
 * Explicación detallada:
 * - La función constructora inicializa el estado del objeto usando 'this'.
 * - 'claveSecreta' se declara como una constante local. Al no ser asignada a 'this', no está disponible directamente desde fuera del objeto.
 * - El método 'validarClave' es una función privilegiada porque está definida dentro del constructor y tiene acceso (vía closure) a 'claveSecreta'.
 * - El método 'obtenerDetalles' se adjunta a 'Usuario.prototype'. Así, todas las instancias de Usuario apuntan al mismo método en memoria, optimizando recursos.
 */

// 1. Función constructora
function Usuario(id, nombre, email, rol) {
  // Propiedades públicas
  this.id = id;
  this.nombre = nombre;
  this.email = email;
  this.rol = rol;

  // Propiedad privada (solo accesible dentro de esta función por closure)
  const claveInterna = `usr_${id}_secret`;

  // Método privilegiado (accede a la variable privada)
  this.comprobarClave = function(intentoClave) {
    return intentoClave === claveInterna;
  };
}

// 2. Método en el prototipo
Usuario.prototype.obtenerDetalles = function() {
  return `[ID: ${this.id}] ${this.nombre} | Email: ${this.email} | Rol: ${this.rol}`;
};

// 3. Creación de instancias (objetos)
const usuario1 = new Usuario(1, "Ana Gómez", "ana@example.com", "Admin");
const usuario2 = new Usuario(2, "Carlos Ruiz", "carlos@example.com", "Editor");

// 4. Verificación de comportamiento
console.log("=== DETALLES DE USUARIOS ===");
console.log(usuario1.obtenerDetalles());
console.log(usuario2.obtenerDetalles());

console.log("\n=== COMPROBACIÓN DE ENCAPSULAMIENTO Y ACCESOS ===");
// Comprobación de seguridad
console.log(`Clave directa en usuario1: ${usuario1.claveInterna}`); // Debería salir undefined

// Comprobación mediante el método privilegiado
const claveCorrecta = "usr_1_secret";
const claveIncorrecta = "clave_invalida";

console.log(`Validando clave correcta en Usuario 1: ${usuario1.comprobarClave(claveCorrecta) ? "Acceso Concedido ✅" : "Acceso Denegado ❌"}`);
console.log(`Validando clave incorrecta en Usuario 1: ${usuario1.comprobarClave(claveIncorrecta) ? "Acceso Concedido ✅" : "Acceso Denegado ❌"}`);
