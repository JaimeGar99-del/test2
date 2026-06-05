# Ejercicio 41: Simulador de Autenticación con Token Expirable y Auto-Refresco

## Enunciado
En arquitecturas cliente-servidor seguras, los JSON Web Tokens (JWT) poseen un tiempo de expiración (TTL). Para evitar que la sesión del usuario expire abruptamente a mitad de una transacción, se suele implementar un mecanismo asíncrono en segundo plano que monitorice la validez del token y solicite su refresco o renovación antes de que expire.

Simula un flujo de sesión con token expirable y auto-refresco asíncrono.

### Requisitos:
1. Crea una clase `AuthManager` con propiedades: `token`, `expiraEnTimestamp` y `timerRefrescoId`.
2. Crea un método `login(usuario)` que simule una petición de red y devuelva un token simulado con una vida útil de 10 segundos (`expiresIn: 10`). Registra el momento exacto de expiración: `Date.now() + 10 * 1000`.
3. Implementa un método asíncrono `iniciarAutoRefresco()` que programe un temporizador (`setTimeout`) para ejecutarse 3 segundos antes de que el token expire.
4. El temporizador debe invocar un método asíncrono `refrescarToken()` que simule un fetch para pedir un nuevo token con otros 10 segundos de vida y reprogramar el refresco.
5. Si el token caduca antes de refrescarse por algún fallo, destruye la sesión simulando redirigir al login.

## Conceptos Clave a Practicar:
- Ciclos de vida de sesiones y JWT (JSON Web Tokens).
- Gestión de temporizadores de refresco dinámicos en segundo plano.
- Sincronísima de marcas de tiempo en cliente.
