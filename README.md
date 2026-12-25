# Combina tu Menú 🍽️

Almuerzo y cena sin pensar: un solo **plato principal**, simple y fácil, para
resolver qué cocinar hoy y toda la semana.

App **bilingüe ES/EN** (selector ES | EN, español por defecto), con **reemplazo
de ingredientes** y modo «No tengo esto». Todo el contenido es original.

**En vivo:** https://gianmachella.github.io/combina-tu-menu/

## Instalar en el iPad

1. Abre la página en **Safari** en el iPad.
2. Toca **Compartir** (el cuadro con la flecha hacia arriba).
3. Toca **«Añadir a pantalla de inicio»** y confirma.

Queda como una app, con su icono, y funciona sin internet después de la primera carga.

## Módulos

- **☀️ Hoy:** elige almuerzo o cena, filtra (rápido, económico, venezolano,
  para niños, saludable, y por base: pollo, carne, cerdo, pasta, arroz, huevos,
  atún/pescado) y toca «Dame una idea». «Otra idea» no repite las últimas.
- **📅 Mi semana:** módulo aparte para planificar **almuerzo y cena de lunes a
  domingo** (14 comidas). Inventa, elige del catálogo/favoritos/recetas de la
  casa, bloquea espacios y completa la semana sin repetir platos.
- **📖 Recetas:** buscador y filtros sobre el catálogo completo de platos
  principales (96 recetas simples: máximo 7 ingredientes comunes, pocos
  vegetales), favoritos, recetas de la casa y «No tengo esto».
- **🛒 Compras:** una sola lista consolidada de la semana, sin duplicados,
  agrupada por departamentos en orden de recorrido, pensada para comprar en un
  solo Walmart (término de búsqueda en inglés y enlace por artículo; sin
  precios ni disponibilidad en vivo). Porciones ajustables (5 por defecto),
  marcar comprado o «ya lo tengo», copiar, compartir e imprimir.

Modo cocina paso a paso con letra grande; intenta mantener la pantalla
encendida (Wake Lock). Intro animada y acciones animadas en toda la app.

## Datos locales

Tus favoritos, tu semana y tus recetas propias se guardan en el navegador de
ese dispositivo (`localStorage`). Por ahora **no se sincronizan** entre
dispositivos: lo que guardes en el iPad no aparece solo en el teléfono.

## Tecnología

PWA estática sin build: HTML, CSS y JavaScript puros, `manifest.webmanifest` y
service worker con caché offline. Se publica con GitHub Pages desde la rama `main`.

> Nombre comercial de trabajo: debe validarse (marca y dominio) antes de vender el producto.
> La sección de planes dentro de la app es una propuesta: no se cobra nada ni se pide tarjeta.
