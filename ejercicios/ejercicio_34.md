# Ejercicio 34: Optimización de Rendimiento con Debounce

## Enunciado
Cuando implementamos una barra de búsqueda que consulta una API al escribir, disparar solicitudes en cada pulsación de tecla sobrecarga el servidor y la interfaz. La técnica **Debounce** retrasa la ejecución de una función hasta que haya transcurrido un intervalo de tiempo sin que se registren nuevas llamadas.

Crea un autocompletador de búsqueda que optimice las peticiones de red usando un Debounce propio.

### Requisitos:
1. Diseña un input de búsqueda de usuarios (`id="input-buscador"`) y una lista desordenada para los resultados.
2. Escribe una función de utilidad `debounce(funcion, retrasoMs)` que retorne una función clausurada controlando un identificador de temporizador (`timeoutId`).
3. La función de búsqueda real debe simular una llamada fetch a `https://jsonplaceholder.typicode.com/users?q=buscarTexto`.
4. Asocia la llamada de búsqueda al evento `input` del cuadro de texto, envolviéndola en el `debounce` configurado a 500 milisro.
5. Imprime un log en el DOM que muestre cuántas pulsaciones de tecla realizó el usuario frente a cuántas peticiones HTTP reales se dispararon.

## Conceptos Clave a Practicar:
- Control de ráfagas de ejecución (Debouncing).
- Clausuras (closures) para retener referencias de temporizadores activos en memoria.
- Optimización de peticiones HTTP en interfaces dinámicas.
