# Ejercicio 47: Web Components Nativos con Shadow DOM y Slots

## Enunciado
Los **Web Components** son un conjunto de tecnologías nativas que permiten crear etiquetas HTML personalizadas, reutilizables y completamente encapsuladas. Utilizan el **Shadow DOM** para aislar los estilos de CSS del componente de forma que no afecten ni sean afectados por el resto de la página web.

Crea un componente de tarjeta de perfil de usuario nativo reutilizable.

### Requisitos:
1. Define una clase `UserProfileCard` que extienda de `HTMLElement`.
2. En el constructor, inicializa un **Shadow DOM** en modo abierto: `this.attachShadow({ mode: 'open' });`.
3. Crea una plantilla (`<template>`) que contenga:
   - Estilos CSS aislados dentro del componente.
   - Una estructura HTML con contenedores para foto, nombre y descripción.
   - Usa etiquetas `<slot>` dinámicas (`<slot name="username">Nombre por defecto</slot>`) para permitir la inyección de contenido desde el DOM padre.
4. Registra el Web Component en el navegador usando `customElements.define('user-card', UserProfileCard)`.
5. Utiliza el componente en tu archivo HTML inyectándole datos mediante los slots correspondientes.

## Conceptos Clave a Practicar:
- Desarrollo de Custom Elements nativos en JavaScript.
- Aislamiento e inmunidad de estilos de CSS con Shadow DOM.
- Inyección flexible de contenido con slots etiquetados.
