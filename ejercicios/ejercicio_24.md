# Ejercicio 24: Animaciones y Transiciones Dinámicas en el DOM

## Enunciado
El renderizado abrupto de elementos afecta la experiencia de usuario. Implementar animaciones al agregar y, especialmente, al eliminar elementos requiere coordinar el CSS transicional con el JavaScript que gestiona el ciclo de vida del elemento en el DOM.

Crea una lista de recordatorios y diseña transiciones animadas de entrada y salida nativas.

### Requisitos:
1. Define clases CSS para transiciones:
   - `.recordatorio-item`: Posee transición en opacidad y altura (`transition: all 0.3s ease-out`).
   - `.visible`: Estado final de entrada (opacidad 1, escala 1).
   - `.removido`: Estado de salida antes de borrar (opacidad 0, altura 0, margen 0).
2. En JavaScript, al agregar un recordatorio:
   - Crea el nodo con opacidad 0 (sin la clase `.visible`).
   - Insértalo en el DOM.
   - Usa un delay mínimo (`requestAnimationFrame` o `setTimeout`) para añadirle la clase `.visible`, activando la animación de entrada suave.
3. Al eliminar el recordatorio:
   - Añádele la clase `.removido` (inicia la animación de desvanecimiento y encogimiento).
   - Escucha el evento de fin de transición de CSS (`transitionend`) en el elemento y remuévelo físicamente del DOM únicamente cuando la animación haya finalizado.

## Conceptos Clave a Practicar:
- Coordinación de estilos de animación con la estructura física del DOM.
- Evento nativo `transitionend`.
- Retardo de ejecución asíncrono para permitir ciclos de repintado del navegador (`setTimeout`).
