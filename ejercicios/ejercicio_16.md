# Ejercicio 16: Consumo de API REST con Axios

## Enunciado
La librería Axios simplifica la sintaxis de las peticiones HTTP, gestionando de forma transparente la conversión a JSON, la configuración de cabeceras y las respuestas de error del servidor.

Desarrolla una pequeña interfaz que cargue publicaciones de blog de la API `JSONPlaceholder` y permita crear una nueva publicación (mediante un método POST simulado) e inyectarla en el DOM usando Axios.

### Requisitos:
1. Crea un archivo HTML e importa Axios mediante su CDN oficial:
   `<script src="https://cdn.jsdelivr.net/npm/axios/dist/axios.min.js"></script>`
2. Implementa una función asíncrona `cargarPublicaciones()` que realice un HTTP GET a `https://jsonplaceholder.typicode.com/posts?_limit=5` usando `axios.get()`.
3. Inyecta el título y cuerpo de cada publicación en un contenedor del DOM.
4. Agrega un formulario para crear publicaciones (Título y Contenido).
5. Al hacer submit del formulario, realiza un HTTP POST a `https://jsonplaceholder.typicode.com/posts` enviando los datos correspondientes usando `axios.post()`.
6. En caso de éxito (código de respuesta 201), añade la publicación creada en la parte superior del listado visual en el DOM.

## Conceptos Clave a Practicar:
- Integración y uso básico de Axios.
- Diferencia de sintaxis entre `fetch` y `axios` (Axios parsea a JSON automáticamente en la propiedad `.data`).
- Manejo de respuestas y peticiones asíncronas con métodos GET y POST.
