# Ejercicio 45: CRUD Desconectado (Offline Sync con LocalStorage)

## Enunciado
Las aplicaciones de alto desempeño deben ser operativas incluso ante pérdidas de red o inestabilidad de internet (principios Offline-First). Si un usuario realiza un cambio (como añadir o eliminar registros) mientras está sin conexión, el sistema debe encolar localmente las peticiones y disparar la sincronización ordenada de forma automática al detectar que la conexión ha retornado.

Diseña un sistema CRUD de base de datos local con cola de sincronización persistente al recuperar red.

### Requisitos:
1. Diseña una interfaz HTML simple para gestionar una lista de "Clientes" (CRUD en memoria).
2. Escucha los eventos globales de red `window.addEventListener('online', callback)` y `offline`.
3. Implementa una clase `OfflineSyncManager`:
   - Mantiene una cola de peticiones guardada en `localStorage` como `cola_sincronizacion`.
   - Cuando el navegador está `online`, las peticiones CRUD se resuelven directamente con la API ficticia.
   - Cuando está `offline`, las peticiones se guardan en la cola como tareas pendientes: `{ tipo: "crear", datos: clienteObj }`.
4. Al dispararse el evento `online`, el manager debe leer la cola y procesar secuencialmente (FIFO) cada petición pendiente mediante Axios/Fetch, vaciando la cola al terminar y refrescando la UI.

## Conceptos Clave a Practicar:
- Estado de red del navegador (`navigator.onLine`).
- Eventos de red `online` y `offline`.
- Estructura de datos tipo Cola (Queue - FIFO: First In, First Out).
- Resiliencia y robustez de almacenamiento offline.
