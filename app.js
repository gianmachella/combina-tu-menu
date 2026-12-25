"use strict";

/* Combina tu Menú v5 — módulos aparte: Hoy / Mi semana / Recetas / Compras.
   Enfoque total en plato principal para almuerzo y cena.
   Datos en localStorage del dispositivo. */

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
function escapar(s) {
  return String(s).replace(/[&<>"']/g, function (c) {
    return { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c];
  });
}
function alAzar(lista) { return lista[Math.floor(Math.random() * lista.length)]; }
function aviso(id, texto) {
  const el = $(id);
  if (el) el.textContent = texto || "";
}
const movimientoReducido = window.matchMedia &&
  window.matchMedia("(prefers-reduced-motion: reduce)").matches;
function animar(el, clase, duracion) {
  if (!el || movimientoReducido) return;
  el.classList.remove(clase);
  void el.offsetWidth;
  el.classList.add(clase);
  setTimeout(function () { el.classList.remove(clase); }, duracion || 600);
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
  }, 2600);
}

/* ---------- Idioma ES/EN ---------- */
let idioma = leer("ctm_idioma", "es");
if (idioma !== "en") idioma = "es";

const I18N = {
  es: {
    titulo: "Combina tu Menú — ¿Qué cocinamos hoy?",
    eyebrow: "🍽️ Almuerzo y cena sin pensar",
    heroSub: "Un solo plato principal, simple y fácil, para resolver el almuerzo o la cena. Pide una idea, planifica tu semana y compra todo en un solo lugar.",
    conteo: function (n) { return n + " platos principales simples para no pensar qué cocinar"; },
    tabHoy: "☀️ Hoy", tabSemana: "📅 Mi semana", tabRecetas: "📖 Recetas", tabCompras: "🛒 Compras",
    hoyTitle: "¿Qué cocinamos?",
    almuerzo: "☀️ Almuerzo", cena: "🌙 Cena",
    mealAlmuerzo: "Almuerzo", mealCena: "Cena", mealAmbos: "Almuerzo y cena",
    filtersTitle: "¿Cómo lo quieres?", baseTitle: "¿Con qué lo hacemos?",
    dameIdea: "🎲 Dame una idea", otraIdea: "🔀 Otra idea",
    ideaPara: function (comida) { return "Idea para el " + comida; },
    sinIdeas: "Con esos filtros no queda ningún plato. Quita un filtro y prueba de nuevo.",
    ideasDisponibles: function (n) { return n + " platos posibles con esos filtros"; },
    verReceta: "📖 Ver receta", cocinar: "👩‍🍳 Cocinar",
    favorito: "⭐ Favorito", esFavorito: "⭐ En favoritos",
    agregarSemana: "📅 Agregar a mi semana",
    deLaCasa: "De la casa", min: "min", porciones: "porciones",
    favGuardado: "Plato guardado en favoritos ⭐", favQuitado: "Plato quitado de favoritos",
    weekTitle: "📅 Mi semana",
    weekHint: "Planifica almuerzo y cena de lunes a domingo: 14 comidas resueltas. Cuando esté todo cargado, tu lista de compras sale en la pestaña Compras, para un solo lugar tipo Walmart.",
    weekPrev: "⬅️ Semana anterior", weekNext: "Semana siguiente ➡️", weekToday: "Esta semana",
    weekServings: "Porciones por comida",
    completeWeek: "✨ Completar mi semana", goShopping: "🛒 Ver lista de compras",
    clearWeek: "🧹 Limpiar semana", goWeek: "📅 Ir a Mi semana",
    weekLocalNote: "Tu plan, las porciones y los marcados se guardan en este iPad o navegador, semana por semana. Por ahora no se sincronizan entre dispositivos.",
    weekProgress: function (a, b) { return a + " de " + b + " comidas cargadas"; },
    weekComplete: "🎉 Semana completa: almuerzo y cena resueltos. Tu lista está en Compras.",
    dayEmpty: "Sin planificar todavía",
    inventDay: "🎲 Inventar", chooseRecipe: "📋 Elegir", removeDish: "✕ Quitar",
    lockSlot: "🔓 Bloquear", slotLocked: "🔒 Bloqueado",
    chooseFor: "Elige para", fromFavorites: "De tus favoritos", fromHome: "Recetas de la casa",
    fromCatalog: "Del catálogo", noFavsDish: "Todavía no tienes platos favoritos. Marca ⭐ en los que te gusten.",
    buscarEnListaPh: "Buscar plato…",
    addToWeekTitle: "Agregar a mi semana",
    addToWeekHint: "Elige el día y si va de almuerzo o de cena.",
    dishSent: function (dia, comida) { return "Plato agregado al " + comida + " del " + dia + " 📅"; },
    weekFilled: "Semana completada sin repetir platos ✨",
    weekAlreadyFull: "Tu semana ya está completa 🎉",
    confirmClearWeek: "¿Limpiar toda esta semana? Se borra el plan, los marcados y los «ya lo tengo» de esta semana.",
    weekCleared: "Semana limpiada. A planificar de nuevo 📅",
    shoppingTitle: "🛒 Compras de la semana",
    weekListTitle: "🛒 Lista de la semana — un solo lugar (Walmart)",
    weekListPartial: function (n) { return "⚠️ Lista parcial: todavía faltan " + n + " comida(s) por planificar en Mi semana, así que esta lista no está completa."; },
    weekListHint: "Todo sumado y sin duplicados, agrupado por departamentos en orden de recorrido. Marca lo que ya echaste en el carrito o lo que ya tienes en casa. Es una lista para comprar en un solo Walmart: no confirma precios ni disponibilidad en vivo.",
    haveAtHome: "🏠 Ya lo tengo", bought: "Comprado",
    walmartSearch: "Buscar en Walmart", searchTerm: "Buscar en Walmart:",
    copyWeekList: "📋 Copiar lista", shareWeekList: "📤 Compartir", printWeekList: "🖨️ Imprimir",
    weekListCopied: "Lista de la semana copiada 📋",
    weekListEmpty: "Planifica al menos una comida en Mi semana y aquí aparece tu lista.",
    servingsFor: function (n) { return "Cantidades calculadas para " + n + " porciones por comida."; },
    unscaledNote: "Los renglones marcados con «revisar» no traen cantidad exacta en la receta (al gusto, para servir o según la caja), así que no se pudieron escalar con precisión: revísalos en casa antes de comprar.",
    reviewQty: "revisar cantidad", toTaste: "al gusto / para servir",
    optionalIng: "opcional", forRecipes: "Para:",
    deptProduce: "🥬 Frutas y verduras", deptMeat: "🥩 Carnes y pescados",
    deptDairy: "🧀 Lácteos y huevos", deptBakery: "🍞 Panadería",
    deptPantry: "🥫 Despensa", deptFrozen: "🧊 Congelados", deptOther: "🧺 Otros",
    weekOf: "Semana del", people: "personas",
    listHeader: function (rango, n) { return "Lista de compras de la semana (" + rango + ") — " + n + " porciones por comida — un solo lugar: Walmart"; },
    recetasTitle: "📖 Recetas de plato principal",
    recetasHint: "Todas simples y fáciles, para almuerzo o cena. Busca, filtra y toca una para verla, cocinarla o mandarla a tu semana.",
    buscarPh: "Buscar: pollo, pasta, empanada…",
    recetasConteo: function (n, total) { return "Mostrando " + n + " de " + total + " platos principales"; },
    sinResultados: "Ningún plato coincide con esa búsqueda y esos filtros. Quita un filtro o prueba otra palabra.",
    soloFavoritos: "⭐ Favoritos", soloCasa: "👩‍🍳 De la casa",
    todasBases: "🍽️ Todo",
    noTengoTitle: "🚫 No tengo esto",
    noTengoHint: "Escribe el ingrediente que te falta y te proponemos reemplazos simples o platos que no lo usan.",
    noTengoPh: "Ej.: leche, pollo, queso…", buscar: "Buscar opciones",
    sustitucionesPara: "Reemplazos simples para", recetasSin: "Platos que no lo usan",
    usarEnHoy: "Usar como idea de hoy", escribeIngrediente: "Escribe un ingrediente primero.",
    sinOpciones: "No tenemos reemplazo registrado para eso, pero mira los platos que no lo usan.",
    ningunaSin: "Todos los platos del catálogo lo usan de alguna forma. Prueba con un reemplazo.",
    addTitle: "👩‍🍳 Agrega tu receta",
    addHint: "Las recetas de la casa entran como plato principal igual que las demás. Quedan guardadas en este iPad o navegador, en el idioma en que las escribas.",
    fName: "Nombre de la receta", fNamePh: "Ej.: Pollo de la abuela",
    fMeal: "¿Para cuándo?", fBase: "Base del plato",
    fTime: "Tiempo (minutos)", fServings: "Porciones", fDifficulty: "Dificultad",
    diffEasy: "Fácil", diffMedium: "Media", diffHard: "Avanzada", fTags: "Etiquetas",
    fIngredients: "Ingredientes (uno por línea, con cantidad)",
    fIngredientsPh: "2 tazas de arroz\n1 cucharadita de sal",
    fSteps: "Pasos (uno por línea)", fStepsPh: "Lava el arroz.\nCocina a fuego bajo 18 minutos.",
    fSave: "➕ Guardar mi receta",
    recetasCasa: "Recetas de la casa", borrar: "Borrar",
    formFalta: "Escribe al menos un ingrediente y un paso, uno por línea.",
    formOk: function (n) { return "¡Guardada! «" + n + "» ya puede salir como idea 🎉"; },
    ingredientes: "Ingredientes", preparacion: "Preparación",
    cocinarPaso: "👩‍🍳 Cocinar paso a paso", modoCocina: "👩‍🍳 Modo cocina · ",
    pasoDe: function (a, b) { return "Paso " + a + " de " + b; },
    verIngredientes: "Ver ingredientes", anterior: "⬅️ Anterior", siguiente: "Siguiente ➡️",
    listo: "🎉 ¡Listo, a comer!",
    pantallaHint: "Mientras cocinas intentamos mantener la pantalla encendida. Si tu iPad no lo permite, toca la pantalla de vez en cuando.",
    listaNoCopiada: "No se pudo copiar automáticamente en este navegador.",
    cerrar: "Cerrar",
    reemplazar: "🔁 Reemplazar", noTengoBtn: "🚫 No tengo esto",
    volverOriginal: "↩️ Volver al original", mismaCantidadQue: "misma cantidad que",
    opcionesPara: "Opciones para", usarEste: "Usar este", volver: "⬅️ Volver",
    notaSustitucion: "Al elegir, la receta, el modo cocina y la lista de compras se actualizan. Puedes revertirlo cuando quieras.",
    introFrase: "¿Qué cocinamos hoy?", introSaltar: "Toca para saltar",
    introAlmuerzo: "Almuerzo", introCena: "Cena", introSinPensar: "Sin pensar",
    plansTitle: "Planes", plansBadge: "propuesta", planFree: "Prueba gratis",
    planFree1: "Ideas de almuerzo y cena sin pensar",
    planFree2: "Catálogo grande de platos principales simples",
    planFree3: "Plan semanal y lista de compras para Walmart", planSoon: "Próximamente",
    planPrem1: "Colecciones nuevas cada mes", planPrem2: "Compra en un toque en tu supermercado",
    planPrem3: "Sincronización entre dispositivos",
    plansHint: "Esto es una propuesta de planes para validar la idea: hoy no se cobra nada ni se pide tarjeta.",
    installTitle: "📲 Instalar en el iPad",
    install1: "Abre esta página en Safari en el iPad.",
    install2: "Toca Compartir (el cuadro con la flecha hacia arriba).",
    install3: "Toca «Añadir a pantalla de inicio» y confirma. Queda como una app, con su icono, y funciona sin internet después de la primera carga.",
    localNote: "Tus favoritos, tu semana y tus recetas propias se guardan en este iPad o navegador (localStorage). Por ahora no se sincronizan entre dispositivos: lo que guardes en el iPad no aparece solo en el teléfono.",
    footer1: "Combina tu Menú — recetas originales hechas para cocinar en familia.",
    footer2: "Nombre comercial de trabajo: debe validarse (marca y dominio) antes de vender el producto."
  },
  en: {
    titulo: "Combina tu Menú — What's for lunch or dinner?",
    eyebrow: "🍽️ Lunch and dinner, no thinking",
    heroSub: "One simple, easy main dish to solve lunch or dinner. Ask for an idea, plan your week and buy everything in one place.",
    conteo: function (n) { return n + " simple main dishes so you never have to think about what to cook"; },
    tabHoy: "☀️ Today", tabSemana: "📅 My Week", tabRecetas: "📖 Recipes", tabCompras: "🛒 Shopping",
    hoyTitle: "What are we cooking?",
    almuerzo: "☀️ Lunch", cena: "🌙 Dinner",
    mealAlmuerzo: "Lunch", mealCena: "Dinner", mealAmbos: "Lunch and dinner",
    filtersTitle: "How do you want it?", baseTitle: "What should we make it with?",
    dameIdea: "🎲 Give me an idea", otraIdea: "🔀 Another idea",
    ideaPara: function (comida) { return "Idea for " + comida; },
    sinIdeas: "No dishes match those filters. Remove a filter and try again.",
    ideasDisponibles: function (n) { return n + " possible dishes with those filters"; },
    verReceta: "📖 View recipe", cocinar: "👩‍🍳 Cook",
    favorito: "⭐ Favorite", esFavorito: "⭐ In favorites",
    agregarSemana: "📅 Add to my week",
    deLaCasa: "Family recipe", min: "min", porciones: "servings",
    favGuardado: "Dish saved to favorites ⭐", favQuitado: "Dish removed from favorites",
    weekTitle: "📅 My Week",
    weekHint: "Plan lunch and dinner Monday through Sunday: 14 meals solved. Once everything is loaded, your shopping list shows up in the Shopping tab, for a single store like Walmart.",
    weekPrev: "⬅️ Previous week", weekNext: "Next week ➡️", weekToday: "This week",
    weekServings: "Servings per meal",
    completeWeek: "✨ Complete my week", goShopping: "🛒 See shopping list",
    clearWeek: "🧹 Clear week", goWeek: "📅 Go to My Week",
    weekLocalNote: "Your plan, servings and checkmarks are saved in this iPad or browser, week by week. For now they do not sync across devices.",
    weekProgress: function (a, b) { return a + " of " + b + " meals loaded"; },
    weekComplete: "🎉 Week complete: lunch and dinner solved. Your list is in Shopping.",
    dayEmpty: "Not planned yet",
    inventDay: "🎲 Invent", chooseRecipe: "📋 Choose", removeDish: "✕ Remove",
    lockSlot: "🔓 Lock", slotLocked: "🔒 Locked",
    chooseFor: "Choose for", fromFavorites: "From your favorites", fromHome: "Family recipes",
    fromCatalog: "From the catalog", noFavsDish: "You don't have favorite dishes yet. Tap ⭐ on the ones you like.",
    buscarEnListaPh: "Search dishes…",
    addToWeekTitle: "Add to my week",
    addToWeekHint: "Pick the day and whether it's for lunch or dinner.",
    dishSent: function (dia, comida) { return "Dish added to " + comida + " on " + dia + " 📅"; },
    weekFilled: "Week completed with no repeated dishes ✨",
    weekAlreadyFull: "Your week is already complete 🎉",
    confirmClearWeek: "Clear this whole week? The plan, checkmarks and “already have it” marks for this week will be deleted.",
    weekCleared: "Week cleared. Time to plan again 📅",
    shoppingTitle: "🛒 Weekly shopping",
    weekListTitle: "🛒 Weekly list — one store (Walmart)",
    weekListPartial: function (n) { return "⚠️ Partial list: " + n + " meal(s) are still unplanned in My Week, so this list is not complete."; },
    weekListHint: "Everything added up with no duplicates, grouped by department in store-walk order. Check off what is already in the cart or what you already have at home. This is a list for shopping at a single Walmart: it does not confirm live prices or availability.",
    haveAtHome: "🏠 Already have it", bought: "Bought",
    walmartSearch: "Search at Walmart", searchTerm: "Walmart search:",
    copyWeekList: "📋 Copy list", shareWeekList: "📤 Share", printWeekList: "🖨️ Print",
    weekListCopied: "Weekly list copied 📋",
    weekListEmpty: "Plan at least one meal in My Week and your list will show up here.",
    servingsFor: function (n) { return "Amounts calculated for " + n + " servings per meal."; },
    unscaledNote: "Items marked “check” don't have an exact amount in the recipe (to taste, for serving, or per the box), so they couldn't be scaled precisely: check them at home before shopping.",
    reviewQty: "check amount", toTaste: "to taste / for serving",
    optionalIng: "optional", forRecipes: "For:",
    deptProduce: "🥬 Produce", deptMeat: "🥩 Meat & seafood",
    deptDairy: "🧀 Dairy & eggs", deptBakery: "🍞 Bakery",
    deptPantry: "🥫 Pantry", deptFrozen: "🧊 Frozen", deptOther: "🧺 Other",
    weekOf: "Week of", people: "people",
    listHeader: function (rango, n) { return "Weekly shopping list (" + rango + ") — " + n + " servings per meal — one store: Walmart"; },
    recetasTitle: "📖 Main dish recipes",
    recetasHint: "All simple and easy, for lunch or dinner. Search, filter and tap one to view it, cook it or send it to your week.",
    buscarPh: "Search: chicken, pasta, empanada…",
    recetasConteo: function (n, total) { return "Showing " + n + " of " + total + " main dishes"; },
    sinResultados: "No dish matches that search and those filters. Remove a filter or try another word.",
    soloFavoritos: "⭐ Favorites", soloCasa: "👩‍🍳 Family recipes",
    todasBases: "🍽️ Everything",
    noTengoTitle: "🚫 I don't have this",
    noTengoHint: "Type the ingredient you're missing and we'll suggest simple replacements or dishes that don't use it.",
    noTengoPh: "E.g.: milk, chicken, cheese…", buscar: "Find options",
    sustitucionesPara: "Simple replacements for", recetasSin: "Dishes that don't use it",
    usarEnHoy: "Use as today's idea", escribeIngrediente: "Type an ingredient first.",
    sinOpciones: "We don't have a registered replacement for that, but check the dishes that don't use it.",
    ningunaSin: "Every dish in the catalog uses it somehow. Try a replacement.",
    addTitle: "👩‍🍳 Add your recipe",
    addHint: "Family recipes join as main dishes just like the rest. They are saved on this iPad or browser, in the language you write them in.",
    fName: "Recipe name", fNamePh: "E.g.: Grandma's chicken",
    fMeal: "For when?", fBase: "Dish base",
    fTime: "Time (minutes)", fServings: "Servings", fDifficulty: "Difficulty",
    diffEasy: "Easy", diffMedium: "Medium", diffHard: "Advanced", fTags: "Tags",
    fIngredients: "Ingredients (one per line, with amounts)",
    fIngredientsPh: "2 cups rice\n1 tsp salt",
    fSteps: "Steps (one per line)", fStepsPh: "Rinse the rice.\nCook on low for 18 minutes.",
    fSave: "➕ Save my recipe",
    recetasCasa: "Family recipes", borrar: "Delete",
    formFalta: "Write at least one ingredient and one step, one per line.",
    formOk: function (n) { return "Saved! “" + n + "” can now show up as an idea 🎉"; },
    ingredientes: "Ingredients", preparacion: "Directions",
    cocinarPaso: "👩‍🍳 Cook step by step", modoCocina: "👩‍🍳 Cooking mode · ",
    pasoDe: function (a, b) { return "Step " + a + " of " + b; },
    verIngredientes: "View ingredients", anterior: "⬅️ Back", siguiente: "Next ➡️",
    listo: "🎉 Done — let's eat!",
    pantallaHint: "While you cook, we try to keep the screen awake. If your iPad doesn't allow it, tap the screen now and then.",
    listaNoCopiada: "Couldn't copy automatically in this browser.",
    cerrar: "Close",
    reemplazar: "🔁 Replace", noTengoBtn: "🚫 I don't have this",
    volverOriginal: "↩️ Back to original", mismaCantidadQue: "same amount as",
    opcionesPara: "Options for", usarEste: "Use this one", volver: "⬅️ Back",
    notaSustitucion: "When you choose, the recipe, cooking mode and shopping list update. You can undo it anytime.",
    introFrase: "What's for lunch or dinner?", introSaltar: "Tap to skip",
    introAlmuerzo: "Lunch", introCena: "Dinner", introSinPensar: "No thinking",
    plansTitle: "Plans", plansBadge: "proposal", planFree: "Free trial",
    planFree1: "Lunch and dinner ideas, no thinking",
    planFree2: "Large catalog of simple main dishes",
    planFree3: "Weekly plan and Walmart shopping list", planSoon: "Coming soon",
    planPrem1: "New collections every month", planPrem2: "One-tap grocery ordering",
    planPrem3: "Sync across devices",
    plansHint: "This is a proposed plan structure to validate the idea: nothing is charged today and no card is requested.",
    installTitle: "📲 Install on iPad",
    install1: "Open this page in Safari on the iPad.",
    install2: "Tap Share (the box with the arrow pointing up).",
    install3: "Tap “Add to Home Screen” and confirm. It becomes an app with its own icon, and it works offline after the first load.",
    localNote: "Your favorites, week and own recipes are saved in this iPad or browser (localStorage). For now they do not sync across devices: what you save on the iPad won't appear on your phone by itself.",
    footer1: "Combina tu Menú — original recipes made for cooking as a family.",
    footer2: "Working trade name: it must be validated (trademark and domain) before selling the product."
  }
};

