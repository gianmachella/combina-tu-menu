"use strict";

/* Combina tu Menú — lógica de la app. Datos en localStorage del dispositivo. */

const $ = function (sel) { return document.querySelector(sel); };

function leer(clave, defecto) {
  try {
    const v = localStorage.getItem(clave);
    return v ? JSON.parse(v) : defecto;
  } catch (e) { return defecto; }
}
function guardar(clave, valor) {
  try { localStorage.setItem(clave, JSON.stringify(valor)); } catch (e) { /* almacenamiento lleno o bloqueado */ }
}


/* ---------- Idioma ES/EN ---------- */
let idioma = leer("ctm_idioma", "es");
if (idioma !== "en") idioma = "es";

const I18N = {
  es: {
    titulo: "Combina tu Menú — Inventa tu menú de hoy",
    eyebrow: "🍽️ Tu libro de menús, ahora digital",
    heroSub: "Entrante + plato principal + postre. Gira las tarjetas, bloquea lo que te guste y cocina paso a paso, sin pelear con la pregunta de todos los días: ¿qué cocinamos hoy?",
    invent: "🎲 Inventar menú", installBtn: "📲 Instalar en el iPad",
    filtersTitle: "¿Cómo lo quieres hoy?",
    filtersHint: "Toca uno o varios filtros. Si una categoría se queda sin recetas con esa mezcla, te avisamos y no cambiamos tu tarjeta.",
    saveFav: "⭐ Guardar favorito", shoppingList: "🛒 Lista de compras",
    listHint: "Se arma con los tres platos de tu menú. Marca lo que ya tienes o lo que ya echaste en el carrito.",
    copyList: "📋 Copiar lista", clearList: "🧹 Desmarcar todo",
    favsTitle: "⭐ Tus menús favoritos", addTitle: "👩‍🍳 Agrega tu receta",
    addHint: "Las recetas de la casa entran al combinador igual que las demás. Quedan guardadas en este iPad o navegador, en el idioma en que las escribas.",
    fName: "Nombre de la receta", fNamePh: "Ej.: Pollo de la abuela",
    fCategory: "Categoría", catEntrante: "Entrante", catPrincipal: "Plato principal", catPostre: "Postre",
    fTime: "Tiempo (minutos)", fServings: "Porciones", fDifficulty: "Dificultad",
    diffEasy: "Fácil", diffMedium: "Media", diffHard: "Avanzada", fTags: "Etiquetas",
    fIngredients: "Ingredientes (uno por línea, con cantidad)",
    fIngredientsPh: "2 tazas de arroz\n1 cucharadita de sal",
    fSteps: "Pasos (uno por línea)", fStepsPh: "Lava el arroz.\nCocina a fuego bajo 18 minutos.",
    fSave: "➕ Guardar mi receta",
    plansTitle: "Planes", plansBadge: "propuesta", planFree: "Prueba gratis",
    planFree1: "Combinador completo de 3 tarjetas", planFree2: "Catálogo inicial de recetas",
    planFree3: "Lista de compras y favoritos", planSoon: "Próximamente",
    planPrem1: "Colecciones nuevas cada mes", planPrem2: "Menú semanal automático",
    planPrem3: "Sincronización entre dispositivos",
    plansHint: "Esto es una propuesta de planes para validar la idea: hoy no se cobra nada ni se pide tarjeta.",
    installTitle: "📲 Instalar en el iPad",
    install1: "Abre esta página en Safari en el iPad.",
    install2: "Toca Compartir (el cuadro con la flecha hacia arriba).",
    install3: "Toca «Añadir a pantalla de inicio» y confirma. Queda como una app, con su icono, y funciona sin internet después de la primera carga.",
    localNote: "Tus favoritos, tu lista y tus recetas propias se guardan en este iPad o navegador (localStorage). Por ahora no se sincronizan entre dispositivos: lo que guardes en el iPad no aparece solo en el teléfono.",
    footer1: "Combina tu Menú — recetas originales hechas para cocinar en familia.",
    footer2: "Nombre comercial de trabajo: debe validarse (marca y dominio) antes de vender el producto.",
    deLaCasa: "De la casa", min: "min", porciones: "porciones",
    verReceta: "📖 Ver receta", cocinar: "👩‍🍳 Cocinar", cambiar: "🔀 Cambiar",
    bloquear: "🔓 Bloquear", bloqueado: "🔒 Bloqueado",
    combos: function (n) { return "Con los filtros de ahora tienes " + n.toLocaleString("es") + " combinaciones posibles."; },
    combosCero: "Con esos filtros alguna categoría se quedó sin recetas: quita un filtro.",
    sinRecetas: function (cats) { return "Sin recetas para: " + cats + " con todos esos filtros. Esa tarjeta quedó como estaba; quita un filtro y prueba de nuevo."; },
    sinRecetasCat: function (cat) { return "No hay " + cat + " con todos esos filtros. Quita un filtro y prueba de nuevo."; },
    ojoFiltros: function (cats) { return "Ojo: con todos esos filtros no queda ninguna receta de " + cats + ". Quita un filtro."; },
    listaVacia: "Inventa un menú y aquí aparece tu lista.",
    favsVacio: "Todavía no guardaste ninguno. Cuando un menú te enamore, toca «⭐ Guardar favorito».",
    recetaBorrada: "(receta borrada)", guardadoEl: "Guardado el ",
    cargar: "Cargar", borrar: "Borrar",
    favYa: "Ese menú ya está en tus favoritos ⭐", favGuardado: "Menú guardado en favoritos ⭐",
    ingredientes: "Ingredientes", preparacion: "Preparación",
    cocinarPaso: "👩‍🍳 Cocinar paso a paso", modoCocina: "👩‍🍳 Modo cocina · ",
    pasoDe: function (a, b) { return "Paso " + a + " de " + b; },
    verIngredientes: "Ver ingredientes", anterior: "⬅️ Anterior", siguiente: "Siguiente ➡️",
    listo: "🎉 ¡Listo, a comer!",
    pantallaHint: "Mientras cocinas intentamos mantener la pantalla encendida. Si tu iPad no lo permite, toca la pantalla de vez en cuando.",
    recetasCasa: "Recetas de la casa",
    formFalta: "Escribe al menos un ingrediente y un paso, uno por línea.",
    formOk: function (n) { return "¡Guardada! «" + n + "» ya puede salir en el combinador 🎉"; },
    listaTitulo: "Lista de compras — Combina tu Menú",
    listaCopiada: "Lista copiada 📋 Pégala donde quieras.",
    listaNoCopiada: "No se pudo copiar automáticamente en este navegador.",
    favSinReceta: "Ese favorito usa una receta que ya no está en este dispositivo.",
    cerrar: "Cerrar",
    reemplazar: "🔁 Reemplazar", noTengoBtn: "🚫 No tengo esto",
    volverOriginal: "↩️ Volver al original", mismaCantidadQue: "misma cantidad que",
    eligeReemplazo: "Elige un reemplazo", opcionesPara: "Opciones para",
    usarEste: "Usar este", volver: "⬅️ Volver",
    notaSustitucion: "Al elegir, la receta, el modo cocina y la lista de compras se actualizan. Puedes revertirlo cuando quieras.",
    noTengoTitle: "🚫 No tengo esto",
    noTengoHint: "Escribe el ingrediente que te falta y te proponemos reemplazos simples o recetas que no lo usan.",
    noTengoPh: "Ej.: leche, pollo, queso…", buscar: "Buscar opciones",
    sustitucionesPara: "Reemplazos simples para", recetasSin: "Recetas que no lo usan",
    usarEnMenu: "Usar en el menú", escribeIngrediente: "Escribe un ingrediente primero.",
    sinOpciones: "No tenemos reemplazo registrado para eso, pero mira las recetas que no lo usan.",
    ningunaSin: "Todas las recetas del catálogo lo usan de alguna forma. Prueba con un reemplazo.",
    introFrase: "¿Qué cocinamos hoy?", introSaltar: "Toca para saltar"
  },
  en: {
    titulo: "Combina tu Menú — Invent today's menu",
    eyebrow: "🍽️ Your menu book, now digital",
    heroSub: "Starter + main course + dessert. Spin the cards, lock what you like and cook step by step, without fighting the everyday question: what's for dinner?",
    invent: "🎲 Invent a menu", installBtn: "📲 Install on iPad",
    filtersTitle: "How do you want it today?",
    filtersHint: "Tap one or more filters. If a category runs out of recipes with that mix, we'll tell you and leave your card as is.",
    saveFav: "⭐ Save favorite", shoppingList: "🛒 Shopping list",
    listHint: "Built from the three dishes in your menu. Check off what you already have or already put in the cart.",
    copyList: "📋 Copy list", clearList: "🧹 Uncheck all",
    favsTitle: "⭐ Your favorite menus", addTitle: "👩‍🍳 Add your recipe",
    addHint: "Family recipes join the mixer just like the rest. They are saved on this iPad or browser, in the language you write them in.",
    fName: "Recipe name", fNamePh: "E.g.: Grandma's chicken",
    fCategory: "Category", catEntrante: "Starter", catPrincipal: "Main course", catPostre: "Dessert",
    fTime: "Time (minutes)", fServings: "Servings", fDifficulty: "Difficulty",
    diffEasy: "Easy", diffMedium: "Medium", diffHard: "Advanced", fTags: "Tags",
    fIngredients: "Ingredients (one per line, with amounts)",
    fIngredientsPh: "2 cups rice\n1 tsp salt",
    fSteps: "Steps (one per line)", fStepsPh: "Rinse the rice.\nCook on low for 18 minutes.",
    fSave: "➕ Save my recipe",
    plansTitle: "Plans", plansBadge: "proposal", planFree: "Free trial",
    planFree1: "Full 3-card menu mixer", planFree2: "Starter recipe catalog",
    planFree3: "Shopping list and favorites", planSoon: "Coming soon",
    planPrem1: "New collections every month", planPrem2: "Automatic weekly menu",
    planPrem3: "Sync across devices",
    plansHint: "This is a proposed plan structure to validate the idea: nothing is charged today and no card is requested.",
    installTitle: "📲 Install on iPad",
    install1: "Open this page in Safari on the iPad.",
    install2: "Tap Share (the box with the arrow pointing up).",
    install3: "Tap “Add to Home Screen” and confirm. It becomes an app with its own icon, and it works offline after the first load.",
    localNote: "Your favorites, list and own recipes are saved in this iPad or browser (localStorage). For now they do not sync across devices: what you save on the iPad won't appear on your phone by itself.",
    footer1: "Combina tu Menú — original recipes made for cooking as a family.",
    footer2: "Working trade name: it must be validated (trademark and domain) before selling the product.",
    deLaCasa: "Family recipe", min: "min", porciones: "servings",
    verReceta: "📖 View recipe", cocinar: "👩‍🍳 Cook", cambiar: "🔀 Change",
    bloquear: "🔓 Lock", bloqueado: "🔒 Locked",
    combos: function (n) { return "With the current filters you have " + n.toLocaleString("en-US") + " possible combinations."; },
    combosCero: "With those filters, one category ran out of recipes: remove a filter.",
    sinRecetas: function (cats) { return "No recipes for: " + cats + " with all those filters. That card stayed as it was; remove a filter and try again."; },
    sinRecetasCat: function (cat) { return "There are no " + cat + " recipes with all those filters. Remove a filter and try again."; },
    ojoFiltros: function (cats) { return "Heads up: with all those filters there are no recipes left for " + cats + ". Remove a filter."; },
    listaVacia: "Invent a menu and your list will show up here.",
    favsVacio: "You haven't saved any yet. When a menu wins you over, tap “⭐ Save favorite”.",
    recetaBorrada: "(deleted recipe)", guardadoEl: "Saved on ",
    cargar: "Load", borrar: "Delete",
    favYa: "That menu is already in your favorites ⭐", favGuardado: "Menu saved to favorites ⭐",
    ingredientes: "Ingredients", preparacion: "Directions",
    cocinarPaso: "👩‍🍳 Cook step by step", modoCocina: "👩‍🍳 Cooking mode · ",
    pasoDe: function (a, b) { return "Step " + a + " of " + b; },
    verIngredientes: "View ingredients", anterior: "⬅️ Back", siguiente: "Next ➡️",
    listo: "🎉 Done — let's eat!",
    pantallaHint: "While you cook, we try to keep the screen awake. If your iPad doesn't allow it, tap the screen now and then.",
    recetasCasa: "Family recipes",
    formFalta: "Write at least one ingredient and one step, one per line.",
    formOk: function (n) { return "Saved! “" + n + "” can now show up in the mixer 🎉"; },
    listaTitulo: "Shopping list — Combina tu Menú",
    listaCopiada: "List copied 📋 Paste it wherever you like.",
    listaNoCopiada: "Couldn't copy automatically in this browser.",
    favSinReceta: "That favorite uses a recipe that is no longer on this device.",
    cerrar: "Close",
    reemplazar: "🔁 Replace", noTengoBtn: "🚫 I don't have this",
    volverOriginal: "↩️ Back to original", mismaCantidadQue: "same amount as",
    eligeReemplazo: "Choose a replacement", opcionesPara: "Options for",
    usarEste: "Use this one", volver: "⬅️ Back",
    notaSustitucion: "When you choose, the recipe, cooking mode and shopping list update. You can undo it anytime.",
    noTengoTitle: "🚫 I don't have this",
    noTengoHint: "Type the ingredient you're missing and we'll suggest simple replacements or recipes that don't use it.",
    noTengoPh: "E.g.: milk, chicken, cheese…", buscar: "Find options",
    sustitucionesPara: "Simple replacements for", recetasSin: "Recipes that don't use it",
    usarEnMenu: "Use in my menu", escribeIngrediente: "Type an ingredient first.",
    sinOpciones: "We don't have a registered replacement for that, but check the recipes that don't use it.",
    ningunaSin: "Every recipe in the catalog uses it somehow. Try a replacement.",
    introFrase: "What's for dinner?", introSaltar: "Tap to skip"
  }
};

