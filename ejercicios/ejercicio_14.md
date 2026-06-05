# Ejercicio 14: Persistencia Básica con localStorage

## Enunciado
El almacenamiento local (`localStorage`) permite retener configuraciones de interfaz, preferencias y datos de sesión en el navegador web del usuario, sobreviviendo a cierres de pestañas o reinicios de máquina.

Implementa un selector de tema visual (Modo Oscuro / Claro) que persista el estado elegido por el usuario.

### Requisitos:
1. Crea un HTML que contenga un botón con el id `btn-tema`.
2. Define dos conjuntos de estilos básicos en CSS:
   - Tema Claro (por defecto): body blanco, texto oscuro.
   - Tema Oscuro (clase `.dark-mode` en el body): body gris oscuro, texto blanco o pastel.
3. En JavaScript, al cargar la página, comprueba si existe una clave `temaPreferido` en `localStorage`.
   - Si su valor es `oscuro`, aplica la clase `.dark-mode` al elemento `body`.
   - Si no existe o es `claro`, mantén el tema claro.
4. Asocia un evento de clic al botón para alternar (`toggle`) la clase `.dark-mode`.
5. Después de alternar la clase, lee si el body posee la clase activa y actualiza la clave en `localStorage` con `oscuro` o `claro` según corresponda.

## Conceptos Clave a Practicar:
- Objeto global `localStorage`.
- Métodos `localStorage.getItem(key)` y `localStorage.setItem(key, value)`.
- Control de estado de carga inicial en la ejecución del script.
