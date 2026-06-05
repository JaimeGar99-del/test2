# Ejercicio 44: Autenticación con JWT Simulado y Auto-Logout por Inactividad

## Enunciado
En aplicaciones seguras, el almacenamiento local del token (JWT) debe protegerse, y la sesión debe expirar si el usuario deja de interactuar con el sistema para evitar accesos indebidos. Implementa un sistema de control que monitorice los eventos de interacción (movimiento de mouse, clics, teclado) y dispare un temporizador asíncrono de Cierre de Sesión Automático (Auto-Logout) por inactividad.

Desarrolla el flujo de autenticación seguro con auto-logout asíncrono.

### Requisitos:
1. Crea una vista SPA con panel de Login y panel Privado.
2. Al iniciar sesión, guarda un JWT simulado en `sessionStorage` y guarda la marca de tiempo de expiración.
3. Escribe un servicio `InactivityMonitor` que escuche eventos en `window` (`mousemove`, `keypress`, `click`, `scroll`).
4. Si se registra cualquiera de estos eventos, reinicia un temporizador asíncrono de inactividad de 5 segundos (para pruebas rápidas de demostración).
5. Si el temporizador de inactividad llega a cumplirse por completo (es decir, el usuario no interactúa en 5 segundos), destruye el token de `sessionStorage`, desvincula los event listeners del monitor y bloquea la interfaz mostrando un modal de "Sesión Expirada por Inactividad".

## Conceptos Clave a Practicar:
- Control de sesión segura y expiración en cliente.
- Eventos de interacción de usuario dinámicos.
- Reinicio de flujos de temporización asíncrona (`clearTimeout` / `setTimeout`).
