/**
 * Solución - Ejercicio 48: Sistema de Cacheo Asíncrono con TTL
 * 
 * === EXPLICACIÓN DE LA LÓGICA Y ARQUITECTURA ===
 * El almacenamiento en caché a nivel de cliente disminuye la latencia de la aplicación.
 * 1. 'CacheService' utiliza un Map interno para guardar las respuestas.
 * 2. Cuando se solicita un recurso mediante 'obtener(url, callback, ttl)', se comprueba la marca de tiempo de expiración.
 * 3. Si la marca de tiempo actual es menor al límite absoluto registrado en la entrada de la caché, la promesa se resuelve de inmediato con los datos locales de memoria, omitiendo por completo realizar la solicitud HTTP.
 * 4. Si el tiempo expiró o no existe, ejecuta el callback asíncrono pasado como parámetro, guarda los datos en caché estableciendo un nuevo 'expiraTimestamp' (ahora + TTL en ms) y retorna los datos limpios.
 * Esto reduce la sobrecarga de consultas y agiliza las transiciones de la SPA.
 */

class CacheService {
  constructor() {
    this.cacheStore = new Map();
  }

  // Obtener recurso con caché controlada
  async obtener(url, peticionOriginalCallback, ttlMs = 5000) {
    const ahora = Date.now();

    // 1. Validar si existe en la caché
    if (this.cacheStore.has(url)) {
      const entrada = this.cacheStore.get(url);
      
      // Comprobar si el Time-To-Live (TTL) sigue siendo válido
      if (ahora < entrada.expiraTimestamp) {
        console.log(`⚡ [CACHE HIT] Datos cargados de memoria local para: ${url}`);
        return entrada.datos;
      }
      
      console.warn(`⏳ [CACHE EXPIRED] Datos obsoletos para: ${url}. Solicitando nueva descarga...`);
      this.cacheStore.delete(url); // Removemos la entrada vencida
    }

    // 2. Si no está en caché o expiró, ejecutar consulta real (petición de red)
    console.log(`🌐 [CACHE MISS] Consultando red para: ${url}`);
    const resultado = await peticionOriginalCallback();

    // 3. Almacenar el resultado en el Map con el timestamp de vencimiento
    this.cacheStore.set(url, {
      datos: resultado,
      expiraTimestamp: ahora + ttlMs // Fecha absoluta de caducidad
    });

    return resultado;
  }

  limpiarCache() {
    this.cacheStore.clear();
    console.log("[CACHE] Almacén de caché limpiado manualmente.");
  }
}

// === DEMOSTRACIÓN DE PRUEBAS ASÍNCRONAS ===

// Simulación de función fetch de red
const fetchPostSimulado = async () => {
  return new Promise(resolve => {
    setTimeout(() => {
      resolve({ id: 1, titulo: "Post sobre Optimización Web", visitas: Math.floor(Math.random() * 100) });
    }, 400); // 400ms latencia de red
  });
};

async function ejecutarDemoCache() {
  const cache = new CacheService();
  const urlEndpoint = "/posts/optimizacion";
  
  // Especificamos un TTL corto de 3 segundos (3000ms) para pruebas
  const TTL = 3000;

  // LECTURA 1: Carga desde red (Caché vacía - MISS)
  const datos1 = await cache.obtener(urlEndpoint, fetchPostSimulado, TTL);
  console.log("Datos 1:", datos1);

  // LECTURA 2: Inmediatamente después (Caché activa - HIT)
  console.log("\n--- Consultando de nuevo inmediatamente ---");
  const datos2 = await cache.obtener(urlEndpoint, fetchPostSimulado, TTL);
  console.log("Datos 2 (Cachados):", datos2); // El número de visitas debe coincidir exactamente (no cambió)

  // Esperamos 4 segundos (vencerá la caché)
  console.log("\n--- Esperando 4 segundos a que venza el TTL ---");
  setTimeout(async () => {
    // LECTURA 3: La caché expiró. Consultará red de nuevo (MISS)
    const datos3 = await cache.obtener(urlEndpoint, fetchPostSimulado, TTL);
    console.log("Datos 3 (Nuevos de red):", datos3); // El número de visitas debe haber cambiado
  }, 4000);
}

ejecutarDemoCache();
