# Ejercicio 43: SPA Modular Orientada a Objetos con Ciclo de Vida (init, render, destroy)

## Enunciado
En aplicaciones de gran escala (Enterprise), no es suficiente inyectar templates HTML sueltos en el DOM. Cada vista debe comportarse como un componente modular autónomo gobernado por un ciclo de vida estricto que prepare datos (`init`), monte la interfaz (`render`) y limpie la memoria al retirarse (`destroy`), previniendo fugas de memoria por listeners de eventos o timers olvidados.

Diseña una SPA modular orientada a objetos usando clases con ciclo de vida.

### Requisitos:
1. Crea una clase abstracta (o base) llamada `BasePage` con métodos asíncronos vacíos: `init()`, `render()` y `destroy()`.
2. Implementa dos páginas derivadas que extiendan de `BasePage`:
   - **DashboardPage**: Al renderizarse, debe suscribir listeners de clics dinámicos y arrancar un polling asíncrono.
   - **SettingsPage**: Renderiza un formulario simple.
3. El enrutador de la SPA debe:
   - Identificar cuál es la página actualmente cargada.
   - Si existe una página activa, ejecutar `await paginaActiva.destroy()` antes de navegar.
   - Instanciar la nueva página, ejecutar `await nuevaPagina.init()`, inyectar el HTML de `await nuevaPagina.render()` y vincular eventos.
4. En el `destroy()` de DashboardPage, cancela obligatoriamente el polling y desvincula eventos, imprimiendo logs de confirmación.

## Conceptos Clave a Practicar:
- Ciclo de vida de componentes frontend nativos.
- Fugas de memoria (Memory Leaks) y cómo prevenirlas liberando recursos.
- Programación orientada a objetos y polimorfismo.
