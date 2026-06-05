# Ejercicio 31: Enrutador SPA Basado en Hash (Vanilla JS)

## Enunciado
Las Single Page Applications (SPA) cargan contenido de manera dinámica sin provocar que el navegador recargue la página por completo, mejorando la velocidad y la experiencia del usuario. El enrutamiento basado en Hash (`#/home`, `#/profile`) escucha eventos de la ventana para renderizar la vista correspondiente.

Crea un enrutador SPA nativo basado en Hash.

### Requisitos:
1. Diseña un menú de navegación HTML con enlaces tipo `<a href="#/">Inicio</a>`, `<a href="#/nosotros">Nosotros</a>` y `<a href="#/servicios">Servicios</a>`.
2. Define un objeto de rutas en JavaScript que asocie cada hash con una función de retorno o un template HTML string simple.
3. Escucha el evento `hashchange` en el objeto `window` y llama a una función de enrutamiento.
4. Escucha también el evento `DOMContentLoaded` para renderizar la vista correcta al recargar la página en una ruta específica.
5. Inyecta la vista seleccionada dentro de un contenedor principal (`div id="vista-app"`).

## Conceptos Clave a Practicar:
- Evento `window.addEventListener('hashchange', callback)`.
- Mapeo de rutas (Router Mapping).
- SPA sin recargas de página.