const ETIQUETAS_EN = {
  venezolano: "🇻🇪 Venezuelan", rapido: "⏱️ Quick (≤30 min)", saludable: "🥗 Healthy",
  economico: "💰 Budget-friendly", celebracion: "🎉 Celebration", ninos: "🧒 Kid-friendly"
};
const DIFICULTAD_EN = { "Fácil": "Easy", "Media": "Medium", "Avanzada": "Advanced" };
const BASES = {
  pollo: { es: "🍗 Pollo", en: "🍗 Chicken" },
  carne: { es: "🥩 Carne", en: "🥩 Beef" },
  cerdo: { es: "🐖 Cerdo", en: "🐖 Pork" },
  pasta: { es: "🍝 Pasta", en: "🍝 Pasta" },
  arroz: { es: "🍚 Arroz", en: "🍚 Rice" },
  huevos: { es: "🥚 Huevos", en: "🥚 Eggs" },
  atun: { es: "🐟 Atún/pescado", en: "🐟 Tuna/fish" },
  otro: { es: "🧀 Otros", en: "🧀 Other" }
};

function t(clave) { return I18N[idioma][clave]; }
function etiquetaTexto(clave) { return idioma === "en" ? (ETIQUETAS_EN[clave] || clave) : (ETIQUETAS[clave] || clave); }
function baseTexto(clave) { return BASES[clave] ? BASES[clave][idioma] : clave; }
function dificultadTexto(d) { return idioma === "en" ? (DIFICULTAD_EN[d] || d) : d; }
function comidaTexto(comida) {
  return comida === "almuerzo" ? t("mealAlmuerzo") : comida === "cena" ? t("mealCena") : t("mealAmbos");
}
function traduccion(r) { return (idioma === "en" && typeof RECETAS_EN !== "undefined") ? RECETAS_EN[r.id] : null; }
function nombreReceta(r) { const tr = traduccion(r); return tr ? tr[0] : r.nombre; }
function ingredientesReceta(r) { const tr = traduccion(r); return tr ? tr[1] : r.ingredientes; }
function pasosReceta(r) { const tr = traduccion(r); return tr ? tr[2] : r.pasos; }
function normalizarTexto(txt) {
  return String(txt).toLowerCase().normalize("NFD").replace(/[\u0300-\u036f]/g, "");
}

/* ---------- Estado (localStorage, compatible con v4) ---------- */
let recetasPropias = leer("ctm_recetas_propias", []);
let favoritos = leer("ctm_favoritos", []); // v4: menús {entrante,principal,postre}; v5 suma platos {principal,tipo:"plato"}
let reemplazos = leer("ctm_reemplazos", {});
let planesSemana = leer("ctm_semanas", {});
let semanaOffset = 0;
let tabActiva = "hoy";
let comidaHoy = leer("ctm_comida_hoy", "cena");
if (comidaHoy !== "almuerzo" && comidaHoy !== "cena") comidaHoy = "cena";
let ideaActual = leer("ctm_idea_hoy", { almuerzo: null, cena: null });
let historialHoy = leer("ctm_historial_hoy", { almuerzo: [], cena: [] });
let filtrosHoy = new Set();
let baseHoy = "todas";
let filtrosRecetas = new Set();
let baseRecetas = "todas";
let soloFavoritos = false;
let soloCasa = false;
let busquedaRecetas = "";
let ultimaBusquedaNoTengo = "";

function principales() {
  return RECETAS.filter(function (r) { return r.categoria === "principal"; })
    .concat(recetasPropias.filter(function (r) { return !r.categoria || r.categoria === "principal"; }));
}
function recetaPorId(id) {
  return principales().find(function (r) { return r.id === id; }) ||
    RECETAS.concat(recetasPropias).find(function (r) { return r.id === id; }) || null;
}
function comidaDe(r) { return r.comida || "ambos"; }
function baseDe(r) { return r.base || "otro"; }
function sirvePara(r, comida) { return comidaDe(r) === "ambos" || comidaDe(r) === comida; }
function cumpleEtiquetas(r, filtros) {
  for (const f of filtros) if (!r.etiquetas.includes(f)) return false;
  return true;
}
function poolPrincipal(comida, filtros, base) {
  return principales().filter(function (r) {
    return sirvePara(r, comida) && cumpleEtiquetas(r, filtros) &&
      (base === "todas" || baseDe(r) === base);
  });
}
function idsFavoritos() {
  const ids = [];
  favoritos.forEach(function (f) {
    if (f && f.principal && !ids.includes(f.principal)) ids.push(f.principal);
  });
  return ids;
}
function esFavorito(id) { return idsFavoritos().includes(id); }
function alternarFavorito(id, btn) {
  const yaPlato = favoritos.some(function (f) { return f && f.tipo === "plato" && f.principal === id; });
  if (yaPlato) {
    favoritos = favoritos.filter(function (f) { return !(f && f.tipo === "plato" && f.principal === id); });
    guardar("ctm_favoritos", favoritos);
    mostrarToast(t("favQuitado"));
  } else if (!esFavorito(id)) {
    favoritos.push({ principal: id, tipo: "plato", fecha: new Date().toISOString() });
    guardar("ctm_favoritos", favoritos);
    mostrarToast(t("favGuardado"));
  } else {
    mostrarToast(t("favGuardado"));
  }
  if (btn) animar(btn, "corazon-pop", 560);
  pintarIdea(false);
  pintarRecetas();
}

