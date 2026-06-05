# Ejercicio 15: Galería Interactiva y Manipulación de Atributos

## Enunciado
La manipulación directa de atributos (como `src`, `alt`, o atributos de datos) permite actualizar recursos visuales en tiempo real según la navegación del usuario. 

Diseña una galería fotográfica interactiva donde el clic en miniaturas actualice una foto principal.

### Requisitos:
1. Crea un visor principal en HTML: una etiqueta `img` con `id="vista-principal"` y un pie de foto en `p id="pie-foto"`.
2. Crea una hilera de al menos tres miniaturas (`img` con clase `.miniatura`) que posean atributos de datos (`data-src-grande` y `data-descripcion`).
3. En JavaScript, captura todas las miniaturas y agrégales un evento de clic.
4. Al hacer clic en una miniatura:
   - Modifica el atributo `src` de la foto principal con el valor guardado en el data attribute `data-src-grande` de la miniatura cliqueada.
   - Modifica el texto del pie de foto con el valor de `data-descripcion`.
   - Remueve la clase CSS `.active` de todas las miniaturas y añádesela únicamente a la que se ha hecho clic.

## Conceptos Clave a Practicar:
- Métodos `getAttribute()` / `setAttribute()` y la propiedad `dataset`.
- Manejo de colecciones de nodos mediante `querySelectorAll`.
- Manipulación estilizada de clases dinámicas para estados visuales.
