# Ejercicio 49: Control de Errores Global y Resiliencia de la SPA

## Enunciado
Cuando se liberan aplicaciones JavaScript en producción, pueden producirse excepciones no controladas en el cliente por fallas de conexión o APIs de terceros modificadas. Si no se capturan, el script se congela de forma indefinida dejando la pantalla del usuario en blanco. Un servicio de control global debe capturar estos fallos, renderizar un modal amigable y permitir la autorecuperación.

Implementa un gestor global de excepciones resiliente.

### Requisitos:
1. Diseña un modal de error visual oculto por defecto (`div id="modal-crash"`).
2. Registra interceptores globales en la ventana utilizando:
   - `window.addEventListener('error', callback)`: Captura errores de sintaxis y ejecución de JS.
   - `window.addEventListener('unhandledrejection', callback)`: Captura promesas rechazadas no controladas (errores de fetch/axios sin catch).
3. Cuando ocurra un error:
   - Extrae el mensaje de la excepción y muéstralo en el modal.
   - Oculta el contenedor principal de la aplicación e inyecta la pantalla de error.
   - Provee un botón "Restablecer App" que limpie el almacenamiento local y recargue la URL raíz (`#/home`).
4. Simula un error disparando una referencia de variable inexistente o rechazando una promesa sin catch.

## Conceptos Clave a Practicar:
- Intercepción de excepciones en tiempo de ejecución global.
- Eventos `error` y `unhandledrejection` de `window`.
- Mecanismos de recuperación visual ante fallos en producción (Fault Tolerance).
