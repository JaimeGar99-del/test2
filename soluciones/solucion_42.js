/**
 * Solución - Ejercicio 42: Patrón de Diseño Singleton
 * 
 * === EXPLICACIÓN DE LA LÓGICA Y ARQUITECTURA ===
 * El patrón Singleton restringe la creación de instancias de una clase.
 * 1. En JS, se implementa aprovechando que el constructor puede retornar un valor personalizado.
 * 2. Si un constructor no tiene un 'return', por defecto retorna el nuevo objeto 'this'.
 * 3. En nuestro 'AppConfig', interceptamos el constructor: si la propiedad estática privada 'AppConfig.#instancia' ya posee un objeto, ignoramos el 'this' recién creado y retornamos la instancia guardada.
 * 4. De este modo, no importa cuántas veces se invoque 'new AppConfig()', todas las variables en la SPA apuntarán a la misma referencia en la pila de memoria del navegador.
 * 5. Cualquier cambio hecho a través de un objeto instanciado afectará inmediatamente a todos los demás puntos de uso de la app de forma sincronizada.
 */

class AppConfig {
  static #instancia = null;

  constructor(configuracionesIniciales = {}) {
    if (AppConfig.#instancia) {
      console.log("[SINGLETON] Retornando instancia existente de Configuración.");
      return AppConfig.#instancia;
    }

    console.log("[SINGLETON] Instanciando por primera y única vez el Core de Configuración. 🚀");
    
    this.tema = configuracionesIniciales.tema || "claro";
    this.idioma = configuracionesIniciales.idioma || "es";
    this.apiUrl = configuracionesIniciales.apiUrl || "https://api.empresa.com/v1";
    this.fechaArranque = new Date();

    AppConfig.#instancia = this;
  }

  setTema(nuevoTema) {
    this.tema = nuevoTema;
  }

  setIdioma(nuevoIdioma) {
    this.idioma = nuevoIdioma;
  }

  obtenerResumen() {
    return `[Config] Idioma: ${this.idioma} | Tema: ${this.tema} | API: ${this.apiUrl}`;
  }
}

const configModuloA = new AppConfig({ tema: "oscuro", idioma: "es" });
console.log("Módulo A configurado:", configModuloA.obtenerResumen());

const configModuloB = new AppConfig({ tema: "claro", idioma: "en" });
console.log("Módulo B configurado:", configModuloB.obtenerResumen());

console.log("\n=== COMPROBACIÓN DE IGUALDAD REFERENCIAL ===");
const sonIdenticos = (configModuloA === configModuloB);
console.log(`¿Ambas variables apuntan al mismo objeto en memoria?: ${sonIdenticos ? "SÍ (Singleton funcionando) ✅" : "NO (Fallo de patrón) ❌"}`);

configModuloB.setIdioma("fr");

console.log("\n=== VALIDACIÓN DE MUTACIÓN DE DATOS SINCRO ===");
console.log("Idioma leído desde Módulo A:", configModuloA.idioma);
console.log("Resumen Módulo A:", configModuloA.obtenerResumen());
