# Ejercicio 29: Manejo de Fechas y Localización (Intl)

## Enunciado
El manejo de fechas en JavaScript tradicionalmente requería dependencias externas (como MomentJS). Hoy en día, la API nativa `Intl` (ECMA-402) permite formatear fechas, monedas y tiempos relativos de forma nativa respetando la localización del usuario (idioma y región).

Crea un script que calcule y formatee citas e indique la diferencia de tiempo relativa.

### Requisitos:
1. Crea un objeto de fecha actual (`const ahora = new Date();`).
2. Crea una fecha futura para una cita: 3 días después de la actual.
3. Formatea la fecha de la cita en español (España) y en inglés (Estados Unidos) usando el constructor `Intl.DateTimeFormat`. Debe mostrar el día de la semana, el día, el mes en letras y el año.
4. Utilizando `Intl.RelativeTimeFormat`, calcula la diferencia de días entre la fecha de la cita y la actual y genera un mensaje dinámico de tiempo relativo (ej. "dentro de 3 días" en español y "in 3 days" en inglés).

## Conceptos Clave a Practicar:
- Operaciones matemáticas de fechas (milisegundos a días).
- Uso de `Intl.DateTimeFormat` con configuraciones regionales y opciones.
- Uso de `Intl.RelativeTimeFormat` para textos descriptivos.
