/**
 * Solución - Ejercicio 40: Persistencia Avanzada con Versionamiento e Integridad
 * 
 * === EXPLICACIÓN DE LA LÓGICA Y ARQUITECTURA ===
 * En esta solución, se crea la clase 'StorageManager' que envuelve el acceso a localStorage.
 * Al instanciarse, comprueba si existe información almacenada. Si existe, valida la propiedad 'version' de los metadatos:
 * 1. Si no hay datos, guarda la estructura por defecto con la versión actual (v2).
 * 2. Si hay datos pero de una versión antigua (v1), se dispara un switch de migración que aplica cambios acumulativos:
 *    - La migración toma los strings simples ['A', 'B'] y los mapea a objetos [{ id, texto: 'A', completada: false }].
 *    - Actualiza el número de versión en el JSON al de la versión objetivo.
 *    - Escribe los datos migrados de vuelta en localStorage para evitar ejecuciones repetidas de migración.
 * Esto evita fallos críticos en producción al liberar actualizaciones del software.
 */

class StorageManager {
  constructor(clave, versionActual) {
    this.clave = clave;
    this.versionActual = versionActual;
  }

  cargar() {
    const datosRaw = localStorage.getItem(this.clave);
    
    if (!datosRaw) {
      console.log("No existen datos previos. Inicializando esquema vacío para versión:", this.versionActual);
      const esquemaVacio = { version: this.versionActual, tareas: [] };
      this.guardar(esquemaVacio);
      return esquemaVacio;
    }

    try {
      const datos = JSON.parse(datosRaw);
      const versionGuardada = datos.version || 0;

      if (versionGuardada === this.versionActual) {
        console.log("Estructura de almacenamiento validada en la última versión:", versionGuardada);
        return datos;
      }

      if (versionGuardada < this.versionActual) {
        console.warn(`⚠️ Conflicto de versión detectado. Antigua: ${versionGuardada} | Actual: ${this.versionActual}. Iniciando migración...`);
        const datosMigrados = this.migrar(datos, versionGuardada);
        this.guardar(datosMigrados);
        return datosMigrados;
      }

    } catch (e) {
      console.error("Corrupción detectada en el almacenamiento local. Reseteando al esquema por defecto...", e);
      const esquemaVacio = { version: this.versionActual, tareas: [] };
      this.guardar(esquemaVacio);
      return esquemaVacio;
    }
  }

  guardar(datos) {
    localStorage.setItem(this.clave, JSON.stringify(datos));
  }

  migrar(datosAntiguos, versionDeOrigen) {
    let datosEnProceso = { ...datosAntiguos };

    if (versionDeOrigen === 1) {
      console.log("Migrando datos de v1 (Listado de strings) a v2 (Listado de objetos con metadatos)");
      
      const tareasV2 = datosAntiguos.tareas.map((textoTarea, index) => {
        return {
          id: 'tar_' + (Date.now() + index),
          texto: textoTarea,
          completada: false
        };
      });

      datosEnProceso.tareas = tareasV2;
      datosEnProceso.version = 2;
    }

    console.log("✅ Proceso de migración finalizado exitosamente.");
    return datosEnProceso;
  }
}

const datosAntiguosUsuario = {
  version: 1,
  tareas: ["Estudiar asincronía", "Practicar Map y Set"]
};
localStorage.setItem('almacen_tareas_versionado', JSON.stringify(datosAntiguosUsuario));
console.log("Estado Inicial Simulador: El usuario tiene cargado el formato v1 antiguo.");

const manager = new StorageManager('almacen_tareas_versionado', 2);
const datosCargados = manager.cargar();

console.log("\n=== RESULTADO FINAL DE LA CARGA ===");
console.log(datosCargados);
