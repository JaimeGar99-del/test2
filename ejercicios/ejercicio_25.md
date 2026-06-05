# Ejercicio 25: Asincronía Paralela con Promise.all

## Enunciado
Disparar peticiones asíncronas de forma secuencial (una tras otra) duplica el tiempo de respuesta total si los datos no dependen entre sí. El método `Promise.all` permite lanzar múltiples consultas en paralelo y esperar a que todas culminen de manera concurrente, optimizando el rendimiento de carga.

Genera una vista unificada consumiendo tres endpoints de forma paralela.

### Requisitos:
1. Define tres URLs ficticias o reales de `JSONPlaceholder`:
   - Publicación: `https://jsonplaceholder.typicode.com/posts/1`
   - Comentarios de la publicación: `https://jsonplaceholder.typicode.com/posts/1/comments`
   - Perfil del Autor: `https://jsonplaceholder.typicode.com/users/1`
2. Crea una función asíncrona `cargarDetallesPost()` que lance los tres `fetch()` de forma simultánea.
3. Utiliza `Promise.all()` pasándole un array de promesas y recibe el resultado mediante desestructuración de arrays.
4. Desempaqueta las respuestas JSON en paralelo usando nuevamente `Promise.all()`.
5. Renderiza en el DOM la información agrupada de manera profesional: El título del post, el nombre del autor y el número de comentarios asociados.

## Conceptos Clave a Practicar:
- Concurrencia y paralelismo asíncrono.
- Uso del método estático `Promise.all()`.
- Desestructuración de arrays en asignaciones de resultados de promesas.
