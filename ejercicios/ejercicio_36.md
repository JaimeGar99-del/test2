# Ejercicio 36: Optimización con Throttle (Scroll e Interacción DOM)

## Enunciado
A diferencia de `debounce`, que espera a que la ráfaga de eventos se detenga por completo para disparar una acción, **Throttle** limita la ejecución de una función para que no se invoque más de una vez en un intervalo específico de tiempo (ej. una vez cada 400ms). Esto es ideal para controlar eventos de alta frecuencia como `scroll` o `resize` en el DOM.

Crea un script que cargue dinámicamente más elementos visuales en el DOM (scroll infinito) controlando el rendimiento con Throttle.

### Requisitos:
1. Diseña un contenedor largo con scroll.
2. Implementa una función de utilidad `throttle(funcion, limiteMs)`.
3. Al desplazarse por la pantalla (evento `scroll`), calcula si el scroll está cerca del final de la página.
4. En caso afirmativo, agrega dinámicamente nuevas tarjetas de datos a la vista.
5. El manejador de scroll debe estar protegido por el `throttle` para evitar recalcular posiciones y renderizar excesivas veces por segundo.

## Conceptos Clave a Practicar:
- Limitación de frecuencia de ejecución (Throttling).
- Monitoreo del desplazamiento de scroll del DOM (`window.scrollY`, `window.innerHeight`).
- Optimización en operaciones continuas del navegador.
