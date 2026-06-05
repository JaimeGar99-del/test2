# Ejercicio 40: Persistencia Avanzada con Versionamiento e Integridad de Datos

## Enunciado
Cuando las aplicaciones web evolucionan en producción, las estructuras de datos de almacenamiento local (`localStorage`) suelen cambiar. Si un usuario tiene guardado un objeto con la estructura antigua e intenta arrancar la aplicación actualizada, se producirán excepciones de código por propiedades faltantes (como `Cannot read properties of undefined`).

Implementa un servicio de persistencia que controle el versionamiento y migre los datos antiguos a nuevas estructuras dinámicamente.

### Requisitos:
1. Crea un modelo antiguo simulado de tareas en el `localStorage` usando una versión de software antigua:
   `{ version: 1, tareas: ["Estudiar", "Practicar"] }`.
2. Tu versión actual de la app requiere una estructura más compleja para las tareas (objetos con metadatos):
   `{ version: 2, tareas: [ { id: 1, texto: "Estudiar", completada: false }, { id: 2, texto: "Practicar", completada: false } ] }`.
3. Implementa una clase `StorageManager` que reciba la versión de la app actual (versión 2).
4. Al arrancar la clase, debe leer el storage:
   - Si la versión guardada coincide, devuelve los datos normalmente.
   - Si la versión guardada es la 1 (anterior), activa una **función de migración** que itere por el array de strings antiguo, lo transforme al nuevo formato con IDs y flags, actualice la versión a 2 en la base de datos local y guarde la nueva estructura.

## Conceptos Clave a Practicar:
- Versionamiento e integridad de almacenamiento persistente.
- Algoritmos de migración y formateo de datos.
- Sólida resiliencia en almacenamiento local del cliente.