/* ---------- Sustituciones de ingredientes ---------- */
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
function ingredienteMostrado(r, idx) {
  const original = ingredientesReceta(r)[idx];
  const rep = reemplazos[r.id + "|" + idx];
  if (!rep) return original;
  const entrada = SUSTITUCIONES.find(function (e) { return e[0] === rep.sustitucion; });
  if (!entrada || !entrada[4][rep.opcion]) return original;
  const opcion = entrada[4][rep.opcion];
  const nombre = idioma === "en" ? opcion[1] : opcion[0];
  return nombre + " (" + t("mismaCantidadQue") + ": " + original + ")";
}
function ingredienteItemHTML(r, idx, volverA) {
  const original = ingredientesReceta(r)[idx];
  const mostrado = ingredienteMostrado(r, idx);
  const reemplazado = mostrado !== original;
  const entrada = sustitucionParaTexto(original);
  let acciones = "";
  if (entrada) {
    acciones = '<span class="ingrediente-acciones">' +
      '<button class="btn btn-mini" type="button" data-sustituir="' + idx + '" data-receta="' + r.id + '" data-volver="' + volverA + '">' + t("reemplazar") + "</button>" +
      '<button class="btn btn-mini" type="button" data-sustituir="' + idx + '" data-receta="' + r.id + '" data-volver="' + volverA + '">' + t("noTengoBtn") + "</button>" +
      (reemplazado ? '<button class="btn btn-mini" type="button" data-revertir="' + idx + '" data-receta="' + r.id + '" data-volver="' + volverA + '">' + t("volverOriginal") + "</button>" : "") +
      "</span>";
  }
  return '<li class="ingrediente-item' + (reemplazado ? " reemplazado" : "") + '"><span>' +
    (reemplazado ? "🔁 " : "") + escapar(mostrado) + "</span>" + acciones + "</li>";
}
function listaIngredientesHTML(r, volverA) {
  return ingredientesReceta(r).map(function (_, idx) {
    return ingredienteItemHTML(r, idx, volverA);
  }).join("");
}
function resaltarIngrediente(idx) {
  const items = document.querySelectorAll("#overlay-contenido .ingrediente-item");
  if (items[idx]) animar(items[idx], "resaltado", 1650);
}
function verSustituciones(recetaId, idx, volverA) {
  const r = recetaPorId(recetaId);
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
      '" data-idx="' + idx + '" data-receta="' + r.id + '" data-volver="' + volverA + '">' + t("usarEste") + "</button></div>";
  }).join("");
  abrirOverlay(
    "<p class='tarjeta-cat'>" + t("opcionesPara") + "</p>" +
    "<h2 id='overlay-titulo'>" + escapar(original) + "</h2>" +
    "<p class='hint'>" + t("notaSustitucion") + "</p>" + opciones +
    "<button class='btn btn-big' type='button' data-volver-receta='" + volverA + "' data-receta='" + r.id + "'>" + t("volver") + "</button>"
  );
}
function aplicarReemplazo(recetaId, idx, sustitucionId, opcionIdx, volverA) {
  reemplazos[recetaId + "|" + idx] = { sustitucion: sustitucionId, opcion: opcionIdx };
  guardar("ctm_reemplazos", reemplazos);
  if (volverA === "cocina") pintarPaso(); else verReceta(recetaId);
  resaltarIngrediente(idx);
  pintarCompras();
}
function revertirReemplazo(recetaId, idx, volverA) {
  delete reemplazos[recetaId + "|" + idx];
  guardar("ctm_reemplazos", reemplazos);
  if (volverA === "cocina") pintarPaso(); else verReceta(recetaId);
  resaltarIngrediente(idx);
  pintarCompras();
}

/* ---------- Overlay, receta y modo cocina ---------- */
let wakeLock = null;
async function pedirWakeLock() {
  try {
    if ("wakeLock" in navigator) wakeLock = await navigator.wakeLock.request("screen");
  } catch (e) { wakeLock = null; }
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
  const contenido = $("#overlay-contenido");
  contenido.innerHTML = html;
  overlay.hidden = false;
  const card = overlay.querySelector(".overlay-card");
  if (estabaOculto) {
    overlay.classList.remove("overlay-sale");
    animar(card, "hoja-entra", 420);
  } else {
    contenido.classList.remove("contenido-entra");
    void contenido.offsetWidth;
    contenido.classList.add("contenido-entra");
  }
  card.scrollTop = 0;
}
let cerrandoOverlay = false;
function cerrarOverlay() {
  const overlay = $("#overlay");
  if (overlay.hidden || cerrandoOverlay) return;
  modoCocinaActivo = false;
  soltarWakeLock();
  const terminar = function () {
    overlay.hidden = true;
    cerrandoOverlay = false;
    const card = overlay.querySelector(".overlay-card");
    if (card) card.classList.remove("hoja-sale");
    overlay.classList.remove("overlay-sale");
  };
  if (movimientoReducido) { terminar(); return; }
  cerrandoOverlay = true;
  const card = overlay.querySelector(".overlay-card");
  if (card) card.classList.add("hoja-sale");
  overlay.classList.add("overlay-sale");
  setTimeout(terminar, 250);
}
function metaRecetaHTML(r) {
  const tags = r.etiquetas.map(function (e) {
    return '<span class="tag">' + escapar(etiquetaTexto(e)) + "</span>";
  }).join("");
  return '<p class="tarjeta-meta">⏱️ ' + r.tiempo + " " + t("min") + " · 🍽️ " + r.porciones + " " +
    t("porciones") + " · " + escapar(dificultadTexto(r.dificultad)) + " · " +
    escapar(baseTexto(baseDe(r))) + " · " + escapar(comidaTexto(comidaDe(r))) +
    (r.propia ? ' · <span class="tag tag-propia">' + t("deLaCasa") + "</span>" : "") + "</p>" +
    (tags ? '<div class="tags">' + tags + "</div>" : "");
}
function accionesPlatoHTML(r) {
  const fav = esFavorito(r.id);
  return '<div class="tarjeta-acciones acciones-plato">' +
    '<button class="btn btn-primary" type="button" data-accion="cocinar" data-receta="' + r.id + '">' + t("cocinar") + "</button>" +
    '<button class="btn" type="button" data-accion="ver" data-receta="' + r.id + '">' + t("verReceta") + "</button>" +
    '<button class="btn' + (fav ? " btn-lock-on" : "") + '" type="button" data-accion="favorito" data-receta="' + r.id + '" aria-pressed="' + fav + '">' + (fav ? t("esFavorito") : t("favorito")) + "</button>" +
    '<button class="btn" type="button" data-accion="semana" data-receta="' + r.id + '">' + t("agregarSemana") + "</button>" +
    "</div>";
}
function verReceta(recetaId) {
  const r = recetaPorId(recetaId);
  if (!r) return;
  modoCocinaActivo = false;
  soltarWakeLock();
  abrirOverlay(
    "<p class='tarjeta-cat'>🍽️ " + escapar(comidaTexto(comidaDe(r))) + "</p>" +
    "<h2 id='overlay-titulo'>" + escapar(nombreReceta(r)) + "</h2>" +
    metaRecetaHTML(r) +
    "<h3>" + t("ingredientes") + "</h3><ul class='ingredientes lista-ingredientes'>" +
    listaIngredientesHTML(r, "receta") + "</ul>" +
    "<h3>" + t("preparacion") + "</h3><ol class='pasos'>" +
    pasosReceta(r).map(function (p) { return "<li>" + escapar(p) + "</li>"; }).join("") + "</ol>" +
    accionesPlatoHTML(r)
  );
}
function cocinar(recetaId) {
  const r = recetaPorId(recetaId);
  if (!r) return;
  cocina = { receta: r, paso: 0 };
  modoCocinaActivo = true;
  pedirWakeLock();
  pintarPaso(1);
}
function pintarPaso(direccion) {
  if (!cocina) return;
  const r = cocina.receta;
  const pasos = pasosReceta(r);
  const total = pasos.length;
  const paso = cocina.paso;
  const esUltimo = paso === total - 1;
  const pct = Math.round(((paso + 1) / total) * 100);
  abrirOverlay(
    "<p class='tarjeta-cat'>" + t("modoCocina") + escapar(nombreReceta(r)) + "</p>" +
    "<h2 id='overlay-titulo'>" + t("pasoDe")(paso + 1, total) + "</h2>" +
    "<div class='progreso'><div style='width:" + pct + "%'></div></div>" +
    "<p class='paso-grande" + (direccion === -1 ? " paso-izq" : direccion === 1 ? " paso-der" : "") + "'>" +
    escapar(pasos[paso]) + "</p>" +
    "<details class='ingredientes-cocina'><summary>" + t("verIngredientes") + "</summary>" +
    "<ul class='ingredientes lista-ingredientes'>" + listaIngredientesHTML(r, "cocina") + "</ul></details>" +
    "<p class='hint'>" + t("pantallaHint") + "</p>" +
    "<div class='cocina-nav'>" +
    (paso > 0 ? "<button class='btn btn-big' type='button' id='paso-anterior'>" + t("anterior") + "</button>" : "") +
    (!esUltimo
      ? "<button class='btn btn-big btn-primary' type='button' id='paso-siguiente'>" + t("siguiente") + "</button>"
      : "<button class='btn btn-big btn-primary' type='button' id='paso-fin'>" + t("listo") + "</button>") +
    "</div>"
  );
  const ant = $("#paso-anterior");
  if (ant) ant.addEventListener("click", function () { cocina.paso--; pintarPaso(-1); });
  const sig = $("#paso-siguiente");
  if (sig) sig.addEventListener("click", function () { cocina.paso++; pintarPaso(1); });
  const fin = $("#paso-fin");
  if (fin) fin.addEventListener("click", cerrarOverlay);
}

/* ---------- HOY: idea de almuerzo o cena ---------- */
function pintarChipsFiltros(contSel, filtros, base, incluirEspeciales) {
  const cont = $(contSel);
  if (!cont) return;
  let html = Object.keys(ETIQUETAS).map(function (clave) {
    const activo = filtros.has(clave);
    return '<button type="button" class="chip' + (activo ? " chip-activo" : "") +
      '" data-filtro="' + clave + '" aria-pressed="' + activo + '">' + escapar(etiquetaTexto(clave)) + "</button>";
  }).join("");
  if (incluirEspeciales) {
    html += '<button type="button" class="chip' + (soloFavoritos ? " chip-activo" : "") +
      '" data-especial="favoritos" aria-pressed="' + soloFavoritos + '">' + t("soloFavoritos") + "</button>" +
      '<button type="button" class="chip' + (soloCasa ? " chip-activo" : "") +
      '" data-especial="casa" aria-pressed="' + soloCasa + '">' + t("soloCasa") + "</button>";
  }
  cont.innerHTML = html;
}
function pintarChipsBases(contSel, base) {
  const cont = $(contSel);
  if (!cont) return;
  const claves = ["todas"].concat(Object.keys(BASES));
  cont.innerHTML = claves.map(function (clave) {
    const activo = base === clave;
    const texto = clave === "todas" ? t("todasBases") : baseTexto(clave);
    return '<button type="button" class="chip' + (activo ? " chip-activo" : "") +
      '" data-base="' + clave + '" aria-pressed="' + activo + '">' + escapar(texto) + "</button>";
  }).join("");
}
function pintarIdea(animarTarjeta) {
  ["almuerzo", "cena"].forEach(function (comida) {
    const btn = $("#comida-" + comida);
    if (btn) {
      btn.classList.toggle("comida-activa", comidaHoy === comida);
      btn.setAttribute("aria-pressed", comidaHoy === comida);
    }
  });
  pintarChipsFiltros("#filtros-hoy", filtrosHoy, baseHoy, false);
  pintarChipsBases("#bases-hoy", baseHoy);
  const pool = poolPrincipal(comidaHoy, filtrosHoy, baseHoy);
  const cont = $("#idea-hoy");
  let r = ideaActual[comidaHoy] ? recetaPorId(ideaActual[comidaHoy]) : null;
  if (r && !sirvePara(r, comidaHoy)) r = null;
  if (!r) {
    cont.innerHTML = '<div class="idea-vacia"><p class="idea-emoji" aria-hidden="true">🍽️</p>' +
      '<p class="hint">' + t("ideasDisponibles")(pool.length) + "</p></div>";
    return;
  }
  cont.innerHTML =
    '<article class="tarjeta tarjeta-idea cat-principal" id="tarjeta-idea">' +
    '<p class="tarjeta-cat">' + (comidaHoy === "almuerzo" ? "☀️ " : "🌙 ") +
    escapar(t("ideaPara")(comidaTexto(comidaHoy).toLowerCase())) + "</p>" +
    "<h3>" + escapar(nombreReceta(r)) + "</h3>" +
    metaRecetaHTML(r) +
    '<p class="hint">' + t("ideasDisponibles")(pool.length) + "</p>" +
    accionesPlatoHTML(r) +
    "</article>";
  if (animarTarjeta) animar($("#tarjeta-idea"), "flip-entra", 380);
}
function pedirIdea() {
  const pool = poolPrincipal(comidaHoy, filtrosHoy, baseHoy);
  if (!pool.length) {
    aviso("#hoy-aviso", t("sinIdeas"));
    return;
  }
  aviso("#hoy-aviso", "");
  const historial = historialHoy[comidaHoy] || [];
  let candidatas = pool.filter(function (r) { return !historial.includes(r.id); });
  if (!candidatas.length) {
    candidatas = pool.filter(function (r) { return r.id !== ideaActual[comidaHoy]; });
    historialHoy[comidaHoy] = [];
  }
  if (!candidatas.length) candidatas = pool;
  const elegida = alAzar(candidatas);
  ideaActual[comidaHoy] = elegida.id;
  historialHoy[comidaHoy] = (historialHoy[comidaHoy] || []).concat(elegida.id).slice(-8);
  guardar("ctm_idea_hoy", ideaActual);
  guardar("ctm_historial_hoy", historialHoy);
  const tarjeta = $("#tarjeta-idea");
  if (tarjeta && !movimientoReducido) {
    animar(tarjeta, "barajando", 520);
    setTimeout(function () { pintarIdea(true); }, 500);
  } else {
    pintarIdea(true);
  }
}

