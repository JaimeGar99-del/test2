# Ejercicio 32: CRUD Completo SPA con Persistencia

## Enunciado
El desarrollo de un CRUD dentro de una SPA implica gestionar el estado interno y renderizar la interfaz de forma fragmentada en un único archivo, manteniendo sincronizada la persistencia física sin recargas.

Implementa una aplicación SPA de "Gestor de Proyectos" con CRUD completo y almacenamiento en `localStorage`.

### Requisitos:
1. Diseña un panel de registro de proyectos con campos: `Nombre`, `Responsable`, y `Estado` (En Curso, Completado).
2. Estructura un listado dinámico en forma de tarjetas.
3. El CRUD debe soportar:
   - **Crear**: Agregar proyecto al array y guardarlo en el storage.
   - **Leer**: Renderizar dinámicamente las tarjetas de proyectos con un filtro de estado superior (Todos, Completados, Activos).
   - **Actualizar**: Permitir cambiar el estado de un proyecto (de "En Curso" a "Completado" y viceversa) con un solo clic.
   - **Eliminar**: Botón para remover proyectos.
4. Sincroniza cada mutación del array de proyectos con `localStorage` y redibuja la vista inmediatamente.

## Conceptos Clave a Practicar:
- Desarrollo de CRUD SPA estructurado.
- Filtrado y mapeo dinámico de arrays en interfaces.
- Sincronización del estado lógico de la aplicación.
