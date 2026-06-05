# Ejercicio 50: Dashboard Comercial SPA Completo (Proyecto Integrador)

## Enunciado
El desarrollo profesional requiere integrar todos los conocimientos de la rúbrica: una Single Page Application (SPA) con enrutamiento dinámico, persistencia persistente de sesión y estado, interacción robusta y estructurada del DOM mediante delegación de eventos, validaciones avanzadas cruzadas, llamadas asíncronas y tolerancia a fallos.

Desarrolla una aplicación Dashboard comercial completa que integre estos campos.

### Requisitos:
1. **Enrutamiento por Roles**: Router SPA con rutas protegidas:
   - `#/` (Home/Login)
   - `#/dashboard` (Vista protegida común para consultar stock)
   - `#/admin` (Panel exclusivo para agregar y actualizar productos, inaccesible para rol "user").
2. **Persistencia de Sesión**: Login persistido en `sessionStorage` con expiración.
3. **Gestor de Estado (Store)**: Mantiene la lista de productos de forma centralizada y notifica cambios.
4. **CRUD Optimizado**: Panel Admin para Agregar, Editar precio (actualización en el Store) y Eliminar registros de un `Map` persistente guardado en `localStorage` con versionamiento.
5. **Optimización DOM**: Listado de tarjetas de productos que use delegación de eventos para las acciones.
6. **Robustez y Resiliencia**: Bloque try-catch global e interceptores simulados.

## Conceptos Clave a Practicar:
- Integración arquitectónica total de la rúbrica.
- Patrón modular y diseño robusto en Vanilla JS.