/* ---------- RECETAS: buscador, grid, no tengo, propias ---------- */
function recetasFiltradas() {
  const q = normalizarTexto(busquedaRecetas.trim());
  return principales().filter(function (r) {
    if (!cumpleEtiquetas(r, filtrosRecetas)) return false;
    if (baseRecetas !== "todas" && baseDe(r) !== baseRecetas) return false;
    if (soloFavoritos && !esFavorito(r.id)) return false;
    if (soloCasa && !r.propia) return false;
    if (q) {
      const textos = [r.nombre, nombreReceta(r)]
        .concat(r.ingredientes, ingredientesReceta(r)).join(" ");
      if (!normalizarTexto(textos).includes(q)) return false;
    }
    return true;
  });
}
function pintarRecetas() {
  pintarChipsFiltros("#filtros-recetas", filtrosRecetas, baseRecetas, true);
  pintarChipsBases("#bases-recetas", baseRecetas);
  const lista = recetasFiltradas();
  const conteo = $("#recetas-conteo");
  if (conteo) conteo.textContent = t("recetasConteo")(lista.length, principales().length);
  const grid = $("#recetas-grid");
  if (!grid) return;
  if (!lista.length) {
    grid.innerHTML = '<p class="hint">' + t("sinResultados") + "</p>";
    return;
  }
  grid.innerHTML = lista.map(function (r) {
    const fav = esFavorito(r.id);
    return '<article class="receta-card">' +
      '<p class="tarjeta-cat">' + escapar(baseTexto(baseDe(r))) + " · " + escapar(comidaTexto(comidaDe(r))) + "</p>" +
      "<h3>" + escapar(nombreReceta(r)) + "</h3>" +
      metaRecetaHTML(r) +
      '<div class="tarjeta-acciones">' +
      '<button class="btn btn-primary" type="button" data-accion="cocinar" data-receta="' + r.id + '">' + t("cocinar") + "</button>" +
      '<button class="btn" type="button" data-accion="ver" data-receta="' + r.id + '">' + t("verReceta") + "</button>" +
      '<button class="btn' + (fav ? " btn-lock-on" : "") + '" type="button" data-accion="favorito" data-receta="' + r.id + '" aria-pressed="' + fav + '">' + (fav ? t("esFavorito") : t("favorito")) + "</button>" +
      '<button class="btn" type="button" data-accion="semana" data-receta="' + r.id + '">' + t("agregarSemana") + "</button>" +
      "</div></article>";
  }).join("");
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
  const sinEso = principales().filter(function (r) {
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
        escapar(comidaTexto(comidaDe(r))) + " · " + r.tiempo + " " + t("min") + "</span>" +
        '<button class="btn btn-mini" type="button" data-usar-hoy="' + r.id + '">' + t("usarEnHoy") + "</button></div>";
    }).join("");
  }
  cont.innerHTML = html;
}
function pintarEtiquetasForm() {
  const cont = $("#form-etiquetas");
  if (!cont) return;
  cont.innerHTML = Object.keys(ETIQUETAS).map(function (clave) {
    return '<label class="chip chip-check"><input type="checkbox" name="etiqueta" value="' +
      clave + '"> ' + escapar(etiquetaTexto(clave)) + "</label>";
  }).join("");
  const selBase = $("#form-base");
  if (selBase) {
    const valor = selBase.value || "pollo";
    selBase.innerHTML = Object.keys(BASES).map(function (clave) {
      return '<option value="' + clave + '">' + escapar(baseTexto(clave)) + "</option>";
    }).join("");
    selBase.value = BASES[valor] ? valor : "pollo";
  }
}
function pintarMisRecetas() {
  const cont = $("#mis-recetas");
  if (!cont) return;
  const propias = recetasPropias.filter(function (r) { return !r.categoria || r.categoria === "principal"; });
  cont.innerHTML = propias.length
    ? "<h3>" + t("recetasCasa") + "</h3>" + propias.map(function (r) {
        return '<div class="receta-sin"><span><strong>' + escapar(r.nombre) + "</strong> · " +
          escapar(comidaTexto(comidaDe(r))) + " · " + r.tiempo + " " + t("min") + "</span>" +
          '<span class="ingrediente-acciones">' +
          '<button class="btn btn-mini" type="button" data-accion="ver" data-receta="' + r.id + '">' + t("verReceta") + "</button>" +
          '<button class="btn btn-mini" type="button" data-borrar-propia="' + r.id + '">' + t("borrar") + "</button>" +
          "</span></div>";
      }).join("")
    : "";
}

/* --- Ingredientes canónicos para consolidar y buscar en Walmart --- */
/* [clave, nombre ES, nombre EN, departamento, búsqueda Walmart (EN), palabras clave ES/EN] */
const DEPT_ORDEN = ["produce", "meat", "dairy", "bakery", "pantry", "frozen", "other"];
const DEPT_CLAVE = { produce: "deptProduce", meat: "deptMeat", dairy: "deptDairy",
  bakery: "deptBakery", pantry: "deptPantry", frozen: "deptFrozen", other: "deptOther" };
const CANONICOS = [
["cerdo-chuletas","Chuletas de cerdo","Pork chops","meat","pork chops",["chuletas de cerdo","pork chops"]],
["cerdo-costillas","Costillas de cerdo","Pork ribs","meat","pork ribs",["costillas de cerdo","costillas","pork ribs","ribs"]],
["cerdo-lomo","Lomo de cerdo","Pork loin","meat","pork loin",["lomo de cerdo","pork loin"]],
["pernil","Pernil / cerdo para desmenuzar","Pork shoulder","meat","pork shoulder",["pernil","pork shoulder","cerdo desmenuzado","shredded pork"]],
["cerdo","Cerdo","Pork","meat","pork",["cerdo","pork"]],
["salchichas","Salchichas","Sausages / hot dogs","meat","hot dogs",["salchichas","salchicha","sausages","hot dogs","hot dog"]],
["tocino","Tocineta / tocino","Bacon","meat","bacon",["tocineta","tocino","bacon"]],
["queso-crema","Queso crema","Cream cheese","dairy","cream cheese",["queso crema","cream cheese"]],
["crema-agria","Crema agria","Sour cream","dairy","sour cream",["crema agria","sour cream"]],
["queso-cheddar","Queso amarillo (cheddar)","Cheddar cheese","dairy","cheddar cheese",["queso amarillo","queso cheddar","cheddar"]],
["pan-sandwich","Pan de sándwich","Sandwich bread","bakery","sandwich bread",["pan de sandwich","pan de molde","sandwich bread"]],
["pan-perro","Pan de perro caliente","Hot dog buns","bakery","hot dog buns",["pan de perro caliente","hot dog buns","hot dog bun"]],
["pan-hamburguesa","Pan de hamburguesa","Burger buns","bakery","burger buns",["pan de hamburguesa","burger buns","burger bun"]],
["frijoles","Frijoles en lata","Canned beans","pantry","canned beans",["frijoles","beans"]],
["garbanzos","Garbanzos en lata","Canned chickpeas","pantry","canned chickpeas",["garbanzos","chickpeas"]],
["tomate","Tomates","Tomatoes","produce","tomatoes",["tomates","tomate","tomatoes","tomato"]],
["pimenton","Pimentón","Bell pepper","produce","bell pepper",["pimenton","bell pepper"]],
["lechuga","Lechuga","Lettuce","produce","lettuce",["lechuga","lettuce"]],
["naranja","Naranjas / jugo de naranja","Oranges / orange juice","produce","oranges",["jugo de naranja","orange juice","naranjas","naranja","oranges","orange"]],
["salsa-bbq","Salsa BBQ","BBQ sauce","pantry","bbq sauce",["salsa bbq","bbq sauce"]],
["ketchup","Kétchup","Ketchup","pantry","ketchup",["ketchup","kétchup"]],
["salsa-inglesa","Salsa inglesa","Worcestershire sauce","pantry","worcestershire sauce",["salsa inglesa","worcestershire"]],
["curry","Curry en polvo","Curry powder","pantry","curry powder",["curry"]],
["pasta-corta","Pasta corta (macarrones/penne)","Short pasta (macaroni/penne)","pantry","penne pasta",["macarrones","penne","pasta corta","macaroni","fideos","noodles"]],
["leche-condensada","Leche condensada","Sweetened condensed milk","pantry","sweetened condensed milk",["leche condensada","condensed milk"]],
["leche-evaporada","Leche evaporada","Evaporated milk","pantry","evaporated milk",["leche evaporada","evaporated milk"]],
["crema-leche","Crema de leche","Heavy cream","dairy","heavy cream",["crema de leche","heavy cream"]],
["yogur","Yogur natural","Plain yogurt","dairy","plain yogurt",["yogur","yogurt"]],
["leche","Leche","Milk","dairy","whole milk",["leche entera","whole milk","leche","milk"]],
["queso-mozzarella","Queso mozzarella","Mozzarella cheese","dairy","mozzarella cheese",["queso mozzarella","mozzarella"]],
["queso-parmesano","Queso parmesano","Parmesan cheese","dairy","parmesan cheese",["parmesano","parmesan"]],
["queso","Queso rallado","Shredded cheese","dairy","shredded cheese",["queso rallado","shredded cheese","queso fresco","queso","cheese"]],
["huevos","Huevos","Eggs","dairy","eggs",["huevos","huevo","eggs","egg"]],
["mantequilla","Mantequilla","Butter","dairy","butter",["mantequilla","butter"]],
["mayonesa","Mayonesa","Mayonnaise","pantry","mayonnaise",["mayonesa","mayonnaise","mayo"]],
["salsa-rosada","Salsa rosada (mayonesa + kétchup)","Pink sauce (mayo + ketchup)","pantry","ketchup",["salsa rosada","pink sauce"]],
["salsa-tomate","Salsa de tomate","Tomato sauce","pantry","tomato sauce",["salsa de tomate","tomato sauce"]],
["caraotas","Caraotas negras en lata","Canned black beans","pantry","canned black beans",["caraotas","black beans"]],
["atun","Atún en lata","Canned tuna","pantry","canned tuna",["atun","tuna"]],
["pina-lata","Piña en rodajas en lata","Canned pineapple rings","pantry","canned pineapple rings",["pina en rodajas","pineapple rings"]],
["mezcla-torta","Mezcla para torta","Cake mix","pantry","cake mix",["mezcla para torta","cake mix"]],
["mezcla-brownies","Mezcla para brownies","Brownie mix","pantry","brownie mix",["mezcla para brownies","brownie mix"]],
["gelatina","Gelatina de sabores","Gelatin dessert mix","pantry","gelatin dessert mix",["gelatina","gelatin"]],
["chispas","Chispas de chocolate","Chocolate chips","pantry","chocolate chips",["chispas de chocolate","chocolate chips"]],
["cacao","Cacao en polvo","Cocoa powder","pantry","cocoa powder",["cacao","cocoa"]],
["granola","Granola","Granola","pantry","granola",["granola"]],
["galletas","Galletas","Cookies","pantry","cookies",["galletas trituradas","crushed cookies","galletas","cookies"]],
["arroz","Arroz blanco","White rice","pantry","long grain white rice",["arroz","rice"]],
["lentejas","Lentejas","Lentils","pantry","dry lentils",["lentejas","lentils"]],
["harina","Harina de trigo","All-purpose flour","pantry","all-purpose flour",["harina de trigo","all-purpose flour","harina","flour"]],
["pasta","Pasta larga (espagueti)","Spaghetti","pantry","spaghetti pasta",["pasta larga","spaghetti","pasta"]],
["pan-rallado","Pan rallado","Breadcrumbs","pantry","breadcrumbs",["pan rallado","breadcrumbs"]],
["azucar-morena","Azúcar morena","Brown sugar","pantry","brown sugar",["azucar morena","brown sugar"]],
["azucar","Azúcar","Sugar","pantry","granulated sugar",["azucar","sugar"]],
["miel","Miel","Honey","pantry","honey",["miel","honey"]],
["sirope","Sirope / miel","Syrup or honey","pantry","pancake syrup",["sirope","syrup"]],
["caldo","Caldo (pollo o res)","Broth","pantry","chicken broth",["agua o caldo","caldo"]],
["caldo-pollo","Caldo de pollo","Chicken broth","pantry","chicken broth",["caldo de pollo","chicken broth"]],
["caldo-res","Caldo de res","Beef broth","pantry","beef broth",["caldo de res","beef broth"]],
["aceite-oliva","Aceite de oliva","Olive oil","pantry","olive oil",["aceite de oliva","olive oil"]],
["aceite","Aceite para cocinar/freír","Cooking oil","pantry","vegetable cooking oil",["aceite","oil"]],
["sal","Sal","Salt","pantry","salt",["sal","salt"]],
["pimienta","Pimienta","Black pepper","pantry","black pepper",["pimienta","pepper"]],
["ajo","Ajo","Garlic","produce","fresh garlic",["ajo","garlic"]],
["comino","Comino","Ground cumin","pantry","ground cumin",["comino","cumin"]],
["paprika","Paprika","Paprika","pantry","paprika spice",["paprika"]],
["canela","Canela","Cinnamon","pantry","ground cinnamon",["canela","cinnamon"]],
["vainilla","Vainilla","Vanilla extract","pantry","vanilla extract",["vainilla","vanilla"]],
["oregano","Orégano","Oregano","pantry","dried oregano",["oregano"]],
["mostaza","Mostaza","Mustard","pantry","yellow mustard",["mostaza","mustard"]],
["polvo-hornear","Polvo de hornear","Baking powder","pantry","baking powder",["polvo de hornear","baking powder"]],
["carne-molida","Carne molida","Ground beef","meat","ground beef",["carne molida","ground beef"]],
["carne-asar","Carne para mechar/asar (chuck roast)","Chuck roast","meat","chuck roast",["carne para mechar","carne para asar","chuck roast","beef for shredding","beef roast"]],
["pechuga-pollo","Pechuga de pollo","Chicken breast","meat","chicken breast",["pechuga","chicken breast"]],
["muslos-pollo","Muslos de pollo","Chicken thighs","meat","chicken thighs",["muslos de pollo","chicken thighs"]],
["pollo","Pollo","Chicken","meat","whole chicken",["pollo","chicken"]],
["salmon","Filetes de salmón","Salmon fillets","meat","salmon fillets",["salmon"]],
["pescado","Pescado blanco (tilapia)","White fish fillets (tilapia)","meat","tilapia fillets",["pescado blanco","tilapia","white fish","pescado"]],
["jamon","Jamón","Ham","meat","sliced ham",["jamon","ham"]],
["pepperoni","Pepperoni","Pepperoni","meat","pepperoni",["pepperoni"]],
["masa-empanadas","Masa para empanadas","Empanada dough discs","frozen","empanada dough discs",["masa para empanadas","empanada dough","pastelito dough"]],
["masa-galletas","Masa para galletas de chispas","Chocolate chip cookie dough","frozen","chocolate chip cookie dough",["masa para galletas de chispas de chocolate","masa para galletas","cookie dough"]],
["masa-pizza","Masa de pizza","Pizza dough","bakery","pizza dough",["masa de pizza","pizza dough"]],
["tortillas","Tortillas de harina","Flour tortillas","bakery","flour tortillas",["tortillas","tortillas de harina"]],
["pan","Pan francés / de hamburguesa","French rolls or burger buns","bakery","burger buns",["panes tipo frances","french rolls","burger buns","pan tostado","toasted bread","pan"]],
["aguacate","Aguacate","Avocado","produce","avocado",["aguacate","avocado"]],
["cebolla","Cebolla","Onion","produce","yellow onion",["cebolla","onion"]],
["papas","Papas","Potatoes","produce","potatoes",["papas","potatoes","papa"]],
["platano-verde","Plátanos verdes","Green plantains","produce","green plantains",["platanos verdes","green plantains"]],
["platano-maduro","Plátanos maduros","Ripe plantains","produce","ripe plantains",["platanos maduros","ripe plantains","tajadas"]],
["cambur","Cambur (banana)","Bananas","produce","bananas",["cambur","banana"]],
["fresas","Fresas","Strawberries","produce","strawberries",["fresas","strawberries"]],
["manzanas","Manzanas","Apples","produce","apples",["manzanas","apples"]],
["limon","Limones","Lemons","produce","lemons",["limon","lemon"]],
["auyama","Auyama / calabaza","Squash or pumpkin","produce","butternut squash",["auyama","calabaza","squash","pumpkin"]],
["yuca","Yuca (congelada sirve)","Yuca (frozen is fine)","frozen","frozen yuca cassava",["yuca"]],
["guisantes","Guisantes","Peas","frozen","frozen peas",["guisantes","peas"]],
["cilantro","Cilantro","Cilantro","produce","fresh cilantro",["cilantro"]]
];
function canonicoPara(texto) {
  const norm = normalizarTexto(texto);
  let mejor = null, mejorLargo = 0;
  CANONICOS.forEach(function (c) {
    c[5].forEach(function (clave) {
      const k = normalizarTexto(clave);
      const re = new RegExp("(^|[^a-z])" + k.replace(/[.*+?^${}()|[\]\\]/g, "\\$&") + "(e?s)?([^a-z]|$)");
      if (re.test(norm) && k.length > mejorLargo) { mejor = c; mejorLargo = k.length; }
    });
  });
  return mejor;
}

