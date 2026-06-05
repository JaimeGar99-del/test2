/**
 * Solución - Ejercicio 20: Clases y Composición de Objetos
 * 
 * Explicación detallada:
 * - 'Usuario' encapsula el comportamiento individual de la entidad.
 * - 'GestorUsuarios' actúa como agregador/contenedor (relación de composición: el gestor "tiene" usuarios).
 * - La asincronía en el método del gestor parsea los datos externos y los convierte en objetos lógicos tipados (instancias de Usuario).
 */

// 1. Clase Componente
class Usuario {
  constructor(id, nombre, email) {
    this.id = id;
    this.nombre = nombre;
    this.email = email;
  }

  obtenerPresentacion() {
    return `[ID: ${this.id}] ${this.nombre} - Contacto: ${this.email}`;
  }
}

// 2. Clase Compuesta (Gestor)
class GestorUsuarios {
  constructor() {
    // Composición: Array que contendrá instancias de la clase Usuario
    this.usuarios = [];
  }

  // Método asíncrono para poblar la lista
  async importarDesdeAPI() {
    console.log("Iniciando importación asíncrona de usuarios...");
    try {
      const respuesta = await fetch("https://jsonplaceholder.typicode.com/users");
      if (!respuesta.ok) throw new Error("Error en la conexión con la API");
      
      const datosUsuarios = await respuesta.json();

      // Mapeamos e instanciamos la clase Usuario por cada objeto de datos
      this.usuarios = datosUsuarios.map(u => new Usuario(u.id, u.name, u.email));
      
      console.log(`✅ Importación finalizada. ${this.usuarios.length} usuarios instanciados.`);
    } catch (error) {
      console.error("Fallo al importar usuarios:", error.message);
    }
  }

  // Buscar un usuario individual
  buscarPorId(id) {
    return this.usuarios.find(u => u.id === id);
  }

  // Imprimir resumen
  imprimirListado() {
    console.log("\n=== LISTADO COMPUESTO DE USUARIOS ===");
    this.usuarios.forEach(u => {
      // Invocación del método de la clase compuesta
      console.log(u.obtenerPresentacion());
    });
    console.log("======================================\n");
  }
}

// 3. Demostración del ciclo
async function ejecutarDemostracion() {
  const gestor = new GestorUsuarios();
  
  // Realizar importación
  await gestor.importarDesdeAPI();
  
  // Mostrar listado instanciado
  gestor.imprimirListado();

  // Buscar un elemento específico
  const idBuscado = 3;
  const usuarioEncontrado = gestor.buscarPorId(idBuscado);
  
  if (usuarioEncontrado) {
    console.log(`Búsqueda Exitosa (ID: ${idBuscado}):`, usuarioEncontrado.obtenerPresentacion());
  } else {
    console.log(`No se encontró usuario con ID: ${idBuscado}`);
  }
}

ejecutarDemostracion();
