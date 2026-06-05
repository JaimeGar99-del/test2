# Ejercicio 38: Carga Perezosa (Lazy Loading) con IntersectionObserver

## Enunciado
Cargar todas las imágenes de alta resolución de una galería de golpe consume ancho de banda innecesario si el usuario nunca se desplaza hacia abajo para verlas. La técnica de **Lazy Loading** utiliza la API nativa de JavaScript `IntersectionObserver` para detectar cuándo un elemento visual entra en el viewport (pantalla visible) y cargar sus recursos en ese instante exacto.

Desarrolla una galería que implemente Lazy Loading de imágenes.

### Requisitos:
1. Diseña una lista HTML con imágenes (`img`). Las imágenes inicialmente no deben poseer atributo `src` cargado, sino una propiedad alternativa de datos: `data-src="url_imagen_grande.jpg"` y una imagen liviana provisional en `src`.
2. En JavaScript, crea un observador de intersección: `new IntersectionObserver(callback, opciones)`.
3. Registra todas las imágenes en el observador mediante `observer.observe(imagen)`.
4. En el callback del observador:
   - Identifica qué imágenes están intersectando la pantalla (`entrada.isIntersecting`).
   - Copia el valor de `data-src` al atributo real `src` del elemento imagen.
   - Quita el elemento de la lista de observación (`observer.unobserve(entrada.target)`) para evitar llamadas recurrentes.

## Conceptos Clave a Practicar:
- API nativa `IntersectionObserver`.
- Optimización de carga inicial y consumo de red.
- Manipulación de atributos dinámicos en el DOM.
