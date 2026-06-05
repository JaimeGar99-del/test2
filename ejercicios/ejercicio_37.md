# Ejercicio 37: Control Global de Peticiones con Interceptores de Axios

## Enunciado
En aplicaciones empresariales, no es viable configurar manualmente cabeceras de autorización en cada petición HTTP, ni escribir catch bloques idénticos por cada fallo de autenticación (errores 401). Los **Interceptores** de Axios actúan como middleware en red, modificando peticiones salientes y evaluando respuestas entrantes de forma centralizada.

Implementa interceptores asíncronos en Axios para inyección de tokens y desvío de accesos denegados.

### Requisitos:
1. Configura una instancia personalizada de Axios con una base URL simulada: `const clienteHttp = axios.create({ ... });`.
2. Escribe un interceptor de solicitud (`interceptors.request.use`) que busque un token en `sessionStorage`. Si existe, inyéctalo en las cabeceras como `Authorization: Bearer <token>`.
3. Escribe un interceptor de respuesta (`interceptors.response.use`) que reciba respuestas exitosas y errores.
4. Si la respuesta da un código de estado de error 401 (no autorizado), limpia el storage y simula redireccionar al usuario a `#/login` e inyectar un mensaje de error global en el DOM.

## Conceptos Clave a Practicar:
- Interceptación y middleware de solicitudes de red.
- Manejo de cabeceras HTTP dinámicas en frontend.
- Gestión globalizada de flujos de salida por caducidad de tokens.