const ETIQUETAS_EN = {
  venezolano: "🇻🇪 Venezuelan", rapido: "⏱️ Quick (≤30 min)", saludable: "🥗 Healthy",
  economico: "💰 Budget-friendly", celebracion: "🎉 Celebration", ninos: "🧒 Kid-friendly"
};
const CATEGORIAS_EN = { entrante: "Starter", principal: "Main course", postre: "Dessert" };
const DIFICULTAD_EN = { "Fácil": "Easy", "Media": "Medium", "Avanzada": "Advanced" };

function t(clave) { return I18N[idioma][clave]; }
function nombreCategoria(cat) { return idioma === "en" ? CATEGORIAS_EN[cat] : CATEGORIAS[cat].nombre; }
function etiquetaTexto(clave) { return idioma === "en" ? (ETIQUETAS_EN[clave] || clave) : (ETIQUETAS[clave] || clave); }
function dificultadTexto(d) { return idioma === "en" ? (DIFICULTAD_EN[d] || d) : d; }
function traduccion(r) { return (idioma === "en" && typeof RECETAS_EN !== "undefined") ? RECETAS_EN[r.id] : null; }
function nombreReceta(r) { const tr = traduccion(r); return tr ? tr[0] : r.nombre; }
function ingredientesReceta(r) { const tr = traduccion(r); return tr ? tr[1] : r.ingredientes; }
function pasosReceta(r) { const tr = traduccion(r); return tr ? tr[2] : r.pasos; }


