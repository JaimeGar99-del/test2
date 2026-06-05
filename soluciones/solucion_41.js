/**
 * Solución - Ejercicio 41: Simulador de Autenticación con Token Expirable
 * 
 * === EXPLICACIÓN DE LA LÓGICA Y ARQUITECTURA ===
 * La clase 'AuthManager' automatiza la renovación de las credenciales del usuario.
 * 1. Al iniciar sesión con 'login', el servidor simulado retorna un token con expiración de 10 segundos.
 * 2. Inmediatamente se calcula el momento de expiración absoluto en milisegundos y se llama a 'iniciarAutoRefresco'.
 * 3. 'iniciarAutoRefresco' calcula el tiempo de espera relativo (diferencia entre el momento actual y el vencimiento, menos un margen de seguridad de 3 segundos).
 * 4. Al vencer este plazo intermedio (a los 7 segundos de vida del token), el temporizador ejecuta 'refrescarToken()'.
 * 5. 'refrescarToken' hace un fetch ficticio para extender el token por otros 10 segundos, cancela el timer anterior y reestablece el ciclo.
 * 6. Si se intenta realizar una petición al servidor con un token cuya marca de tiempo ya pasó, 'validarSesion()' retornará false e invocará la desconexión del usuario.
 */

class AuthManager {
  constructor() {
    this.token = null;
    this.expiraEnTimestamp = null;
    this.timerRefrescoId = null;
  }

  async login(username) {
    console.log(`[AUTH] Autenticando al usuario "${username}" en el servidor...`);
    
    return new Promise((resolve) => {
      setTimeout(() => {
        this.token = "jwt_token_ficticio_" + Math.random().toString(36).substring(2);
        const segundosVida = 10;
        this.expiraEnTimestamp = Date.now() + (segundosVida * 1000);

        console.log(`[AUTH] Acceso Concedido. Token: ${this.token}`);
        console.log(`[AUTH] Vencimiento en: ${segundosVida} segundos.`);

        this.iniciarAutoRefresco();
        resolve({ exito: true, token: this.token });
      }, 500);
    });
  }

  iniciarAutoRefresco() {
    if (this.timerRefrescoId) {
      clearTimeout(this.timerRefrescoId);
    }

    const margenSeguridadMs = 3000;
    const tiempoHastaExpirar = this.expiraEnTimestamp - Date.now();
    const tiempoEsperaParaRefrescar = tiempoHastaExpirar - margenSeguridadMs;

    console.log(`[REFRESCO] Programado refresco automático dentro de: ${(tiempoEsperaParaRefrescar / 1000).toFixed(2)} segundos.`);

    this.timerRefrescoId = setTimeout(async () => {
      await this.refrescarToken();
    }, tiempoEsperaParaRefrescar);
  }

  async refrescarToken() {
    console.log("[REFRESCO] 🔄 Solicitando renovación del token expirante al servidor...");
    
    return new Promise((resolve, reject) => {
      setTimeout(() => {
        if (!this.token) {
          reject("No existe sesión activa.");
          return;
        }

        this.token = "jwt_token_refrescado_" + Math.random().toString(36).substring(2);
        this.expiraEnTimestamp = Date.now() + (10 * 1000);

        console.log(`[REFRESCO] ✅ Token renovado exitosamente. Nuevo Token: ${this.token}`);
        this.iniciarAutoRefresco();
        resolve(this.token);
      }, 800);
    });
  }

  validarSesion() {
    if (!this.token) return false;
    
    const tokenExpirado = Date.now() >= this.expiraEnTimestamp;
    if (tokenExpirado) {
      console.warn("🚨 [AUTH] Sesión expirada físicamente. El token ha caducado.");
      this.logout();
      return false;
    }
    return true;
  }

  logout() {
    console.log("[AUTH] Cerrando sesión y liberando variables de memoria...");
    this.token = null;
    this.expiraEnTimestamp = null;
    if (this.timerRefrescoId) {
      clearTimeout(this.timerRefrescoId);
      this.timerRefrescoId = null;
    }
    console.log("[AUTH] Sesión inactiva. Redirigiendo a pantalla de Login.");
  }
}

async function demoAutenticacion() {
  const auth = new AuthManager();
  await auth.login("juan_desarrollador");

  setTimeout(() => {
    console.log(`\n[TEST - 5s] ¿Sesión activa?: ${auth.validarSesion() ? "SÍ ✅" : "NO ❌"}`);
  }, 5000);

  setTimeout(() => {
    console.log(`\n[TEST - 9s] ¿Sesión activa?: ${auth.validarSesion() ? "SÍ ✅" : "NO ❌"}`);
    console.log(`[TEST - 9s] Token en uso: ${auth.token}`);
  }, 9000);

  setTimeout(() => {
    console.log("\n=== FINALIZACIÓN DE DEMOSTRACIÓN ===");
    auth.logout();
  }, 15000);
}

demoAutenticacion();
