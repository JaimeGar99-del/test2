# Ejercicio 11: Asincronía con fetch y async/await

## Enunciado
El consumo de APIs REST es una de las tareas principales en cualquier desarrollo moderno. Reemplaza el uso de promesas tradicionales con la sintaxis moderna de funciones asíncronas `async/await` para consultar una API externa.

### Requisitos:
1. Crea una estructura HTML básica que posea un botón con `id="btn-cargar"` y una lista desordenada con `id="lista-usuarios"`.
2. Escribe una función asíncrona `cargarUsuarios()` utilizando la palabra reservada `async`.
3. Utiliza la función nativa `fetch` para hacer una solicitud HTTP GET al endpoint público: `https://jsonplaceholder.typicode.com/users`.
4. Utiliza `await` para esperar la respuesta de la red y el desempaquetado de los datos con `.json()`.
5. Renderiza los nombres y los nombres de las compañías de cada usuario dentro de la lista HTML utilizando manipulación dinámica del DOM.

## Conceptos Clave a Practicar:
- Declaración de funciones asíncronas con `async`.
- Manejo de flujo síncrono simulado con `await`.
- Consumo de recursos de red usando `fetch()`.