/* ---------- Sustituciones de ingredientes ---------- */
function normalizarTexto(txt) {
  return String(txt).toLowerCase().normalize("NFD").replace(/[\u0300-\u036f]/g, "");
}
function sustitucionParaTexto(texto) {
  if (typeof SUSTITUCIONES === "undefined") return null;
  const norm = normalizarTexto(texto);
  if (norm.startsWith("ingredientes que pide") || norm.startsWith("ingredients listed")) return null;
  let mejor = null, mejorLargo = 0;
  SUSTITUCIONES.forEach(function (entrada) {
    entrada[1].forEach(function (clave) {
      const c = normalizarTexto(clave);
      if (norm.includes(c) && c.length > mejorLargo) { mejor = entrada; mejorLargo = c.length; }
    });
  });
  return mejor;
}
function claveReemplazo(r, idx) { return r.id + "|" + idx; }
function ingredienteMostrado(r, idx) {
  const original = ingredientesReceta(r)[idx];
  const rep = reemplazos[claveReemplazo(r, idx)];
  if (!rep) return original;
  const entrada = SUSTITUCIONES.find(function (e) { return e[0] === rep.sustitucion; });
  if (!entrada || !entrada[4][rep.opcion]) return original;
  const opcion = entrada[4][rep.opcion];
  const nombre = idioma === "en" ? opcion[1] : opcion[0];
  return nombre + " (" + t("mismaCantidadQue") + ": " + original + ")";
}
function ingredientesMostrados(r) {
  return ingredientesReceta(r).map(function (_, idx) { return ingredienteMostrado(r, idx); });
}
function ingredienteItemHTML(r, cat, idx, volverA) {
  const original = ingredientesReceta(r)[idx];
  const mostrado = ingredienteMostrado(r, idx);
  const reemplazado = mostrado !== original;
  const entrada = sustitucionParaTexto(original);
  let acciones = "";
  if (entrada) {
    acciones = '<span class="ingrediente-acciones">' +
      '<button class="btn btn-mini" type="button" data-sustituir="' + idx + '" data-cat="' + cat + '" data-volver="' + volverA + '">' + t("reemplazar") + "</button>" +
      '<button class="btn btn-mini" type="button" data-sustituir="' + idx + '" data-cat="' + cat + '" data-volver="' + volverA + '">' + t("noTengoBtn") + "</button>" +
      (reemplazado ? '<button class="btn btn-mini" type="button" data-revertir="' + idx + '" data-cat="' + cat + '" data-volver="' + volverA + '">' + t("volverOriginal") + "</button>" : "") +
      "</span>";
  }
  return '<li class="ingrediente-item' + (reemplazado ? " reemplazado" : "") + '"><span>' +
    (reemplazado ? "🔁 " : "") + escapar(mostrado) + "</span>" + acciones + "</li>";
}
function listaIngredientesHTML(r, cat, volverA) {
  return ingredientesReceta(r).map(function (_, idx) {
    return ingredienteItemHTML(r, cat, idx, volverA);
  }).join("");
}
function verSustituciones(cat, idx, volverA) {
  const r = recetaPorId(actual[cat]);
  if (!r) return;
  const original = ingredientesReceta(r)[idx];
  const entrada = sustitucionParaTexto(original);
  if (!entrada) return;
  const opciones = entrada[4].map(function (op, i) {
    const nombre = idioma === "en" ? op[1] : op[0];
    const nota = idioma === "en" ? op[3] : op[2];
    return '<div class="opcion-sustitucion"><h3>' + escapar(nombre) + "</h3>" +
      '<p class="hint">' + escapar(nota) + "</p>" +
      '<p class="hint">' + t("mismaCantidadQue") + ": " + escapar(original) + "</p>" +
      '<button class="btn btn-primary" type="button" data-opcion="' + i + '" data-sustitucion="' + entrada[0] +
      '" data-idx="' + idx + '" data-cat="' + cat + '" data-volver="' + volverA + '">' + t("usarEste") + "</button></div>";
  }).join("");
  abrirOverlay(
    "<p class='tarjeta-cat'>" + t("opcionesPara") + "</p>" +
    "<h2 id='overlay-titulo'>" + escapar(original) + "</h2>" +
    "<p class='hint'>" + t("notaSustitucion") + "</p>" + opciones +
    "<button class='btn btn-big' type='button' data-volver-receta='" + volverA + "' data-cat='" + cat + "'>" + t("volver") + "</button>"
  );
}
function aplicarReemplazo(cat, idx, sustitucionId, opcionIdx, volverA) {
  const r = recetaPorId(actual[cat]);
  if (!r) return;
  reemplazos[claveReemplazo(r, idx)] = { sustitucion: sustitucionId, opcion: opcionIdx };
  guardar("ctm_reemplazos", reemplazos);
  pintarLista();
  if (volverA === "cocina") pintarPaso(); else verReceta(cat);
  resaltarIngrediente(idx);
}
function revertirReemplazo(cat, idx, volverA) {
  const r = recetaPorId(actual[cat]);
  if (!r) return;
  delete reemplazos[claveReemplazo(r, idx)];
  guardar("ctm_reemplazos", reemplazos);
  pintarLista();
  if (volverA === "cocina") pintarPaso(); else verReceta(cat);
  resaltarIngrediente(idx);
}
function buscarNoTengo() {
  const input = $("#no-tengo-input");
  const consulta = input.value.trim();
  ultimaBusquedaNoTengo = consulta;
  const cont = $("#no-tengo-resultados");
  if (!consulta) { cont.innerHTML = "<p class='aviso'>" + t("escribeIngrediente") + "</p>"; return; }
  const norm = normalizarTexto(consulta);
  const entrada = sustitucionParaTexto(consulta);
  let html = "";
  if (entrada) {
    html += "<h3>" + t("sustitucionesPara") + " " + escapar(idioma === "en" ? entrada[3] : entrada[2]) + "</h3>" +
      entrada[4].map(function (op) {
        return '<div class="opcion-sustitucion"><h3>' + escapar(idioma === "en" ? op[1] : op[0]) + "</h3>" +
          '<p class="hint">' + escapar(idioma === "en" ? op[3] : op[2]) + "</p></div>";
      }).join("");
  } else {
    html += "<p class='hint'>" + t("sinOpciones") + "</p>";
  }
  const claves = entrada ? entrada[1].map(normalizarTexto) : [norm];
  const sinEso = todasLasRecetas().filter(function (r) {
    const textos = r.ingredientes.concat(
      (typeof RECETAS_EN !== "undefined" && RECETAS_EN[r.id]) ? RECETAS_EN[r.id][1] : []);
    return !textos.some(function (ing) {
      const n = normalizarTexto(ing);
      return claves.some(function (c) { return n.includes(c); }) || n.includes(norm);
    });
  });
  html += "<h3>" + t("recetasSin") + "</h3>";
  if (!sinEso.length) {
    html += "<p class='hint'>" + t("ningunaSin") + "</p>";
  } else {
    html += sinEso.slice(0, 12).map(function (r) {
      return '<div class="receta-sin"><span><strong>' + escapar(nombreReceta(r)) + "</strong> · " +
        nombreCategoria(r.categoria) + " · " + r.tiempo + " " + t("min") + "</span>" +
        '<button class="btn btn-mini" type="button" data-usar-receta="' + r.id + '">' + t("usarEnMenu") + "</button></div>";
    }).join("");
  }
  cont.innerHTML = html;
}

