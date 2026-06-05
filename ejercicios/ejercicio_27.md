# Ejercicio 27: Desestructuración y Parámetros Rest/Spread

## Enunciado
La manipulación de objetos y arrays en JavaScript se ha optimizado enormemente con la llegada del operador de propagación (`spread`) y el de agrupamiento (`rest`). Esto permite clonar datos, aislar variables sensibles y fusionar configuraciones de forma ágil.

Implementa un procesador que limpie y perfile información de usuarios antes de inyectarla en el DOM.

### Requisitos:
1. Tienes un objeto que representa la respuesta sucia de una base de datos:
   ```javascript
   const respuestaDb = {
     id: 504,
     username: "dev_junior",
     claveHash: "9a2f7c001b",
     tokenSesion: "jwt_tok_99182",
     perfil: { nombre: "Lucas Torres", pais: "Argentina" }
   };
   ```
2. Utiliza la **desestructuración de objetos con el parámetro Rest (`...`)** para aislar las variables sensibles `claveHash` y `tokenSesion` en constantes independientes, agrupando el resto de las propiedades públicas en un nuevo objeto llamado `datosPublicos`.
3. Crea un objeto de configuración por defecto para la interfaz de la página:
   `const configDefecto = { tema: "claro", idioma: "es", notificaciones: true };`.
4. Imagina que el usuario tiene sus propias preferencias:
   `const configUsuario = { tema: "oscuro", notificaciones: false };`.
5. Utiliza el **operador Spread (`...`)** para fusionar ambos objetos en una configuración final, garantizando que las preferencias del usuario sobrescriban los valores por defecto.

## Conceptos Clave a Practicar:
- Desestructuración avanzada de objetos.
- Operador Rest para agrupar variables no desestructuradas.
- Operador Spread para clonación profunda y fusión no mutable de objetos.