/* Parseo de cantidad: "1 1/2 tazas de X", "300 g de X", "2 huevos", "Sal al gusto" */
function parsearCantidad(texto) {
  let s = String(texto).trim();
  let opcional = false;
  if (/^opcional\s*:/i.test(s) || /\(opcional\)/i.test(s) || /\(optional\)/i.test(s)) opcional = true;
  s = s.replace(/^opcional\s*:\s*/i, "").replace(/^optional\s*:\s*/i, "");
  const jugo = s.match(/^(?:jugo de|juice of)\s+(.+)$/i);
  if (jugo) s = jugo[1];
  const m = s.match(/^(\d+)\s+(\d+)\/(\d+)\s*(.*)$/) || s.match(/^(\d+)\/(\d+)\s*(.*)$/) ||
            s.match(/^(\d+(?:[.,]\d+)?)\s*(.*)$/);
  if (!m) return { cantidad: null, unidad: null, resto: s, opcional: opcional };
  let cantidad, resto;
  if (m.length === 5) { cantidad = Number(m[1]) + Number(m[2]) / Number(m[3]); resto = m[4]; }
  else if (m.length === 4 && s.includes("/")) { cantidad = Number(m[1]) / Number(m[2]); resto = m[3]; }
  else { cantidad = Number(String(m[1]).replace(",", ".")); resto = m[2]; }
  resto = (resto || "").trim();
  const unidades = [
    [/^(tazas?|cups?)\b\s*(de\s+)?/i, "cup"],
    [/^(cucharadas?|tbsp|tablespoons?)\b\s*(de\s+)?/i, "tbsp"],
    [/^(cucharaditas?|tsp|teaspoons?)\b\s*(de\s+)?/i, "tsp"],
    [/^(kg|kilogramos?)\b\s*(de\s+)?/i, "kg"],
    [/^(g|gramos?)\b\s*(de\s+)?/i, "g"],
    [/^(lb|libras?)\b\s*(de\s+)?/i, "lb"],
    [/^(oz|onzas?)\b\s*(de\s+)?/i, "oz"],
    [/^(paquetes?|packages?)\b\s*(de\s+)?/i, "package"],
    [/^(latas?|cans?)\b\s*(de\s+)?/i, "can"],
    [/^(cajas?|boxes|box)\b\s*(de\s+)?/i, "box"],
    [/^(sobres?)\b\s*(de\s+)?/i, "box"],
    [/^(filetes?|fillets?)\b\s*(de\s+)?/i, "count"],
    [/^(ramas?|sticks?)\b\s*(de\s+)?/i, "count"]
  ];
  let unidad = "count";
  for (let i = 0; i < unidades.length; i++) {
    if (unidades[i][0].test(resto)) {
      unidad = unidades[i][1];
      resto = resto.replace(unidades[i][0], "").trim();
      break;
    }
  }
  resto = resto.replace(/^extra\s+(de\s+)?/i, "");
  return { cantidad: cantidad, unidad: unidad, resto: resto, opcional: opcional };
}
function aBase(cantidad, unidad) {
  // Devuelve {familia, valor} en tazas (volumen), gramos (peso) o unidades (conteo)
  if (unidad === "cup") return { familia: "vol", valor: cantidad };
  if (unidad === "tbsp") return { familia: "vol", valor: cantidad / 16 };
  if (unidad === "tsp") return { familia: "vol", valor: cantidad / 48 };
  if (unidad === "g") return { familia: "peso", valor: cantidad };
  if (unidad === "kg") return { familia: "peso", valor: cantidad * 1000 };
  if (unidad === "oz") return { familia: "peso", valor: cantidad * 28.35 };
  if (unidad === "lb") return { familia: "peso", valor: cantidad * 453.6 };
  return { familia: unidad, valor: cantidad }; // count, package, can, box
}
function fraccionTexto(n) {
  const entero = Math.floor(n + 1e-9);
  const frac = n - entero;
  const cuartos = Math.round(frac * 4);
  const mapa = { 0: "", 1: "1/4", 2: "1/2", 3: "3/4", 4: "" };
  let e = entero + (cuartos === 4 ? 1 : 0);
  const f = mapa[cuartos] || "";
  if (e === 0 && f) return f;
  if (f) return e + " " + f;
  return String(e === 0 ? Math.round(n * 100) / 100 : e);
}
function cantidadTexto(familia, valor) {
  if (familia === "vol") {
    if (valor >= 0.24) {
      const c = fraccionTexto(valor);
      return c + (idioma === "en" ? (c === "1" ? " cup" : " cups") : (c === "1" ? " taza" : " tazas"));
    }
    const cdas = valor * 16;
    if (cdas >= 0.9) { const c = fraccionTexto(cdas); return c + (idioma === "en" ? " tbsp" : (c === "1" ? " cucharada" : " cucharadas")); }
    const ct = fraccionTexto(valor * 48); return ct + (idioma === "en" ? " tsp" : (ct === "1" ? " cucharadita" : " cucharaditas"));
  }
  if (familia === "peso") {
    if (idioma === "en") {
      if (valor >= 453.6) return (Math.round((valor / 453.6) * 10) / 10) + " lb";
      return Math.round(valor / 28.35) + " oz";
    }
    if (valor >= 1000) return (Math.round((valor / 1000) * 100) / 100) + " kg";
    return Math.round(valor / 10) * 10 + " g";
  }
  const n = String(Math.ceil(valor - 1e-9));
  const etiquetas = {
    count: idioma === "en" ? " ct" : " uds.",
    package: idioma === "en" ? (valor > 1.01 ? " packages" : " package") : (valor > 1.01 ? " paquetes" : " paquete"),
    can: idioma === "en" ? (valor > 1.01 ? " cans" : " can") : (valor > 1.01 ? " latas" : " lata"),
    box: idioma === "en" ? (valor > 1.01 ? " boxes" : " box") : (valor > 1.01 ? " cajas" : " caja")
  };
  return n + (etiquetas[familia] || "");
}

/* Ingredientes efectivos de una receta (con reemplazos elegidos), en español
   para canonicalizar; el nombre a mostrar sale del diccionario bilingüe. */
function ingredientesEfectivos(r) {
  const salida = [];
  r.ingredientes.forEach(function (original, idx) {
    const rep = reemplazos[r.id + "|" + idx];
    const entrada = rep && typeof SUSTITUCIONES !== "undefined"
      ? SUSTITUCIONES.find(function (e) { return e[0] === rep.sustitucion; }) : null;
    if (entrada && entrada[4][rep.opcion]) {
      const opcionEs = entrada[4][rep.opcion][0];
      // Opciones compuestas: "Leche evaporada + 3/4 taza de azúcar"
      opcionEs.split(/\s+\+\s+/).forEach(function (parte) {
        const p = parsearCantidad(parte);
        if (p.cantidad !== null) {
          salida.push({ texto: parte, cantidad: p.cantidad, unidad: p.unidad, opcional: p.opcional });
        } else {
          const po = parsearCantidad(original);
          salida.push({ texto: parte, cantidad: po.cantidad, unidad: po.unidad, opcional: po.opcional });
        }
      });
    } else {
      const p = parsearCantidad(original);
      salida.push({ texto: original, cantidad: p.cantidad, unidad: p.unidad, opcional: p.opcional });
    }
  });
  return salida;
}