function aplicarIdioma() {
  document.documentElement.lang = idioma;
  document.title = t("titulo");
  document.querySelectorAll("[data-i18n]").forEach(function (el) {
    const v = t(el.getAttribute("data-i18n"));
    if (typeof v === "string") el.textContent = v;
  });
  document.querySelectorAll("[data-i18n-ph]").forEach(function (el) {
    const v = t(el.getAttribute("data-i18n-ph"));
    if (typeof v === "string") el.placeholder = v;
  });
  const cerrar = $("#overlay-cerrar");
  if (cerrar) cerrar.setAttribute("aria-label", t("cerrar"));
  ["es", "en"].forEach(function (l) {
    const btn = $("#lang-" + l);
    if (btn) {
      btn.classList.toggle("lang-activo", idioma === l);
      btn.setAttribute("aria-pressed", idioma === l);
    }
  });
  pintarFiltros();
  pintarTarjetas();
  pintarLista();
  pintarFavoritos();
  pintarEtiquetasForm();
  pintarMisRecetas();
  if (ultimaBusquedaNoTengo && $("#no-tengo-input")) buscarNoTengo();
}

let recetasPropias = leer("ctm_recetas_propias", []);
let favoritos = leer("ctm_favoritos", []);
let listaMarcada = leer("ctm_lista_marcada", {});
let actual = leer("ctm_menu_actual", null); // {entrante:id, principal:id, postre:id}
let bloqueos = { entrante: false, principal: false, postre: false };
let filtrosActivos = new Set();
let reemplazos = leer("ctm_reemplazos", {}); // "recetaId|indice" -> {sustitucion:id, opcion:n}
let ultimaBusquedaNoTengo = "";

function todasLasRecetas() { return RECETAS.concat(recetasPropias); }
function recetaPorId(id) {
  return todasLasRecetas().find(function (r) { return r.id === id; }) || null;
}
function cumpleFiltros(r) {
  for (const f of filtrosActivos) {
    if (f === "rapido") { if (r.tiempo > 30) return false; }
    else if (!r.etiquetas.includes(f)) return false;
  }
  return true;
}
function pool(categoria) {
  return todasLasRecetas().filter(function (r) {
    return r.categoria === categoria && cumpleFiltros(r);
  });
}
function alAzar(lista) { return lista[Math.floor(Math.random() * lista.length)]; }

function aviso(id, texto) {
  const el = $(id);
  if (el) el.textContent = texto || "";
}

/* ---------- Animaciones (v3) ---------- */
const movimientoReducido = window.matchMedia &&
  window.matchMedia("(prefers-reduced-motion: reduce)").matches;
function animar(el, clase, duracion) {
  if (!el || movimientoReducido) return;
  el.classList.remove(clase);
  void el.offsetWidth; // reinicia la animación
  el.classList.add(clase);
  setTimeout(function () { el.classList.remove(clase); }, duracion || 600);
}
function tarjetaEl(cat) {
  return document.querySelector('.tarjeta[data-cat="' + cat + '"]');
}
let toastTimer = null;
function mostrarToast(texto) {
  const toast = $("#toast");
  if (!toast) return;
  toast.textContent = texto;
  toast.hidden = false;
  toast.classList.remove("toast-sale");
  animar(toast, "toast-entra", 450);
  clearTimeout(toastTimer);
  toastTimer = setTimeout(function () {
    toast.classList.add("toast-sale");
    setTimeout(function () { toast.hidden = true; toast.classList.remove("toast-sale"); }, 320);
  }, 2400);
}
function resaltarIngrediente(idx) {
  const items = document.querySelectorAll("#overlay-contenido .ingrediente-item");
  if (items[idx]) {
    animar(items[idx], "resaltado", 1650);
    items[idx].scrollIntoView({ behavior: movimientoReducido ? "auto" : "smooth", block: "center" });
  }
}

