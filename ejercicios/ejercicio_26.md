# Ejercicio 26: Custom Events en el DOM

## Enunciado
En arquitecturas web modernas, es crucial desacoplar los componentes de interfaz para que no dependan directamente entre sí. Los **Eventos Personalizados** (`CustomEvent`) permiten a un elemento del DOM notificar cambios enviando datos en una propiedad especial llamada `detail`, de modo que otros componentes puedan reaccionar de forma independiente.

Crea un componente "Contador" y otro componente "Registrador de Acciones" que se comuniquen a través de eventos personalizados.

### Requisitos:
1. Crea un botón con el ID `btn-incrementar` que incremente una variable `contador`.
2. Cada vez que el contador aumente, crea y dispara (`dispatchEvent`) un evento personalizado en el objeto `document` llamado `cambioContador`.
3. El evento debe llevar en su propiedad `detail` el valor actual del contador y la fecha y hora de la acción:
   `new CustomEvent('cambioContador', { detail: { valor: contador, fecha: new Date() } })`.
4. Crea otro script que simule un panel de auditoría (Logger). Este panel debe escuchar el evento `cambioContador` a nivel de `document` e inyectar registros dinámicos con la fecha y el nuevo valor del contador.

## Conceptos Clave a Practicar:
- Desacoplamiento de componentes.
- Constructor de eventos personalizados `new CustomEvent(eventName, options)`.
- Disparo de eventos con `element.dispatchEvent()` y escucha con `addEventListener()`.