/* ---------- MI SEMANA (módulo aparte): almuerzo + cena, lunes a domingo ---------- */
function lunesDe(fecha) {
  const d = new Date(fecha.getFullYear(), fecha.getMonth(), fecha.getDate());
  const dia = (d.getDay() + 6) % 7; // lunes = 0
  d.setDate(d.getDate() - dia);
  return d;
}
function claveFecha(d) {
  return d.getFullYear() + "-" + String(d.getMonth() + 1).padStart(2, "0") + "-" +
    String(d.getDate()).padStart(2, "0");
}
function lunesVisible() {
  const l = lunesDe(new Date());
  l.setDate(l.getDate() + semanaOffset * 7);
  return l;
}
function slotVacio() { return { id: null, bloqueado: false }; }
function diaVacio() { return { almuerzo: slotVacio(), cena: slotVacio() }; }
function migrarDia(dia) {
  if (!dia || typeof dia !== "object") return diaVacio();
  if (dia.almuerzo && dia.cena && typeof dia.almuerzo === "object" && typeof dia.cena === "object") {
    if (typeof dia.almuerzo.bloqueado !== "boolean") dia.almuerzo.bloqueado = false;
    if (typeof dia.cena.bloqueado !== "boolean") dia.cena.bloqueado = false;
    return dia;
  }
  // v4: {entrante, principal, postre, bloqueado} -> el principal pasa a la cena.
  const nuevo = diaVacio();
  if (dia.principal) nuevo.cena.id = dia.principal;
  if (dia.bloqueado) nuevo.cena.bloqueado = true;
  if (dia.entrante || dia.postre) nuevo._legacy = { entrante: dia.entrante || null, postre: dia.postre || null };
  return nuevo;
}
function planSemana() {
  const clave = claveFecha(lunesVisible());
  if (!planesSemana[clave]) {
    planesSemana[clave] = {
      porciones: 5,
      dias: [diaVacio(), diaVacio(), diaVacio(), diaVacio(), diaVacio(), diaVacio(), diaVacio()],
      marcados: {}, tengo: {}
    };
  }
  const plan = planesSemana[clave];
  if (!Array.isArray(plan.dias) || plan.dias.length !== 7) {
    plan.dias = [diaVacio(), diaVacio(), diaVacio(), diaVacio(), diaVacio(), diaVacio(), diaVacio()];
  }
  plan.dias = plan.dias.map(migrarDia);
  if (!plan.marcados) plan.marcados = {};
  if (!plan.tengo) plan.tengo = {};
  if (!plan.porciones) plan.porciones = 5;
  return plan;
}
function guardarSemana() { guardar("ctm_semanas", planesSemana); }
function fechaDia(i) {
  const d = lunesVisible();
  d.setDate(d.getDate() + i);
  return d;
}
function nombreDia(i) {
  return fechaDia(i).toLocaleDateString(idioma === "en" ? "en-US" : "es", { weekday: "long" });
}
function fechaCorta(d) {
  return d.toLocaleDateString(idioma === "en" ? "en-US" : "es", { day: "numeric", month: "short" });
}
function comidasCargadas(plan) {
  let n = 0;
  plan.dias.forEach(function (dia) {
    ["almuerzo", "cena"].forEach(function (comida) {
      if (dia[comida].id && recetaPorId(dia[comida].id)) n++;
    });
  });
  return n;
}
function idsUsadosSemana(plan, exceptoDia, exceptoComida) {
  const usados = [];
  plan.dias.forEach(function (dia, i) {
    ["almuerzo", "cena"].forEach(function (comida) {
      if (i === exceptoDia && comida === exceptoComida) return;
      if (dia[comida].id) usados.push(dia[comida].id);
    });
  });
  return usados;
}
function slotSemanaHTML(diaIdx, comida) {
  const plan = planSemana();
  const slot = plan.dias[diaIdx][comida];
  const r = slot.id ? recetaPorId(slot.id) : null;
  let html = "<div class='semana-slot semana-slot-" + comida + (r ? " cargado" : " vacio") +
    (slot.bloqueado ? " slot-bloqueado" : "") + "'>" +
    "<p class='tarjeta-cat'>" + (comida === "almuerzo" ? "☀️ " : "🌙 ") + escapar(comidaTexto(comida)) + "</p>";
  if (r) {
    html += "<p class='semana-plato'><strong>" + escapar(nombreReceta(r)) + "</strong>" +
      " <span class='hint'>⏱️ " + r.tiempo + " " + t("min") + "</span></p>";
  } else {
    html += "<p class='semana-plato hint'>" + t("dayEmpty") + "</p>";
  }
  html += "<div class='semana-slot-acciones'>" +
    "<button class='btn btn-mini' type='button' data-semana-inventar='" + diaIdx + "' data-comida='" + comida + "'" +
    (slot.bloqueado ? " disabled" : "") + ">" + t("inventDay") + "</button>" +
    "<button class='btn btn-mini' type='button' data-semana-elegir='" + diaIdx + "' data-comida='" + comida + "'" +
    (slot.bloqueado ? " disabled" : "") + ">" + t("chooseRecipe") + "</button>" +
    (r ? "<button class='btn btn-mini' type='button' data-accion='ver' data-receta='" + r.id + "'>" + t("verReceta") + "</button>" +
      "<button class='btn btn-mini' type='button' data-semana-quitar='" + diaIdx + "' data-comida='" + comida + "'" +
      (slot.bloqueado ? " disabled" : "") + ">" + t("removeDish") + "</button>" : "") +
    "<button class='btn btn-mini" + (slot.bloqueado ? " btn-lock-on" : "") +
    "' type='button' data-semana-bloquear='" + diaIdx + "' data-comida='" + comida +
    "' aria-pressed='" + slot.bloqueado + "'>" +
    (slot.bloqueado ? t("slotLocked") : t("lockSlot")) + "</button>" +
    "</div></div>";
  return html;
}
function pintarPorciones(contSel, plan) {
  const cont = $(contSel);
  if (!cont) return;
  cont.innerHTML = [2, 4, 5, 6].map(function (n) {
    const activo = plan.porciones === n;
    return "<button type='button' class='chip" + (activo ? " chip-activo" : "") +
      "' data-porciones='" + n + "' aria-pressed='" + activo + "'>🍽️ " + n + " " + t("people") + "</button>";
  }).join("");
}
function pintarSemana() {
  const contDias = $("#semana-dias");
  if (!contDias) return;
  const plan = planSemana();
  $("#semana-rango").textContent = t("weekOf") + " " + fechaCorta(lunesVisible()) + " – " + fechaCorta(fechaDia(6));
  pintarPorciones("#semana-porciones", plan);
  const cargadas = comidasCargadas(plan);
  $("#semana-progreso-texto").textContent = t("weekProgress")(cargadas, 14) +
    (cargadas === 14 ? " · " + t("weekComplete") : "");
  $("#semana-progreso-barra").style.width = Math.round((cargadas / 14) * 100) + "%";
  const btnCompras = $("#btn-ir-compras");
  if (btnCompras) btnCompras.classList.toggle("btn-lista-lista", cargadas === 14);
  contDias.innerHTML = plan.dias.map(function (dia, i) {
    const nDia = ["almuerzo", "cena"].filter(function (c) {
      return dia[c].id && recetaPorId(dia[c].id);
    }).length;
    const hoy = claveFecha(fechaDia(i)) === claveFecha(new Date());
    return "<article class='semana-dia" + (nDia === 2 ? " dia-cargado" : " dia-falta") +
      (hoy ? " dia-hoy" : "") + "' data-dia='" + i + "'>" +
      "<div class='semana-dia-cabecera'><h3>" + escapar(nombreDia(i)) +
      " <span class='hint'>" + fechaCorta(fechaDia(i)) + "</span></h3>" +
      "<span class='semana-estado'>" + (nDia === 2 ? "✅ " + t("weekProgress")(2, 2) : "⚠️ " + t("weekProgress")(nDia, 2)) + "</span></div>" +
      slotSemanaHTML(i, "almuerzo") +
      slotSemanaHTML(i, "cena") +
      "</article>";
  }).join("");
}
function despuesDeCambiarSemana(diaIdx) {
  guardarSemana();
  pintarSemana();
  pintarCompras();
  if (diaIdx !== undefined && diaIdx !== null) {
    animar(document.querySelector(".semana-dia[data-dia='" + diaIdx + "']"), "pop-entra", 600);
  }
}
function poolParaSlot(comida, usados) {
  let p = poolPrincipal(comida, filtrosHoy, baseHoy).filter(function (r) { return !usados.includes(r.id); });
  if (!p.length) p = poolPrincipal(comida, new Set(), "todas").filter(function (r) { return !usados.includes(r.id); });
  if (!p.length) p = poolPrincipal(comida, new Set(), "todas");
  if (!p.length) p = principales();
  return p;
}
function inventarParaSlot(diaIdx, comida) {
  const plan = planSemana();
  const slot = plan.dias[diaIdx][comida];
  if (slot.bloqueado) return;
  const p = poolParaSlot(comida, idsUsadosSemana(plan, diaIdx, comida));
  let nueva = alAzar(p);
  let intentos = 0;
  while (p.length > 1 && nueva.id === slot.id && intentos < 8) { nueva = alAzar(p); intentos++; }
  slot.id = nueva.id;
  despuesDeCambiarSemana(diaIdx);
}
function elegirParaSlot(diaIdx, comida) {
  const favs = idsFavoritos().map(recetaPorId).filter(function (r) { return r && sirvePara(r, comida); });
  const propias = recetasPropias.filter(function (r) {
    return (!r.categoria || r.categoria === "principal") && sirvePara(r, comida);
  });
  const catalogo = RECETAS.filter(function (r) { return r.categoria === "principal" && sirvePara(r, comida); });
  const botonReceta = function (r) {
    return "<button class='btn semana-elegir-btn' type='button' data-semana-asignar='" + r.id +
      "' data-dia='" + diaIdx + "' data-comida='" + comida + "' data-nombre='" +
      escapar(normalizarTexto(nombreReceta(r) + " " + r.nombre)) + "'><span><strong>" + escapar(nombreReceta(r)) +
      "</strong> <span class='hint'>⏱️ " + r.tiempo + " " + t("min") + " · " +
      escapar(baseTexto(baseDe(r))) + "</span></span></button>";
  };
  abrirOverlay(
    "<p class='tarjeta-cat'>" + (comida === "almuerzo" ? "☀️ " : "🌙 ") + escapar(comidaTexto(comida)) + "</p>" +
    "<h2 id='overlay-titulo'>" + t("chooseFor") + " " + escapar(nombreDia(diaIdx)) + "</h2>" +
    "<div class='row no-tengo-row'><input id='elegir-buscar' type='search' placeholder='" +
    escapar(t("buscarEnListaPh")) + "'></div>" +
    "<h3>⭐ " + t("fromFavorites") + "</h3>" +
    (favs.length ? favs.map(botonReceta).join("") : "<p class='hint'>" + t("noFavsDish") + "</p>") +
    (propias.length ? "<h3>👩‍🍳 " + t("fromHome") + "</h3>" + propias.map(botonReceta).join("") : "") +
    "<h3>📖 " + t("fromCatalog") + "</h3>" + catalogo.map(botonReceta).join("")
  );
  const buscar = $("#elegir-buscar");
  if (buscar) buscar.addEventListener("input", function () {
    const q = normalizarTexto(buscar.value.trim());
    document.querySelectorAll("#overlay-contenido .semana-elegir-btn").forEach(function (btn) {
      btn.style.display = !q || (btn.getAttribute("data-nombre") || "").includes(q) ? "" : "none";
    });
  });
}
function completarSemana() {
  const plan = planSemana();
  if (comidasCargadas(plan) === 14) { aviso("#semana-aviso", t("weekAlreadyFull")); return; }
  plan.dias.forEach(function (dia, i) {
    ["almuerzo", "cena"].forEach(function (comida) {
      const slot = dia[comida];
      if (slot.bloqueado || (slot.id && recetaPorId(slot.id))) return;
      const p = poolParaSlot(comida, idsUsadosSemana(plan, i, comida));
      slot.id = alAzar(p).id;
    });
  });
  guardarSemana();
  pintarSemana();
  pintarCompras();
  document.querySelectorAll(".semana-dia").forEach(function (el, i) {
    el.style.animationDelay = (i * 80) + "ms";
    animar(el, "pop-entra", 700);
    setTimeout(function () { el.style.animationDelay = ""; }, 720);
  });
  aviso("#semana-aviso", t("weekFilled"));
  mostrarToast(t("weekFilled"));
}
function agregarASemana(recetaId) {
  const r = recetaPorId(recetaId);
  if (!r) return;
  const plan = planSemana();
  let html = "<p class='tarjeta-cat'>📅 " + escapar(nombreReceta(r)) + "</p>" +
    "<h2 id='overlay-titulo'>" + t("addToWeekTitle") + "</h2>" +
    "<p class='hint'>" + t("addToWeekHint") + " " + t("weekOf") + " " +
    fechaCorta(lunesVisible()) + " – " + fechaCorta(fechaDia(6)) + ".</p>";
  for (let i = 0; i < 7; i++) {
    html += "<h3 class='semana-elegir-dia'>" + escapar(nombreDia(i)) + " <span class='hint'>" +
      fechaCorta(fechaDia(i)) + "</span></h3><div class='row'>";
    ["almuerzo", "cena"].forEach(function (comida) {
      const slot = plan.dias[i][comida];
      const actual = slot.id && recetaPorId(slot.id) ? nombreReceta(recetaPorId(slot.id)) : t("dayEmpty");
      html += "<button class='btn semana-elegir-btn semana-elegir-mitad' type='button' data-semana-enviar='" +
        recetaId + "' data-dia='" + i + "' data-comida='" + comida + "'" +
        (slot.bloqueado ? " disabled" : "") + "><span><strong>" +
        (comida === "almuerzo" ? "☀️ " : "🌙 ") + escapar(comidaTexto(comida)) + "</strong>" +
        " <span class='hint'>" + escapar(actual) + (slot.bloqueado ? " · " + t("slotLocked") : "") +
        "</span></span></button>";
    });
    html += "</div>";
  }
  abrirOverlay(html);
}