/* ---------- Tarjetas ---------- */
function tarjetaHTML(categoria) {
  const r = recetaPorId(actual[categoria]);
  const cat = CATEGORIAS[categoria];
  if (!r) return "";
  const etiquetas = r.etiquetas.map(function (t) {
    return '<span class="tag">' + etiquetaTexto(t) + "</span>";
  }).join("");
  return '' +
  '<article class="tarjeta ' + cat.clase + (bloqueos[categoria] ? " bloqueada" : "") + '" data-cat="' + categoria + '">' +
    '<p class="tarjeta-cat">' + cat.icono + " " + nombreCategoria(categoria) + (r.propia ? ' · <span class="tag tag-propia">' + t("deLaCasa") + "</span>" : "") + "</p>" +
    "<h3>" + escapar(nombreReceta(r)) + "</h3>" +
    '<p class="tarjeta-meta">⏱️ ' + r.tiempo + " " + t("min") + " · 🍽️ " + r.porciones + " " + t("porciones") + " · " + escapar(dificultadTexto(r.dificultad)) + "</p>" +
    '<div class="tags">' + etiquetas + "</div>" +
    '<div class="tarjeta-acciones">' +
      '<button class="btn" type="button" data-accion="ver" data-cat="' + categoria + '">' + t("verReceta") + "</button>" +
      '<button class="btn" type="button" data-accion="cocinar" data-cat="' + categoria + '">' + t("cocinar") + "</button>" +
      '<button class="btn" type="button" data-accion="cambiar" data-cat="' + categoria + '" ' + (bloqueos[categoria] ? "disabled" : "") + ">" + t("cambiar") + "</button>" +
      '<button class="btn ' + (bloqueos[categoria] ? "btn-lock-on" : "") + '" type="button" data-accion="bloquear" data-cat="' + categoria + '" aria-pressed="' + bloqueos[categoria] + '">' + (bloqueos[categoria] ? t("bloqueado") : t("bloquear")) + "</button>" +
    "</div>" +
  "</article>";
}

function escapar(s) {
  return String(s).replace(/[&<>"']/g, function (c) {
    return { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c];
  });
}

function pintarTarjetas() {
  $("#tarjetas").innerHTML = ["entrante", "principal", "postre"].map(tarjetaHTML).join("");
  const total = pool("entrante").length * pool("principal").length * pool("postre").length;
  $("#combo-count").textContent = total > 0 ? t("combos")(total) : t("combosCero");
  guardar("ctm_menu_actual", actual);
}

let inventando = false;
function inventarMenu() {
  if (inventando) return;
  const libres = ["entrante", "principal", "postre"].filter(function (c) { return !bloqueos[c]; });
  if (!movimientoReducido && libres.length) {
    inventando = true;
    libres.forEach(function (cat, i) {
      const el = tarjetaEl(cat);
      if (el) {
        el.style.animationDelay = (i * 90) + "ms";
        animar(el, "barajando", 800);
        setTimeout(function () { el.style.animationDelay = ""; }, 820);
      }
    });
    setTimeout(function () { inventando = false; inventarMenuAhora(libres); }, 520);
    return;
  }
  inventarMenuAhora(libres);
}
function inventarMenuAhora(libres) {
  let problemas = [];
  ["entrante", "principal", "postre"].forEach(function (cat) {
    if (bloqueos[cat]) return;
    const p = pool(cat);
    if (!p.length) { problemas.push(nombreCategoria(cat)); return; }
    let nueva = alAzar(p);
    if (p.length > 1) {
      let intentos = 0;
      while (nueva.id === actual[cat] && intentos < 8) { nueva = alAzar(p); intentos++; }
    }
    actual[cat] = nueva.id;
  });
  pintarTarjetas();
  pintarLista();
  (libres || []).forEach(function (cat, i) {
    const el = tarjetaEl(cat);
    if (el) {
      el.style.animationDelay = (i * 90) + "ms";
      animar(el, "pop-entra", 750);
      setTimeout(function () { el.style.animationDelay = ""; }, 770);
    }
  });
  aviso("#menu-aviso", problemas.length ? t("sinRecetas")(problemas.join(", ")) : "");
}

function cambiarTarjeta(cat) {
  const p = pool(cat);
  if (!p.length) {
    aviso("#menu-aviso", t("sinRecetasCat")(nombreCategoria(cat).toLowerCase()));
    animar(tarjetaEl(cat), "rebote", 500);
    return;
  }
  const aplicarCambio = function () {
    let nueva = alAzar(p);
    if (p.length > 1) {
      let intentos = 0;
      while (nueva.id === actual[cat] && intentos < 8) { nueva = alAzar(p); intentos++; }
    }
    actual[cat] = nueva.id;
    aviso("#menu-aviso", "");
    pintarTarjetas();
    pintarLista();
    animar(tarjetaEl(cat), "flip-entra", 420);
  };
  const el = tarjetaEl(cat);
  if (!movimientoReducido && el) {
    animar(el, "flip-sale", 260);
    setTimeout(aplicarCambio, 215);
  } else {
    aplicarCambio();
  }
}

/* ---------- Filtros ---------- */
function pintarFiltros() {
  $("#filtros").innerHTML = Object.keys(ETIQUETAS).map(function (clave) {
    const activo = filtrosActivos.has(clave);
    return '<button type="button" class="chip' + (activo ? " chip-activo" : "") + '" data-filtro="' + clave + '" aria-pressed="' + activo + '">' + etiquetaTexto(clave) + "</button>";
  }).join("");
}

/* ---------- Lista de compras ---------- */
function itemsLista() {
  const items = [];
  ["entrante", "principal", "postre"].forEach(function (cat) {
    const r = recetaPorId(actual[cat]);
    if (!r) return;
    ingredientesMostrados(r).forEach(function (ing, idx) {
      items.push({ clave: r.id + "|" + idx, texto: ing, plato: nombreReceta(r) });
    });
  });
  return items;
}

