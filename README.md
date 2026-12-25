# Combina tu Menú 🍽️

Tu libro de menús, ahora digital: combina **entrante + plato principal + postre**,
bloquea lo que te guste, cocina paso a paso con letra grande y arma tu lista de compras.

Recetas simples y caseras, con ingredientes comunes de supermercado y pocos vegetales.
App **bilingüe ES/EN** (selector ES | EN, español por defecto) y con **opciones de
reemplazo de ingredientes** simples, incluido el modo «No tengo esto».
Todo el contenido es original.

**En vivo:** https://gianmachella.github.io/combina-tu-menu/

## Instalar en el iPad

1. Abre la página en **Safari** en el iPad.
2. Toca **Compartir** (el cuadro con la flecha hacia arriba).
3. Toca **«Añadir a pantalla de inicio»** y confirma.

Queda como una app, con su icono, y funciona sin internet después de la primera carga.

## Qué hace

- Combinador de 3 tarjetas con botón «Inventar menú», cambio por tarjeta y bloqueo.
- Filtros: venezolano, rápido (≤30 min), saludable, económico, celebración, para niños.
- 36 recetas iniciales (12 por categoría) con ingredientes y pasos cortos.
- Modo cocina paso a paso con letra grande; intenta mantener la pantalla encendida (Wake Lock).
- Menús favoritos, lista de compras marcable y recetas propias de la casa.
- Reemplazo de ingredientes en cada receta (se actualizan receta, modo cocina y lista;
  reversible) y modo «No tengo esto» con reemplazos o recetas que no usan ese ingrediente.
- **Mi semana / My Week:** planifica de lunes a domingo (plato principal obligatorio,
  entrante y postre opcionales), completa la semana sin repetir principales y genera
  una sola lista de compras consolidada, agrupada por departamentos, pensada para
  comprar en un solo Walmart (con enlace de búsqueda por artículo; sin precios ni
  disponibilidad en vivo). Porciones ajustables (5 por defecto).
- Interfaz y recetas en español e inglés; las recetas propias quedan en el idioma en que se escriban.

## Datos locales

Tus favoritos, tu lista, tu plan semanal y tus recetas propias se guardan en el navegador de ese
dispositivo (`localStorage`). Por ahora **no se sincronizan** entre dispositivos:
lo que guardes en el iPad no aparece solo en el teléfono.

## Tecnología

PWA estática sin build: HTML, CSS y JavaScript puros, `manifest.webmanifest` y
service worker con caché offline. Se publica con GitHub Pages desde la rama `main`.

> Nombre comercial de trabajo: debe validarse (marca y dominio) antes de vender el producto.
> La sección de planes dentro de la app es una propuesta: no se cobra nada ni se pide tarjeta.
