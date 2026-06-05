/**
 * Solución - Ejercicio 28: Operaciones Avanzadas con Set
 * 
 * Explicación de la lógica:
 * - Intersección (AND): Se comprueba si todos los elementos de 'tagsBuscados' están incluidos en el Set del producto usando '.every()'.
 * - Unión (OR): Se comprueba si al menos un elemento de 'tagsBuscados' está incluido en el Set del producto usando '.some()'.
 */

const catalogoTienda = [
  { nombre: "Smart TV 55\"", tags: new Set(["electro", "premium", "hogar"]) },
  { nombre: "Cafetera Express", tags: new Set(["hogar", "oferta"]) },
  { nombre: "Auriculares Deportivos", tags: new Set(["electro", "oferta"]) },
  { nombre: "Sofá Reclinable", tags: new Set(["hogar", "premium"]) }
];

function filtrarPorInterseccion(productos, tagsBuscados) {
  return productos.filter(producto => {
    return [...tagsBuscados].every(tag => producto.tags.has(tag));
  });
}

function filtrarPorUnion(productos, tagsBuscados) {
  return productos.filter(producto => {
    return [...tagsBuscados].some(tag => producto.tags.has(tag));
  });
}

const tagsFiltro = new Set(["electro", "oferta"]);

console.log("=== BÚSQUEDA A REALIZAR ===");
console.log("Etiquetas seleccionadas:", [...tagsFiltro]);

const resultadosAnd = filtrarPorInterseccion(catalogoTienda, tagsFiltro);
console.log("\n🔍 Resultados Estrictos (Intersección - AND):");
resultadosAnd.forEach(p => console.log(`- ${p.nombre}`));

const resultadosOr = filtrarPorUnion(catalogoTienda, tagsFiltro);
console.log("\n🔍 Resultados Flexibles (Unión - OR):");
resultadosOr.forEach(p => console.log(`- ${p.nombre}`));