function pintarLista() {
  const items = itemsLista();
  if (!items.length) { $("#lista-compras").innerHTML = "<p class='hint'>" + t("listaVacia") + "</p>"; return; }
  let html = "";
  let platoActual = null;
  items.forEach(function (it) {
    if (it.plato !== platoActual) {
      if (platoActual !== null) html += "</ul>";
      html += "<h3 class='lista-plato'>" + escapar(it.plato) + "</h3><ul class='lista'>";
      platoActual = it.plato;
    }
    const marcado = !!listaMarcada[it.clave];
    html += '<li><label class="item-lista' + (marcado ? " marcado" : "") + '">' +
      '<input type="checkbox" data-clave="' + escapar(it.clave) + '"' + (marcado ? " checked" : "") + "> " +
      "<span>" + escapar(it.texto) + "</span></label></li>";
  });
  html += "</ul>";
  $("#lista-compras").innerHTML = html;
}

/* ---------- Favoritos ---------- */
function pintarFavoritos() {
  const cont = $("#favoritos");
  if (!favoritos.length) {
    cont.innerHTML = "<p class='hint'>" + t("favsVacio") + "</p>";
    return;
  }
  cont.innerHTML = favoritos.map(function (f, i) {
    const nombres = ["entrante", "principal", "postre"].map(function (cat) {
      const r = recetaPorId(f[cat]);
      return r ? escapar(nombreReceta(r)) : t("recetaBorrada");
    });
    return '<div class="favorito"><div><strong>' + nombres.join(" + ") + '</strong>' +
      '<p class="hint">' + t("guardadoEl") + escapar(f.fecha || "") + "</p></div>" +
      '<div class="row"><button class="btn" type="button" data-fav-cargar="' + i + '">' + t("cargar") + "</button>" +
      '<button class="btn" type="button" data-fav-borrar="' + i + '">' + t("borrar") + "</button></div></div>";
  }).join("");
}

function guardarFavorito() {
  const copia = { entrante: actual.entrante, principal: actual.principal, postre: actual.postre,
    fecha: new Date().toLocaleDateString(idioma === "en" ? "en-US" : "es") };
  const ya = favoritos.some(function (f) {
    return f.entrante === copia.entrante && f.principal === copia.principal && f.postre === copia.postre;
  });
  animar($("#btn-favorito"), "corazon-pop", 600);
  if (ya) { aviso("#menu-aviso", t("favYa")); mostrarToast(t("favYa")); return; }
  favoritos.unshift(copia);
  guardar("ctm_favoritos", favoritos);
  pintarFavoritos();
  aviso("#menu-aviso", t("favGuardado"));
  mostrarToast(t("favGuardado"));
}

/* ---------- Receta y modo cocina ---------- */
let wakeLock = null;
async function pedirWakeLock() {
  try {
    if ("wakeLock" in navigator) {
      wakeLock = await navigator.wakeLock.request("screen");
    }
  } catch (e) { wakeLock = null; /* degradación elegante: la pantalla puede apagarse */ }
}
function soltarWakeLock() {
  if (wakeLock) { try { wakeLock.release(); } catch (e) {} wakeLock = null; }
}
document.addEventListener("visibilitychange", function () {
  if (document.visibilityState === "visible" && modoCocinaActivo) pedirWakeLock();
});

let modoCocinaActivo = false;
let cocina = null; // {receta, paso}

function abrirOverlay(html) {
  const overlay = $("#overlay");
  const estabaOculto = overlay.hidden;
  overlay.classList.remove("overlay-sale");
  const card = overlay.querySelector(".overlay-card");
  if (card) card.classList.remove("hoja-sale");
  $("#overlay-contenido").innerHTML = html;
  overlay.hidden = false;
  document.body.style.overflow = "hidden";
  if (estabaOculto) {
    animar(card, "hoja-entra", 460);
  } else {
    animar($("#overlay-contenido"), "contenido-entra", 400);
  }
}
let cerrandoOverlay = false;
function cerrarOverlay() {
  const overlay = $("#overlay");
  if (overlay.hidden || cerrandoOverlay) return;
  modoCocinaActivo = false;
  cocina = null;
  soltarWakeLock();
  const terminar = function () {
    overlay.hidden = true;
    overlay.classList.remove("overlay-sale");
    const card = overlay.querySelector(".overlay-card");
    if (card) card.classList.remove("hoja-sale");
    document.body.style.overflow = "";
    cerrandoOverlay = false;
  };
  if (movimientoReducido) { terminar(); return; }
  cerrandoOverlay = true;
  overlay.classList.add("overlay-sale");
  const card = overlay.querySelector(".overlay-card");
  if (card) card.classList.add("hoja-sale");
  setTimeout(terminar, 235);
}

function verReceta(cat) {
  const r = recetaPorId(actual[cat]);
  if (!r) return;
  abrirOverlay(
    "<p class='tarjeta-cat'>" + CATEGORIAS[cat].icono + " " + nombreCategoria(cat) + "</p>" +
    "<h2 id='overlay-titulo'>" + escapar(nombreReceta(r)) + "</h2>" +
    "<p class='tarjeta-meta'>⏱️ " + r.tiempo + " " + t("min") + " · 🍽️ " + r.porciones + " " + t("porciones") + " · " + escapar(dificultadTexto(r.dificultad)) + "</p>" +
    "<h3>" + t("ingredientes") + "</h3><ul class='ingredientes'>" +
      listaIngredientesHTML(r, cat, "receta") + "</ul>" +
    "<h3>" + t("preparacion") + "</h3><ol class='pasos'>" +
      pasosReceta(r).map(function (p) { return "<li>" + escapar(p) + "</li>"; }).join("") + "</ol>" +
    "<button class='btn btn-big btn-primary' type='button' id='btn-cocinar-desde-receta'>" + t("cocinarPaso") + "</button>"
  );
  $("#btn-cocinar-desde-receta").addEventListener("click", function () { cocinar(cat); });
}

function cocinar(cat) {
  const r = recetaPorId(actual[cat]);
  if (!r) return;
  cocina = { receta: r, paso: 0, categoria: cat };
  modoCocinaActivo = true;
  pedirWakeLock();
  pintarPaso();
}

