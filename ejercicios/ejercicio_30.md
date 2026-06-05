# Ejercicio 30: Control de Flujo Asíncrono Continuo (Polling)

## Enunciado
El Polling es un patrón asíncrono donde el cliente consulta repetidamente un servicio o API cada determinado tiempo para simular actualizaciones en tiempo real (por ejemplo, alertas de stock, notificaciones de chats, métricas de carga). Es crítico poder detener estas consultas recurrentes para evitar fugas de memoria o saturación de peticiones de red si el usuario cambia de panel.

Crea un panel de monitoreo dinámico con controles de inicio y parada.

### Requisitos:
1. Diseña un panel HTML con un panel numérico que muestre la "Métrica CPU" y dos botones: "Iniciar Monitoreo" (`btn-start`) y "Pausar Monitoreo" (`btn-stop`).
2. En JavaScript, escribe una función asíncrona `consultarMetricasServidor()` que retorne un número aleatorio entre 10 y 95 (simulando una llamada asíncrona a un backend de métricas).
3. Utiliza un temporizador recurrente (`setInterval`) para ejecutar la consulta asíncrona cada 3 segundos e inyectar el valor en el DOM.
4. Implementa lógica para:
   - Limpiar el temporizador (`clearInterval`) cuando el usuario haga clic en "Pausar".
   - Controlar que no se abran múltiples temporizadores en paralelo si el usuario presiona "Iniciar" varias veces (manteniendo una bandera de estado).

## Conceptos Clave a Practicar:
- Polling asíncrono básico.
- Funciones de control de intervalos y temporizadores de JS (`setInterval` y `clearInterval`).
- Manejo de estados de control en memoria (flags y referencias a timers).
