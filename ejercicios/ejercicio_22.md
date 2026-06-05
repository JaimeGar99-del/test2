# Ejercicio 22: Autenticación Simulada y Persistencia en sessionStorage

## Enunciado
A diferencia de `localStorage`, el objeto `sessionStorage` retiene la información únicamente mientras dure la pestaña o sesión del navegador abierta. Es ideal para almacenar tokens temporales de autenticación y estados inmediatos de navegación.

Desarrolla una vista protegida ficticia controlando la visibilidad del DOM según la existencia de la sesión.

### Requisitos:
1. Crea dos secciones principales en tu HTML:
   - `div id="seccion-anonima"`: Contiene un formulario de Login (Nombre de usuario y contraseña).
   - `div id="seccion-privada"`: Panel de bienvenida oculto por defecto que muestra un saludo personalizado y un botón "Cerrar Sesión".
2. En JavaScript, al cargar la página:
   - Verifica si existe la clave `nombre_usuario` en `sessionStorage`.
   - Si existe, oculta el panel de Login y muestra el Panel Privado con el saludo personalizado.
   - Si no existe, muestra el Login y oculta el Panel Privado.
3. El formulario de Login debe aceptar cualquier usuario y la contraseña fija `12345`. En caso de éxito, guarda el nombre de usuario en `sessionStorage` y redibuja la interfaz.
4. Al hacer clic en "Cerrar Sesión", remueve los datos de `sessionStorage` y vuelve al estado inicial.

## Conceptos Clave a Practicar:
- Uso de `sessionStorage.setItem()`, `sessionStorage.getItem()` y `sessionStorage.removeItem()`.
- Manipulación condicional de flujos de visibilidad visual en el DOM.
