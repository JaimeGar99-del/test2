# Ejercicio 39: Formularios Dinámicos Complejos y Validación Cruzada

## Enunciado
Los formularios dinámicos donde los usuarios agregan o eliminan sub-bloques de datos sobre la marcha (como añadir familiares, empleos anteriores, etc.) requieren mantener un índice estructural en los inputs y validar que la información cruzada sea consistente (evitar registrar dos correos idénticos en sub-bloques).

Implementa un formulario autogenerado dinámicamente con control de límites y validación cruzada.

### Requisitos:
1. Crea un formulario HTML de "Registro de Empleado" con Nombre y un listado dinámico de "Hijos" (`div id="contenedor-hijos"`).
2. Agrega un botón "Añadir Hijo" (`btn-add-bloque`). Al pulsarlo, clona o inyecta una nueva fila de inputs con: `Nombre Hijo` y `Documento ID (DNI)`.
3. Implementa lógica para:
   - Limitar la inserción a un máximo de 4 hijos.
   - Incluir un botón "Remover" en cada fila que remueva ese sub-bloque específico.
4. Implementa una **validación cruzada** al hacer submit: comprueba que ningún DNI de los hijos se repita entre sí (usando un `Set` para comparar tamaños). Si hay DNIs duplicados, detén el envío e informa de la inconsistencia.

## Conceptos Clave a Practicar:
- Estructuración dinámica de formularios y sub-bloques.
- Validación lógica cruzada con estructuras de datos eficientes (`Set`).
- Modificación estructural del DOM y contadores de elementos.
