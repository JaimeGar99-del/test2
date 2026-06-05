# Ejercicio 33: Rutas Protegidas y Roles en Enrutador SPA

## Enunciado
En sistemas empresariales, el enrutador debe interceptar los cambios de navegación (Guards) para restringir el acceso a secciones de configuración o administración según el estado de la sesión y el rol del usuario (Admin, User).

Extiende el enrutamiento de la SPA agregando roles y bloqueos de seguridad.

### Requisitos:
1. Crea un enrutador SPA basado en Hash con rutas: `#/` (Inicio), `#/admin` (Panel de control restringido) y `#/login`.
2. Implementa un estado de sesión en memoria: `let usuarioActivo = { autenticado: false, rol: "user" };`.
3. Cada ruta en la definición del router debe poseer una propiedad `requiereAuth` (boolean) y un array de `rolesPermitidos`.
4. Al dispararse el evento `hashchange`:
   - Valida si la ruta requiere autenticación y si el rol del usuario actual está en la lista de permitidos.
   - Si no está autenticado, redirige al hash `#/login`.
   - Si está autenticado pero no tiene el rol necesario, inyecta una advertencia de "Acceso Denegado".
5. Diseña botones para simular inicio de sesión como "Administrador" e "Inquilino normal" y verificar los bloqueos del enrutador.

## Conceptos Clave a Practicar:
- Interceptores de navegación (Guards / Route Guards).
- Roles de autenticación dinámicos en frontend.
- Redirección programática mediante `window.location.hash`.
