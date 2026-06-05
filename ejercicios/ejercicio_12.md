# Ejercicio 12: Manejo de Errores Robustos en Consultas HTTP

## Enunciado
Las solicitudes de red pueden fallar por pérdida de conexión, URLs rotas o códigos de estado de error de servidor (404, 500). Un código profesional debe interceptar estas fallas y brindar una respuesta guiada en la interfaz sin romperse.

Modifica una petición fetch asíncrona para forzar un error de red y renderizar una alerta interactiva con un botón de reintento.

### Requisitos:
1. Crea una función asíncrona `solicitarDatos(url)` que use `fetch`.
2. Valida la respuesta HTTP usando `if (!respuesta.ok)`. Lanza un error personalizado que describa el código de estado (por ejemplo, "Error del servidor: 404").
3. En el bloque `catch`, captura el error e inyecta un banner de alerta rojo en el DOM en lugar de los datos.
4. El banner debe incluir un botón "Reintentar". Al hacer clic en este botón, debe dispararse de nuevo la petición de forma recursiva o cíclica.
5. Prueba la función con una URL rota intencional (ej. `https://jsonplaceholder.typicode.com/endpoint-inexistente`) y una URL válida para verificar ambos flujos.

## Conceptos Clave a Practicar:
- Propiedad `response.ok` y `response.status` de la API fetch.
- Lanzamiento manual de excepciones con `throw new Error()`.
- Manejadores de errores en interfaces de usuario y mecanismos de resiliencia (reintento).