/* ---------- COMPRAS: lista consolidada para un solo Walmart ---------- */
function ingredientesEfectivos(r) {
  const salida = [];
  r.ingredientes.forEach(function (original, idx) {
    const rep = reemplazos[r.id + "|" + idx];
    const entrada = rep && typeof SUSTITUCIONES !== "undefined"
      ? SUSTITUCIONES.find(function (e) { return e[0] === rep.sustitucion; }) : null;
    if (entrada && entrada[4][rep.opcion]) {
      const opcionEs = entrada[4][rep.opcion][0];
      opcionEs.split(/\s+\+\s+/).forEach(function (parte) {
        const p = parsearCantidad(parte);
        if (p.cantidad !== null) {
          salida.push({ texto: parte, cantidad: p.cantidad, unidad: p.unidad, opcional: p.opcional });
        } else {
          const po = parsearCantidad(original);
          salida.push({ texto: parte, cantidad: po.cantidad, unidad: po.unidad, opcional: po.opcional });
        }
      });
    } else {
      const p = parsearCantidad(original);
      salida.push({ texto: original, cantidad: p.cantidad, unidad: p.unidad, opcional: p.opcional });
    }
  });
  return salida;
}
function construirListaSemana(plan) {
  const mapa = {};
  let haySinEscalar = false;
  const agregar = function (clave, nombreEs, nombreEn, dept, busqueda, familia, valor, sinEscalar, opcional, plato) {
    if (!mapa[clave]) {
      mapa[clave] = { clave: clave, es: nombreEs, en: nombreEn, dept: dept, busqueda: busqueda,
        partes: {}, sinEscalar: false, opcional: true, platos: [] };
    }
    const it = mapa[clave];
    if (familia && valor !== null && valor !== undefined) {
      it.partes[familia] = (it.partes[familia] || 0) + valor;
    }
    if (sinEscalar) { it.sinEscalar = true; haySinEscalar = true; }
    if (!opcional) it.opcional = false;
    if (plato && !it.platos.includes(plato)) it.platos.push(plato);
  };
  plan.dias.forEach(function (dia) {
    ["almuerzo", "cena"].forEach(function (comida) {
      const r = dia[comida].id ? recetaPorId(dia[comida].id) : null;
      if (!r) return;
      const factor = plan.porciones / (r.porciones || 4);
      ingredientesEfectivos(r).forEach(function (ing) {
        const norm = normalizarTexto(ing.texto);
        if (/\bagua\b/.test(norm) && !/leche|caldo/.test(norm) && ing.cantidad !== null) return;
        if (norm.startsWith("ingredientes que pide")) {
          agregar("segun-caja", "Huevos y aceite según la caja", "Eggs and oil per the box",
            "dairy", "eggs", null, null, true, false, nombreReceta(r));
          return;
        }
        if (ing.cantidad === null && /sal/.test(norm) && /(ajo|pimienta|aceite)/.test(norm)) {
          ["sal", "ajo", "pimienta", "aceite"].forEach(function (k) {
            if (norm.includes(k)) {
              const c = CANONICOS.find(function (x) { return x[0] === k; });
              agregar(c[0], c[1], c[2], c[3], c[4], null, null, true, ing.opcional, nombreReceta(r));
            }
          });
          return;
        }
        const c = canonicoPara(ing.texto);
        if (ing.cantidad !== null && ing.unidad) {
          const base = aBase(ing.cantidad * factor, ing.unidad);
          if (c) agregar(c[0], c[1], c[2], c[3], c[4], base.familia, base.valor, false, ing.opcional, nombreReceta(r));
          else {
            const nombre = ing.texto.replace(/^[\d\s\/.,]+/, "").trim();
            agregar("propia-" + normalizarTexto(nombre), nombre, nombre, "other", nombre,
              base.familia, base.valor, false, ing.opcional, nombreReceta(r));
          }
        } else {
          if (c) agregar(c[0], c[1], c[2], c[3], c[4], null, null, true, ing.opcional, nombreReceta(r));
          else {
            const nombre = ing.texto.trim();
            agregar("propia-" + normalizarTexto(nombre), nombre, nombre, "other", nombre,
              null, null, true, ing.opcional, nombreReceta(r));
          }
        }
      });
    });
  });
  const items = Object.values(mapa);
  items.sort(function (a, b) {
    const d = DEPT_ORDEN.indexOf(a.dept) - DEPT_ORDEN.indexOf(b.dept);
    if (d) return d;
    return (idioma === "en" ? a.en : a.es).localeCompare(idioma === "en" ? b.en : b.es);
  });
  return { items: items, haySinEscalar: haySinEscalar };
}
function cantidadItemTexto(it) {
  const partes = Object.keys(it.partes).map(function (fam) {
    return cantidadTexto(fam, it.partes[fam]);
  });
  let txt = partes.join(" + ");
  if (it.sinEscalar) txt += (txt ? " + " : "") + t("toTaste") + " (" + t("reviewQty") + ")";
  return txt;
}
function nombreItem(it) { return idioma === "en" ? it.en : it.es; }
function pintarCompras() {
  const cont = $("#compras-lista-wrap");
  if (!cont) return;
  const plan = planSemana();
  pintarPorciones("#compras-porciones", plan);
  const cargadas = comidasCargadas(plan);
  const texto = $("#compras-progreso-texto");
  if (texto) texto.textContent = t("weekProgress")(cargadas, 14) +
    (cargadas === 14 ? " · " + t("weekComplete") : "");
  const barra = $("#compras-progreso-barra");
  if (barra) barra.style.width = Math.round((cargadas / 14) * 100) + "%";
  if (!cargadas) {
    cont.innerHTML = "<p class='hint'>" + t("weekListEmpty") + "</p>";
    aviso("#compras-aviso", "");
    return;
  }
  const lista = construirListaSemana(plan);
  let html = "<div class='semana-lista' id='semana-lista'>" +
    "<h3>" + t("weekListTitle") + "</h3>" +
    "<p class='hint'>" + t("servingsFor")(plan.porciones) + "</p>";
  if (cargadas < 14) html += "<p class='aviso'>" + t("weekListPartial")(14 - cargadas) + "</p>";
  let deptActual = null;
  lista.items.forEach(function (it) {
    if (it.dept !== deptActual) {
      if (deptActual !== null) html += "</ul>";
      html += "<h4 class='lista-dept'>" + t(DEPT_CLAVE[it.dept]) + "</h4><ul class='lista semana-items'>";
      deptActual = it.dept;
    }
    const marcado = !!plan.marcados[it.clave];
    const tengo = !!plan.tengo[it.clave];
    const url = "https://www.walmart.com/search?q=" + encodeURIComponent(it.busqueda);
    html += "<li class='semana-item" + (marcado ? " marcado" : "") + (tengo ? " tengo" : "") + "'>" +
      "<label class='item-lista" + (marcado ? " marcado" : "") + "'>" +
      "<input type='checkbox' data-semana-marcado='" + escapar(it.clave) + "'" + (marcado ? " checked" : "") +
      " aria-label='" + t("bought") + "'> <span><strong>" + escapar(nombreItem(it)) + "</strong>" +
      (it.opcional ? " <span class='tag'>" + t("optionalIng") + "</span>" : "") +
      "<br><span class='semana-cantidad'>" + escapar(cantidadItemTexto(it)) + "</span>" +
      "<br><span class='hint'>" + t("searchTerm") + " " + escapar(it.busqueda) + " · " + t("forRecipes") + " " +
      escapar(it.platos.join(", ")) + "</span></span></label>" +
      "<span class='semana-item-acciones'>" +
      "<a class='btn btn-mini btn-walmart' href='" + url + "' target='_blank' rel='noopener noreferrer'>" + t("walmartSearch") + " ↗</a>" +
      "<button class='btn btn-mini" + (tengo ? " btn-lock-on" : "") + "' type='button' data-semana-tengo='" +
      escapar(it.clave) + "' aria-pressed='" + tengo + "'>" + t("haveAtHome") + "</button>" +
      "</span></li>";
  });
  if (deptActual !== null) html += "</ul>";
  if (lista.haySinEscalar) html += "<p class='hint'>⚠️ " + t("unscaledNote") + "</p>";
  html += "<div class='row'>" +
    "<button class='btn btn-big' type='button' id='btn-copiar-semana'>" + t("copyWeekList") + "</button>" +
    (navigator.share ? "<button class='btn btn-big' type='button' id='btn-compartir-semana'>" + t("shareWeekList") + "</button>" : "") +
    "<button class='btn btn-big' type='button' id='btn-imprimir-semana'>" + t("printWeekList") + "</button>" +
    "</div></div>";
  cont.innerHTML = html;
  const copiar = $("#btn-copiar-semana");
  if (copiar) copiar.addEventListener("click", function () { copiarListaSemana(false); });
  const compartir = $("#btn-compartir-semana");
  if (compartir) compartir.addEventListener("click", function () { copiarListaSemana(true); });
  const imprimir = $("#btn-imprimir-semana");
  if (imprimir) imprimir.addEventListener("click", function () { window.print(); });
}
function textoListaSemana() {
  const plan = planSemana();
  const lista = construirListaSemana(plan);
  const rango = fechaCorta(lunesVisible()) + " – " + fechaCorta(fechaDia(6));
  let lineas = [t("listHeader")(rango, plan.porciones), ""];
  let deptActual = null;
  lista.items.forEach(function (it) {
    if (it.dept !== deptActual) {
      deptActual = it.dept;
      lineas.push("", t(DEPT_CLAVE[it.dept]).replace(/^\S+\s/, "").toUpperCase());
    }
    const estado = plan.tengo[it.clave] ? "🏠 " : (plan.marcados[it.clave] ? "☑ " : "☐ ");
    lineas.push(estado + nombreItem(it) + " — " + cantidadItemTexto(it) +
      (it.opcional ? " (" + t("optionalIng") + ")" : "") +
      " [" + t("searchTerm") + " " + it.busqueda + "]");
  });
  if (comidasCargadas(plan) < 14) lineas.push("", t("weekListPartial")(14 - comidasCargadas(plan)));
  if (lista.haySinEscalar) lineas.push("", "⚠️ " + t("unscaledNote"));
  return lineas.join("\n");
}
async function copiarListaSemana(compartir) {
  const texto = textoListaSemana();
  if (compartir && navigator.share) {
    try { await navigator.share({ title: t("weekListTitle"), text: texto }); return; }
    catch (e) { if (e && e.name === "AbortError") return; }
  }
  try {
    await navigator.clipboard.writeText(texto);
    mostrarToast(t("weekListCopied"));
    aviso("#compras-aviso", t("weekListCopied"));
  } catch (e) {
    aviso("#compras-aviso", t("listaNoCopiada"));
  }
}

