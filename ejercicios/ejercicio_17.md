# Ejercicio 17: CRUD Básico en Memoria con Map

## Enunciado
Un sistema CRUD (Create, Read, Update, Delete) es fundamental para cualquier aplicación de gestión. Usar la estructura `Map` en memoria permite almacenar, indexar y manipular colecciones de forma extremadamente rápida.

Implementa un gestor de catálogo de vehículos en memoria que permita registrar, editar stock y eliminar registros de una tabla en el DOM.

### Requisitos:
1. Crea un `Map` en memoria llamado `catalogoVehiculos`. La clave será la matrícula (string único) y el valor será un objeto con: `marca`, `modelo`, y `precio`.
2. Crea un formulario HTML que reciba estos 4 datos (Matrícula, Marca, Modelo, Precio).
3. Implementa lógica para:
   - **Crear**: Agregar el vehículo al `Map` y refrescar la tabla del DOM.
   - **Leer**: Renderizar la lista de vehículos del `Map` en una tabla.
   - **Actualizar**: Al hacer clic en un botón "Editar Stock" de la fila, abre un cuadro de edición flotante (`prompt`) para ingresar un nuevo precio, actualízalo en el `Map` y refresca el DOM.
   - **Eliminar**: Al presionar un botón "Borrar", elimina el vehículo del `Map` por su matrícula y refresca la vista.

## Conceptos Clave a Practicar:
- Operaciones CRUD básicas.
- Métodos de iteración de `Map` (`Map.prototype.values()`, `Map.prototype.delete()`).
- Sincronización del estado lógico de datos con la vista del DOM.