function pintarPaso(direccion) {
  const r = cocina.receta;
  const pasos = pasosReceta(r);
  const total = pasos.length;
  const paso = cocina.paso;
  const esUltimo = paso === total - 1;
  abrirOverlay(
    "<p class='tarjeta-cat'>" + t("modoCocina") + escapar(nombreReceta(r)) + "</p>" +
    "<h2 id='overlay-titulo'>" + t("pasoDe")(paso + 1, total) + "</h2>" +
    "<div class='progreso'><div style='width:" + Math.round(((paso + 1) / total) * 100) + "%'></div></div>" +
    "<p class='paso-grande'>" + escapar(pasos[paso]) + "</p>" +
    "<details class='ingredientes-cocina' open><summary>" + t("verIngredientes") + "</summary><ul class='ingredientes'>" +
      listaIngredientesHTML(r, cocina.categoria, "cocina") + "</ul></details>" +
    "<div class='cocina-nav'>" +
      "<button class='btn btn-big' type='button' id='paso-anterior' " + (paso === 0 ? "disabled" : "") + ">" + t("anterior") + "</button>" +
      (esUltimo
        ? "<button class='btn btn-big btn-primary' type='button' id='paso-fin'>" + t("listo") + "</button>"
        : "<button class='btn btn-big btn-primary' type='button' id='paso-siguiente'>" + t("siguiente") + "</button>") +
    "</div>" +
    "<p class='hint'>" + t("pantallaHint") + "</p>"
  );
  const ant = $("#paso-anterior");
  if (direccion) animar(document.querySelector(".paso-grande"), direccion > 0 ? "paso-der" : "paso-izq", 420);
  if (ant) ant.addEventListener("click", function () { cocina.paso--; pintarPaso(-1); });
  const sig = $("#paso-siguiente");
  if (sig) sig.addEventListener("click", function () { cocina.paso++; pintarPaso(1); });
  const fin = $("#paso-fin");
  if (fin) fin.addEventListener("click", cerrarOverlay);
}

/* ---------- Recetas propias ---------- */
function pintarEtiquetasForm() {
  $("#form-etiquetas").innerHTML = Object.keys(ETIQUETAS).map(function (clave) {
    return '<label class="chip chip-check"><input type="checkbox" name="etiqueta" value="' + clave + '">' + etiquetaTexto(clave) + "</label>";
  }).join("");
}

function pintarMisRecetas() {
  const cont = $("#mis-recetas");
  if (!recetasPropias.length) { cont.innerHTML = ""; return; }
  cont.innerHTML = "<h3>" + t("recetasCasa") + "</h3>" + recetasPropias.map(function (r) {
    return '<div class="favorito"><div><strong>' + escapar(r.nombre) + '</strong>' +
      '<p class="hint">' + nombreCategoria(r.categoria) + " · " + r.tiempo + " " + t("min") + "</p></div>" +
      '<button class="btn" type="button" data-propia-borrar="' + r.id + '">' + t("borrar") + "</button></div>";
  }).join("");
}

/* ---------- Inicio ---------- */
function menuInicial() {
  if (actual && recetaPorId(actual.entrante) && recetaPorId(actual.principal) && recetaPorId(actual.postre)) return;
  actual = {
    entrante: alAzar(pool("entrante")).id,
    principal: alAzar(pool("principal")).id,
    postre: alAzar(pool("postre")).id
  };
}

function iniciarIntro() {
  const intro = $("#intro");
  if (!intro || intro.style.display === "none") return;
  const frase = $("#intro-frase");
  const saltar = $("#intro-saltar");
  if (frase) frase.textContent = t("introFrase");
  if (saltar) saltar.textContent = t("introSaltar");
  intro.querySelectorAll("[data-intro-cat]").forEach(function (el) {
    el.textContent = nombreCategoria(el.getAttribute("data-intro-cat"));
  });
  let terminada = false;
  const terminar = function () {
    if (terminada) return;
    terminada = true;
    try { sessionStorage.setItem("ctm_intro_vista", "1"); } catch (e) {}
    intro.classList.add("intro-sale");
    setTimeout(function () { intro.style.display = "none"; }, movimientoReducido ? 60 : 580);
  };
  intro.addEventListener("click", terminar);
  intro.addEventListener("keydown", function (ev) {
    if (ev.key === "Enter" || ev.key === " " || ev.key === "Escape") terminar();
  });
  setTimeout(terminar, movimientoReducido ? 900 : 3000);
}