/* ---------- Navegación por módulos ---------- */
function mostrarTab(nombre) {
  tabActiva = nombre;
  document.querySelectorAll(".tab").forEach(function (btn) {
    const activa = btn.getAttribute("data-tab") === nombre;
    btn.classList.toggle("tab-activa", activa);
    btn.setAttribute("aria-selected", activa);
  });
  ["hoy", "semana", "recetas", "compras"].forEach(function (n) {
    const panel = $("#tab-" + n);
    if (!panel) return;
    const mostrar = n === nombre;
    panel.hidden = !mostrar;
    if (mostrar) animar(panel, "tab-entra", 420);
  });
  if (nombre === "semana") pintarSemana();
  if (nombre === "compras") pintarCompras();
  if (nombre === "recetas") pintarRecetas();
  if (nombre === "hoy") pintarIdea(false);
  window.scrollTo({ top: 0, behavior: movimientoReducido ? "auto" : "smooth" });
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
  const conteo = $("#conteo-recetas");
  if (conteo) conteo.textContent = "🍽️ " + t("conteo")(principales().length);
  pintarIdea(false);
  pintarSemana();
  pintarRecetas();
  pintarCompras();
  pintarEtiquetasForm();
  pintarMisRecetas();
  if (ultimaBusquedaNoTengo && $("#no-tengo-input")) buscarNoTengo();
}
function iniciarIntro() {
  const intro = $("#intro");
  if (!intro || intro.style.display === "none") return;
  const frase = $("#intro-frase");
  const saltar = $("#intro-saltar");
  if (frase) frase.textContent = t("introFrase");
  if (saltar) saltar.textContent = t("introSaltar");
  const cats = { almuerzo: t("introAlmuerzo"), cena: t("introCena"), sinpensar: t("introSinPensar") };
  intro.querySelectorAll("[data-intro-cat]").forEach(function (el) {
    el.textContent = cats[el.getAttribute("data-intro-cat")] || el.textContent;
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

/* ---------- Inicio y eventos ---------- */
document.addEventListener("DOMContentLoaded", function () {
  iniciarIntro();
  // Migración suave: planes v4 -> almuerzo/cena (principal del día pasa a cena)
  Object.keys(planesSemana).forEach(function (clave) {
    const guardado = semanaOffset;
    const lunes = clave.split("-").map(Number);
    const lunesActual = lunesDe(new Date());
    semanaOffset = Math.round((new Date(lunes[0], lunes[1] - 1, lunes[2]) - lunesActual) / (7 * 86400000));
    planSemana();
    semanaOffset = guardado;
  });
  guardarSemana();
  if (!ideaActual[comidaHoy] || !recetaPorId(ideaActual[comidaHoy])) {
    const pool = poolPrincipal(comidaHoy, filtrosHoy, baseHoy);
    if (pool.length) {
      ideaActual[comidaHoy] = alAzar(pool).id;
      guardar("ctm_idea_hoy", ideaActual);
    }
  }
  aplicarIdioma();
  mostrarTab("hoy");

  ["es", "en"].forEach(function (l) {
    $("#lang-" + l).addEventListener("click", function () {
      if (idioma === l) return;
      idioma = l;
      guardar("ctm_idioma", idioma);
      document.body.classList.remove("idioma-cambia");
      void document.body.offsetWidth;
      document.body.classList.add("idioma-cambia");
      setTimeout(function () { document.body.classList.remove("idioma-cambia"); }, 420);
      aplicarIdioma();
    });
  });

  document.querySelectorAll(".tab").forEach(function (btn) {
    btn.addEventListener("click", function () { mostrarTab(btn.getAttribute("data-tab")); });
  });

  // Hoy
  document.querySelectorAll("[data-comida]").forEach(function (btn) {
    btn.addEventListener("click", function () {
      comidaHoy = btn.getAttribute("data-comida");
      guardar("ctm_comida_hoy", comidaHoy);
      aviso("#hoy-aviso", "");
      if (!ideaActual[comidaHoy] || !recetaPorId(ideaActual[comidaHoy])) pedirIdea();
      else pintarIdea(true);
      animar(btn, "chip-pop", 450);
    });
  });
  $("#filtros-hoy").addEventListener("click", function (ev) {
    const btn = ev.target.closest("[data-filtro]");
    if (!btn) return;
    const f = btn.getAttribute("data-filtro");
    if (filtrosHoy.has(f)) filtrosHoy.delete(f); else filtrosHoy.add(f);
    pintarIdea(false);
    animar(document.querySelector('#filtros-hoy [data-filtro="' + f + '"]'), "chip-pop", 450);
  });
  $("#bases-hoy").addEventListener("click", function (ev) {
    const btn = ev.target.closest("[data-base]");
    if (!btn) return;
    baseHoy = btn.getAttribute("data-base");
    pintarIdea(false);
    animar(document.querySelector('#bases-hoy [data-base="' + baseHoy + '"]'), "chip-pop", 450);
  });
  $("#btn-idea").addEventListener("click", pedirIdea);
  $("#btn-otra").addEventListener("click", pedirIdea);

  // Acciones de plato (Hoy, Recetas, overlay, semana)
  document.addEventListener("click", function (ev) {
    const btn = ev.target.closest("[data-accion]");
    if (!btn) return;
    const id = btn.getAttribute("data-receta");
    const accion = btn.getAttribute("data-accion");
    if (accion === "ver") verReceta(id);
    else if (accion === "cocinar") cocinar(id);
    else if (accion === "favorito") alternarFavorito(id, btn);
    else if (accion === "semana") agregarASemana(id);
  });

  // Mi semana
  $("#semana-anterior").addEventListener("click", function () { semanaOffset--; pintarSemana(); pintarCompras(); });
  $("#semana-siguiente").addEventListener("click", function () { semanaOffset++; pintarSemana(); pintarCompras(); });
  $("#semana-hoy").addEventListener("click", function () { semanaOffset = 0; pintarSemana(); pintarCompras(); });
  const alCambiarPorciones = function (ev) {
    const btn = ev.target.closest("[data-porciones]");
    if (!btn) return;
    planSemana().porciones = Number(btn.getAttribute("data-porciones"));
    guardarSemana();
    pintarSemana();
    pintarCompras();
  };
  $("#semana-porciones").addEventListener("click", alCambiarPorciones);
  $("#compras-porciones").addEventListener("click", alCambiarPorciones);
  $("#btn-completar-semana").addEventListener("click", completarSemana);
  $("#btn-ir-compras").addEventListener("click", function () { mostrarTab("compras"); });
  $("#btn-ir-semana").addEventListener("click", function () { mostrarTab("semana"); });
  $("#btn-limpiar-semana").addEventListener("click", function () {
    if (!window.confirm(t("confirmClearWeek"))) return;
    delete planesSemana[claveFecha(lunesVisible())];
    guardarSemana();
    pintarSemana();
    pintarCompras();
    aviso("#semana-aviso", t("weekCleared"));
  });
  $("#semana-dias").addEventListener("click", function (ev) {
    const inv = ev.target.closest("[data-semana-inventar]");
    const ele = ev.target.closest("[data-semana-elegir]");
    const qui = ev.target.closest("[data-semana-quitar]");
    const blo = ev.target.closest("[data-semana-bloquear]");
    const plan = planSemana();
    if (inv) inventarParaSlot(Number(inv.getAttribute("data-semana-inventar")), inv.getAttribute("data-comida"));
    else if (ele) elegirParaSlot(Number(ele.getAttribute("data-semana-elegir")), ele.getAttribute("data-comida"));
    else if (qui) {
      const i = Number(qui.getAttribute("data-semana-quitar"));
      plan.dias[i][qui.getAttribute("data-comida")].id = null;
      despuesDeCambiarSemana(i);
    } else if (blo) {
      const i = Number(blo.getAttribute("data-semana-bloquear"));
      const slot = plan.dias[i][blo.getAttribute("data-comida")];
      slot.bloqueado = !slot.bloqueado;
      despuesDeCambiarSemana(i);
      animar(document.querySelector(".semana-dia[data-dia='" + i + "'] .semana-slot-" +
        blo.getAttribute("data-comida") + " .btn-lock-on"), "candado-pop", 450);
    }
  });

  // Compras
  $("#compras-lista-wrap").addEventListener("change", function (ev) {
    const chk = ev.target.closest("input[type=checkbox][data-semana-marcado]");
    if (!chk) return;
    const plan = planSemana();
    plan.marcados[chk.getAttribute("data-semana-marcado")] = chk.checked;
    guardarSemana();
    const item = chk.closest(".semana-item");
    if (item) item.classList.toggle("marcado", chk.checked);
    const etiqueta = chk.closest(".item-lista");
    if (etiqueta) etiqueta.classList.toggle("marcado", chk.checked);
  });
  $("#compras-lista-wrap").addEventListener("click", function (ev) {
    const btn = ev.target.closest("[data-semana-tengo]");
    if (!btn) return;
    const plan = planSemana();
    const clave = btn.getAttribute("data-semana-tengo");
    plan.tengo[clave] = !plan.tengo[clave];
    guardarSemana();
    pintarCompras();
  });

  // Recetas
  $("#buscar-recetas").addEventListener("input", function (ev) {
    busquedaRecetas = ev.target.value;
    pintarRecetas();
  });
  $("#filtros-recetas").addEventListener("click", function (ev) {
    const especial = ev.target.closest("[data-especial]");
    const btn = ev.target.closest("[data-filtro]");
    if (especial) {
      if (especial.getAttribute("data-especial") === "favoritos") soloFavoritos = !soloFavoritos;
      else soloCasa = !soloCasa;
      pintarRecetas();
      return;
    }
    if (!btn) return;
    const f = btn.getAttribute("data-filtro");
    if (filtrosRecetas.has(f)) filtrosRecetas.delete(f); else filtrosRecetas.add(f);
    pintarRecetas();
    animar(document.querySelector('#filtros-recetas [data-filtro="' + f + '"]'), "chip-pop", 450);
  });
  $("#bases-recetas").addEventListener("click", function (ev) {
    const btn = ev.target.closest("[data-base]");
    if (!btn) return;
    baseRecetas = btn.getAttribute("data-base");
    pintarRecetas();
    animar(document.querySelector('#bases-recetas [data-base="' + baseRecetas + '"]'), "chip-pop", 450);
  });
  $("#btn-no-tengo").addEventListener("click", buscarNoTengo);
  $("#no-tengo-input").addEventListener("keydown", function (ev) {
    if (ev.key === "Enter") buscarNoTengo();
  });
  $("#no-tengo-resultados").addEventListener("click", function (ev) {
    const btn = ev.target.closest("[data-usar-hoy]");
    if (!btn) return;
    const r = recetaPorId(btn.getAttribute("data-usar-hoy"));
    if (!r) return;
    if (!sirvePara(r, comidaHoy)) {
      comidaHoy = comidaDe(r) === "almuerzo" ? "almuerzo" : "cena";
      guardar("ctm_comida_hoy", comidaHoy);
    }
    ideaActual[comidaHoy] = r.id;
    guardar("ctm_idea_hoy", ideaActual);
    mostrarTab("hoy");
    pintarIdea(true);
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
    const etiquetas = Array.from(ev.target.querySelectorAll("input[name=etiqueta]:checked"))
      .map(function (i) { return i.value; });
    const tiempo = Number(datos.get("tiempo")) || 30;
    if (tiempo <= 30 && !etiquetas.includes("rapido")) etiquetas.push("rapido");
    const nueva = {
      id: "casa-" + Date.now(),
      categoria: "principal",
      nombre: String(datos.get("nombre") || "").trim(),
      tiempo: tiempo,
      porciones: Number(datos.get("porciones")) || 4,
      dificultad: String(datos.get("dificultad") || "Fácil"),
      etiquetas: etiquetas,
      ingredientes: ingredientes,
      pasos: pasos,
      comida: String(datos.get("comida") || "ambos"),
      base: String(datos.get("base") || "otro"),
      propia: true
    };
    recetasPropias.push(nueva);
    guardar("ctm_recetas_propias", recetasPropias);
    ev.target.reset();
    pintarEtiquetasForm();
    pintarMisRecetas();
    pintarRecetas();
    pintarIdea(false);
    aviso("#form-aviso", t("formOk")(nueva.nombre));
    mostrarToast(t("formOk")(nueva.nombre));
  });
  $("#mis-recetas").addEventListener("click", function (ev) {
    const btn = ev.target.closest("[data-borrar-propia]");
    if (!btn) return;
    const id = btn.getAttribute("data-borrar-propia");
    recetasPropias = recetasPropias.filter(function (r) { return r.id !== id; });
    guardar("ctm_recetas_propias", recetasPropias);
    pintarMisRecetas();
    pintarRecetas();
    pintarIdea(false);
    pintarSemana();
    pintarCompras();
  });

  // Overlay: sustituciones, asignar a semana, enviar plato
  $("#overlay-contenido").addEventListener("click", function (ev) {
    const sust = ev.target.closest("[data-sustituir]");
    const rev = ev.target.closest("[data-revertir]");
    const op = ev.target.closest("[data-opcion]");
    const vol = ev.target.closest("[data-volver-receta]");
    const asg = ev.target.closest("[data-semana-asignar]");
    const env = ev.target.closest("[data-semana-enviar]");
    if (sust) {
      verSustituciones(sust.getAttribute("data-receta"), Number(sust.getAttribute("data-sustituir")),
        sust.getAttribute("data-volver"));
    } else if (rev) {
      revertirReemplazo(rev.getAttribute("data-receta"), Number(rev.getAttribute("data-revertir")),
        rev.getAttribute("data-volver"));
    } else if (op) {
      aplicarReemplazo(op.getAttribute("data-receta"), Number(op.getAttribute("data-idx")),
        op.getAttribute("data-sustitucion"), Number(op.getAttribute("data-opcion")),
        op.getAttribute("data-volver"));
    } else if (vol) {
      if (vol.getAttribute("data-volver-receta") === "cocina") pintarPaso();
      else verReceta(vol.getAttribute("data-receta"));
    } else if (asg) {
      const i = Number(asg.getAttribute("data-dia"));
      const comida = asg.getAttribute("data-comida");
      const plan = planSemana();
      if (plan.dias[i][comida].bloqueado) return;
      plan.dias[i][comida].id = asg.getAttribute("data-semana-asignar");
      cerrarOverlay();
      despuesDeCambiarSemana(i);
      mostrarTab("semana");
    } else if (env) {
      const i = Number(env.getAttribute("data-dia"));
      const comida = env.getAttribute("data-comida");
      const plan = planSemana();
      if (plan.dias[i][comida].bloqueado) return;
      plan.dias[i][comida].id = env.getAttribute("data-semana-enviar");
      cerrarOverlay();
      despuesDeCambiarSemana(i);
      mostrarToast(t("dishSent")(nombreDia(i), comidaTexto(comida).toLowerCase()));
      mostrarTab("semana");
    }
  });
  $("#overlay-cerrar").addEventListener("click", cerrarOverlay);
  $("#overlay").addEventListener("click", function (ev) {
    if (ev.target === ev.currentTarget) cerrarOverlay();
  });
  document.addEventListener("keydown", function (ev) {
    if (ev.key === "Escape") cerrarOverlay();
  });

  if ("serviceWorker" in navigator) {
    navigator.serviceWorker.register("sw.js").catch(function () { /* sin offline, la app igual funciona */ });
  }
});
