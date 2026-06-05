/**
 * Solución - Ejercicio 29: Manejo de Fechas y Localización (Intl)
 * 
 * Explicación detallada:
 * - Intl.DateTimeFormat acepta el locale (ej. 'es-ES', 'en-US') y un objeto de configuración para dar formato preciso al string de fecha sin programar strings manuales.
 * - RelativeTimeFormat genera palabras complejas ("dentro de", "hace", "in") traduciéndolas automáticamente según el idioma de entrada.
 */

const ahora = new Date();

const diasDiferencia = 3;
const fechaCita = new Date();
fechaCita.setDate(ahora.getDate() + diasDiferencia);

const opcionesFecha = { 
  weekday: 'long', 
  year: 'numeric', 
  month: 'long', 
  day: 'numeric',
  hour: '2-digit',
  minute: '2-digit'
};

const formateadorES = new Intl.DateTimeFormat('es-ES', opcionesFecha);
const formateadorEN = new Intl.DateTimeFormat('en-US', opcionesFecha);

console.log("=== FORMATEO DE CITAS LOCALIZADO ===");
console.log(`Español (España): ${formateadorES.format(fechaCita)}`);
console.log(`Inglés (USA):      ${formateadorEN.format(fechaCita)}`);

const formateadorRelativoES = new Intl.RelativeTimeFormat('es', { numeric: 'auto' });
const formateadorRelativoEN = new Intl.RelativeTimeFormat('en', { numeric: 'auto' });

console.log("\n=== TIEMPO RELATIVO PARA LA CITA ===");
console.log(`Español: ${formateadorRelativoES.format(diasDiferencia, 'day')}`);
console.log(`Inglés:  ${formateadorRelativoEN.format(diasDiferencia, 'day')}`);

console.log(`Retroactivo Español: ${formateadorRelativoES.format(-2, 'hour')}`);
console.log(`Retroactivo Inglés:  ${formateadorRelativoEN.format(-2, 'hour')}`);