document.addEventListener("DOMContentLoaded", function () {
  iniciarIntro();
  menuInicial();
  aplicarIdioma();
  ["es", "en"].forEach(function (l) {
    $("#lang-" + l).addEventListener("click", function () {
      if (idioma === l) return;
      idioma = l;
      guardar("ctm_idioma", idioma);
      document.body.classList.remove("idioma-cambia");
      void document.body.offsetWidth;
      document.body.classList.add("idioma-cambia");
      setTimeout(function () { document.body.classList.remove("idioma-cambia"); }, 420);
      aviso("#menu-aviso", ""); aviso("#filtro-aviso", ""); aviso("#form-aviso", "");
      aplicarIdioma();
    });
  });
  pintarFiltros();
  pintarTarjetas();
  pintarLista();
  pintarFavoritos();
  pintarEtiquetasForm();
  pintarMisRecetas();

  $("#btn-inventar").addEventListener("click", inventarMenu);
  $("#btn-inventar-hero").addEventListener("click", function () {
    inventarMenu();
    $("#tarjetas").scrollIntoView({ behavior: "smooth", block: "center" });
  });
  $("#btn-favorito").addEventListener("click", guardarFavorito);
  $("#btn-lista").addEventListener("click", function () {
    pintarLista();
    $("#seccion-lista").scrollIntoView({ behavior: "smooth" });
  });

  $("#filtros").addEventListener("click", function (ev) {
    const btn = ev.target.closest("[data-filtro]");
    if (!btn) return;
    const f = btn.getAttribute("data-filtro");
    if (filtrosActivos.has(f)) filtrosActivos.delete(f); else filtrosActivos.add(f);
    pintarFiltros();
    animar(document.querySelector('[data-filtro="' + f + '"]'), "chip-pop", 450);
    pintarTarjetas();
    const vacias = ["entrante", "principal", "postre"].filter(function (c) { return !pool(c).length; });
    aviso("#filtro-aviso", vacias.length
      ? t("ojoFiltros")(vacias.map(function (c) { return nombreCategoria(c).toLowerCase(); }).join(", "))
      : "");
  });

  $("#tarjetas").addEventListener("click", function (ev) {
    const btn = ev.target.closest("[data-accion]");
    if (!btn) return;
    const cat = btn.getAttribute("data-cat");
    const accion = btn.getAttribute("data-accion");
    if (accion === "cambiar") cambiarTarjeta(cat);
    else if (accion === "bloquear") {
      bloqueos[cat] = !bloqueos[cat];
      pintarTarjetas();
      animar(tarjetaEl(cat), "rebote", 520);
      const btnCandado = document.querySelector('.tarjeta[data-cat="' + cat + '"] [data-accion="bloquear"]');
      animar(btnCandado, "candado-pop", 480);
    }
    else if (accion === "ver") verReceta(cat);
    else if (accion === "cocinar") cocinar(cat);
  });

  $("#lista-compras").addEventListener("change", function (ev) {
    const chk = ev.target.closest("input[type=checkbox][data-clave]");
    if (!chk) return;
    listaMarcada[chk.getAttribute("data-clave")] = chk.checked;
    guardar("ctm_lista_marcada", listaMarcada);
    const etiqueta = chk.closest(".item-lista");
    if (etiqueta) etiqueta.classList.toggle("marcado", chk.checked);
  });

  $("#btn-limpiar-lista").addEventListener("click", function () {
    listaMarcada = {};
    guardar("ctm_lista_marcada", listaMarcada);
    pintarLista();
  });

  $("#btn-copiar-lista").addEventListener("click", async function () {
    const texto = itemsLista().map(function (it) {
      return (listaMarcada[it.clave] ? "☑ " : "☐ ") + it.texto + " (" + it.plato + ")";
    }).join("\n");
    try {
      await navigator.clipboard.writeText(t("listaTitulo") + "\n" + texto);
      aviso("#menu-aviso", t("listaCopiada"));
    } catch (e) {
      aviso("#menu-aviso", t("listaNoCopiada"));
    }
  });

  $("#favoritos").addEventListener("click", function (ev) {
    const cargar = ev.target.closest("[data-fav-cargar]");
    const borrar = ev.target.closest("[data-fav-borrar]");
    if (cargar) {
      const f = favoritos[Number(cargar.getAttribute("data-fav-cargar"))];
      if (f && recetaPorId(f.entrante) && recetaPorId(f.principal) && recetaPorId(f.postre)) {
        actual = { entrante: f.entrante, principal: f.principal, postre: f.postre };
        pintarTarjetas(); pintarLista();
        ["entrante", "principal", "postre"].forEach(function (c, i) {
          const el = tarjetaEl(c);
          if (el) { el.style.animationDelay = (i * 90) + "ms"; animar(el, "pop-entra", 750);
            setTimeout(function () { el.style.animationDelay = ""; }, 770); }
        });
        $("#tarjetas").scrollIntoView({ behavior: "smooth", block: "center" });
      } else {
        aviso("#menu-aviso", t("favSinReceta"));
      }
    }
    if (borrar) {
      favoritos.splice(Number(borrar.getAttribute("data-fav-borrar")), 1);
      guardar("ctm_favoritos", favoritos);
      pintarFavoritos();
    }
  });

  $("#form-receta").addEventListener("submit", function (ev) {
    ev.preventDefault();
    const datos = new FormData(ev.target);
    const lineas = function (campo) {
      return String(datos.get(campo) || "").split("\n").map(function (s) { return s.trim(); }).filter(Boolean);
    };
    const ingredientes = lineas("ingredientes");
    const pasos = lineas("pasos");
    if (!ingredientes.length || !pasos.length) {
      aviso("#form-aviso", t("formFalta"));
      return;
    }
    const nueva = {
      id: "propia-" + Date.now(),
      categoria: String(datos.get("categoria")),
      nombre: String(datos.get("nombre")).trim(),
      tiempo: Math.max(1, Number(datos.get("tiempo")) || 30),
      porciones: Math.max(1, Number(datos.get("porciones")) || 4),
      dificultad: String(datos.get("dificultad")),
      etiquetas: datos.getAll("etiqueta").map(String),
      ingredientes: ingredientes,
      pasos: pasos,
      propia: true
    };
    recetasPropias.push(nueva);
    guardar("ctm_recetas_propias", recetasPropias);
    pintarMisRecetas();
    pintarTarjetas();
    ev.target.reset();
    aviso("#form-aviso", t("formOk")(nueva.nombre));
  });

  $("#mis-recetas").addEventListener("click", function (ev) {
    const btn = ev.target.closest("[data-propia-borrar]");
    if (!btn) return;
    const id = btn.getAttribute("data-propia-borrar");
    recetasPropias = recetasPropias.filter(function (r) { return r.id !== id; });
    guardar("ctm_recetas_propias", recetasPropias);
    // Si el menú actual usaba esa receta, se reemplaza por una del catálogo.
    ["entrante", "principal", "postre"].forEach(function (cat) {
      if (!recetaPorId(actual[cat])) {
        const p = todasLasRecetas().filter(function (r) { return r.categoria === cat; });
        actual[cat] = alAzar(p).id;
      }
    });
    pintarMisRecetas(); pintarTarjetas(); pintarLista();
  });

  $("#overlay-contenido").addEventListener("click", function (ev) {
    const sust = ev.target.closest("[data-sustituir]");
    const rev = ev.target.closest("[data-revertir]");
    const opc = ev.target.closest("[data-opcion]");
    const vol = ev.target.closest("[data-volver-receta]");
    if (sust) verSustituciones(sust.getAttribute("data-cat"), Number(sust.getAttribute("data-sustituir")), sust.getAttribute("data-volver"));
    else if (rev) revertirReemplazo(rev.getAttribute("data-cat"), Number(rev.getAttribute("data-revertir")), rev.getAttribute("data-volver"));
    else if (opc) aplicarReemplazo(opc.getAttribute("data-cat"), Number(opc.getAttribute("data-idx")), opc.getAttribute("data-sustitucion"), Number(opc.getAttribute("data-opcion")), opc.getAttribute("data-volver"));
    else if (vol) { if (vol.getAttribute("data-volver-receta") === "cocina") pintarPaso(); else verReceta(vol.getAttribute("data-cat")); }
  });

  $("#btn-no-tengo").addEventListener("click", buscarNoTengo);
  $("#no-tengo-input").addEventListener("keydown", function (ev) {
    if (ev.key === "Enter") { ev.preventDefault(); buscarNoTengo(); }
  });
  $("#no-tengo-resultados").addEventListener("click", function (ev) {
    const btn = ev.target.closest("[data-usar-receta]");
    if (!btn) return;
    const r = recetaPorId(btn.getAttribute("data-usar-receta"));
    if (!r) return;
    actual[r.categoria] = r.id;
    pintarTarjetas(); pintarLista();
    animar(tarjetaEl(r.categoria), "flip-entra", 460);
    $("#tarjetas").scrollIntoView({ behavior: "smooth", block: "center" });
  });

  $("#overlay-cerrar").addEventListener("click", cerrarOverlay);
  $("#overlay").addEventListener("click", function (ev) {
    if (ev.target === ev.currentTarget) cerrarOverlay();
  });
  document.addEventListener("keydown", function (ev) {
    if (ev.key === "Escape" && !$("#overlay").hidden) cerrarOverlay();
  });

  if ("serviceWorker" in navigator) {
    navigator.serviceWorker.register("sw.js").catch(function () { /* sin offline, la app igual funciona */ });
  }
});
