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

let recetasPropias = leer("ctm_recetas_propias", []);
let favoritos = leer("ctm_favoritos", []);
let listaMarcada = leer("ctm_lista_marcada", {});
let actual = leer("ctm_menu_actual", null); // {entrante:id, principal:id, postre:id}
let bloqueos = { entrante: false, principal: false, postre: false };
let filtrosActivos = new Set();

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

/* ---------- Tarjetas ---------- */
function tarjetaHTML(categoria) {
  const r = recetaPorId(actual[categoria]);
  const cat = CATEGORIAS[categoria];
  if (!r) return "";
  const etiquetas = r.etiquetas.map(function (t) {
    return '<span class="tag">' + (ETIQUETAS[t] || t) + "</span>";
  }).join("");
  return '' +
  '<article class="tarjeta ' + cat.clase + (bloqueos[categoria] ? " bloqueada" : "") + '">' +
    '<p class="tarjeta-cat">' + cat.icono + " " + cat.nombre + (r.propia ? ' · <span class="tag tag-propia">De la casa</span>' : "") + "</p>" +
    "<h3>" + escapar(r.nombre) + "</h3>" +
    '<p class="tarjeta-meta">⏱️ ' + r.tiempo + " min · 🍽️ " + r.porciones + " porciones · " + escapar(r.dificultad) + "</p>" +
    '<div class="tags">' + etiquetas + "</div>" +
    '<div class="tarjeta-acciones">' +
      '<button class="btn" type="button" data-accion="ver" data-cat="' + categoria + '">📖 Ver receta</button>' +
      '<button class="btn" type="button" data-accion="cocinar" data-cat="' + categoria + '">👩‍🍳 Cocinar</button>' +
      '<button class="btn" type="button" data-accion="cambiar" data-cat="' + categoria + '" ' + (bloqueos[categoria] ? "disabled" : "") + ">🔀 Cambiar</button>" +
      '<button class="btn ' + (bloqueos[categoria] ? "btn-lock-on" : "") + '" type="button" data-accion="bloquear" data-cat="' + categoria + '" aria-pressed="' + bloqueos[categoria] + '">' + (bloqueos[categoria] ? "🔒 Bloqueado" : "🔓 Bloquear") + "</button>" +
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
  $("#combo-count").textContent = total > 0
    ? "Con los filtros de ahora tienes " + total.toLocaleString("es") + " combinaciones posibles."
    : "Con esos filtros alguna categoría se quedó sin recetas: quita un filtro.";
  guardar("ctm_menu_actual", actual);
}

function inventarMenu() {
  let problemas = [];
  ["entrante", "principal", "postre"].forEach(function (cat) {
    if (bloqueos[cat]) return;
    const p = pool(cat);
    if (!p.length) { problemas.push(CATEGORIAS[cat].nombre); return; }
    let nueva = alAzar(p);
    if (p.length > 1) {
      let intentos = 0;
      while (nueva.id === actual[cat] && intentos < 8) { nueva = alAzar(p); intentos++; }
    }
    actual[cat] = nueva.id;
  });
  pintarTarjetas();
  pintarLista();
  aviso("#menu-aviso", problemas.length
    ? "Sin recetas para: " + problemas.join(", ") + " con todos esos filtros. Esa tarjeta quedó como estaba; quita un filtro y prueba de nuevo."
    : "");
}

function cambiarTarjeta(cat) {
  const p = pool(cat);
  if (!p.length) {
    aviso("#menu-aviso", "No hay " + CATEGORIAS[cat].nombre.toLowerCase() + " con todos esos filtros. Quita un filtro y prueba de nuevo.");
    return;
  }
  let nueva = alAzar(p);
  if (p.length > 1) {
    let intentos = 0;
    while (nueva.id === actual[cat] && intentos < 8) { nueva = alAzar(p); intentos++; }
  }
  actual[cat] = nueva.id;
  aviso("#menu-aviso", "");
  pintarTarjetas();
  pintarLista();
}

/* ---------- Filtros ---------- */
function pintarFiltros() {
  $("#filtros").innerHTML = Object.keys(ETIQUETAS).map(function (clave) {
    const activo = filtrosActivos.has(clave);
    return '<button type="button" class="chip' + (activo ? " chip-activo" : "") + '" data-filtro="' + clave + '" aria-pressed="' + activo + '">' + ETIQUETAS[clave] + "</button>";
  }).join("");
}

/* ---------- Lista de compras ---------- */
function itemsLista() {
  const items = [];
  ["entrante", "principal", "postre"].forEach(function (cat) {
    const r = recetaPorId(actual[cat]);
    if (!r) return;
    r.ingredientes.forEach(function (ing) {
      items.push({ clave: r.id + "|" + ing, texto: ing, plato: r.nombre });
    });
  });
  return items;
}

function pintarLista() {
  const items = itemsLista();
  if (!items.length) { $("#lista-compras").innerHTML = "<p class='hint'>Inventa un menú y aquí aparece tu lista.</p>"; return; }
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
    cont.innerHTML = "<p class='hint'>Todavía no guardaste ninguno. Cuando un menú te enamore, toca «⭐ Guardar favorito».</p>";
    return;
  }
  cont.innerHTML = favoritos.map(function (f, i) {
    const nombres = ["entrante", "principal", "postre"].map(function (cat) {
      const r = recetaPorId(f[cat]);
      return r ? escapar(r.nombre) : "(receta borrada)";
    });
    return '<div class="favorito"><div><strong>' + nombres.join(" + ") + '</strong>' +
      '<p class="hint">Guardado el ' + escapar(f.fecha || "") + "</p></div>" +
      '<div class="row"><button class="btn" type="button" data-fav-cargar="' + i + '">Cargar</button>' +
      '<button class="btn" type="button" data-fav-borrar="' + i + '">Borrar</button></div></div>';
  }).join("");
}

function guardarFavorito() {
  const copia = { entrante: actual.entrante, principal: actual.principal, postre: actual.postre,
    fecha: new Date().toLocaleDateString("es") };
  const ya = favoritos.some(function (f) {
    return f.entrante === copia.entrante && f.principal === copia.principal && f.postre === copia.postre;
  });
  if (ya) { aviso("#menu-aviso", "Ese menú ya está en tus favoritos ⭐"); return; }
  favoritos.unshift(copia);
  guardar("ctm_favoritos", favoritos);
  pintarFavoritos();
  aviso("#menu-aviso", "Menú guardado en favoritos ⭐");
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
  $("#overlay-contenido").innerHTML = html;
  $("#overlay").hidden = false;
  document.body.style.overflow = "hidden";
}
function cerrarOverlay() {
  $("#overlay").hidden = true;
  document.body.style.overflow = "";
  modoCocinaActivo = false;
  cocina = null;
  soltarWakeLock();
}

function verReceta(cat) {
  const r = recetaPorId(actual[cat]);
  if (!r) return;
  abrirOverlay(
    "<p class='tarjeta-cat'>" + CATEGORIAS[cat].icono + " " + CATEGORIAS[cat].nombre + "</p>" +
    "<h2 id='overlay-titulo'>" + escapar(r.nombre) + "</h2>" +
    "<p class='tarjeta-meta'>⏱️ " + r.tiempo + " min · 🍽️ " + r.porciones + " porciones · " + escapar(r.dificultad) + "</p>" +
    "<h3>Ingredientes</h3><ul class='ingredientes'>" +
      r.ingredientes.map(function (i) { return "<li>" + escapar(i) + "</li>"; }).join("") + "</ul>" +
    "<h3>Preparación</h3><ol class='pasos'>" +
      r.pasos.map(function (p) { return "<li>" + escapar(p) + "</li>"; }).join("") + "</ol>" +
    "<button class='btn btn-big btn-primary' type='button' id='btn-cocinar-desde-receta'>👩‍🍳 Cocinar paso a paso</button>"
  );
  $("#btn-cocinar-desde-receta").addEventListener("click", function () { cocinar(cat); });
}

function cocinar(cat) {
  const r = recetaPorId(actual[cat]);
  if (!r) return;
  cocina = { receta: r, paso: 0 };
  modoCocinaActivo = true;
  pedirWakeLock();
  pintarPaso();
}

function pintarPaso() {
  const r = cocina.receta;
  const total = r.pasos.length;
  const paso = cocina.paso;
  const esUltimo = paso === total - 1;
  abrirOverlay(
    "<p class='tarjeta-cat'>👩‍🍳 Modo cocina · " + escapar(r.nombre) + "</p>" +
    "<h2 id='overlay-titulo'>Paso " + (paso + 1) + " de " + total + "</h2>" +
    "<div class='progreso'><div style='width:" + Math.round(((paso + 1) / total) * 100) + "%'></div></div>" +
    "<p class='paso-grande'>" + escapar(r.pasos[paso]) + "</p>" +
    "<details class='ingredientes-cocina'><summary>Ver ingredientes</summary><ul class='ingredientes'>" +
      r.ingredientes.map(function (i) { return "<li>" + escapar(i) + "</li>"; }).join("") + "</ul></details>" +
    "<div class='cocina-nav'>" +
      "<button class='btn btn-big' type='button' id='paso-anterior' " + (paso === 0 ? "disabled" : "") + ">⬅️ Anterior</button>" +
      (esUltimo
        ? "<button class='btn btn-big btn-primary' type='button' id='paso-fin'>🎉 ¡Listo, a comer!</button>"
        : "<button class='btn btn-big btn-primary' type='button' id='paso-siguiente'>Siguiente ➡️</button>") +
    "</div>" +
    "<p class='hint'>Mientras cocinas intentamos mantener la pantalla encendida. Si tu iPad no lo permite, toca la pantalla de vez en cuando.</p>"
  );
  const ant = $("#paso-anterior");
  if (ant) ant.addEventListener("click", function () { cocina.paso--; pintarPaso(); });
  const sig = $("#paso-siguiente");
  if (sig) sig.addEventListener("click", function () { cocina.paso++; pintarPaso(); });
  const fin = $("#paso-fin");
  if (fin) fin.addEventListener("click", cerrarOverlay);
}

/* ---------- Recetas propias ---------- */
function pintarEtiquetasForm() {
  $("#form-etiquetas").innerHTML = Object.keys(ETIQUETAS).map(function (clave) {
    return '<label class="chip chip-check"><input type="checkbox" name="etiqueta" value="' + clave + '"> ' + ETIQUETAS[clave] + "</label>";
  }).join("");
}

function pintarMisRecetas() {
  const cont = $("#mis-recetas");
  if (!recetasPropias.length) { cont.innerHTML = ""; return; }
  cont.innerHTML = "<h3>Recetas de la casa</h3>" + recetasPropias.map(function (r) {
    return '<div class="favorito"><div><strong>' + escapar(r.nombre) + '</strong>' +
      '<p class="hint">' + CATEGORIAS[r.categoria].nombre + " · " + r.tiempo + " min</p></div>" +
      '<button class="btn" type="button" data-propia-borrar="' + r.id + '">Borrar</button></div>';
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

document.addEventListener("DOMContentLoaded", function () {
  menuInicial();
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
    pintarTarjetas();
    const vacias = ["entrante", "principal", "postre"].filter(function (c) { return !pool(c).length; });
    aviso("#filtro-aviso", vacias.length
      ? "Ojo: con todos esos filtros no queda ninguna receta de " + vacias.map(function (c) { return CATEGORIAS[c].nombre.toLowerCase(); }).join(", ") + ". Quita un filtro."
      : "");
  });

  $("#tarjetas").addEventListener("click", function (ev) {
    const btn = ev.target.closest("[data-accion]");
    if (!btn) return;
    const cat = btn.getAttribute("data-cat");
    const accion = btn.getAttribute("data-accion");
    if (accion === "cambiar") cambiarTarjeta(cat);
    else if (accion === "bloquear") { bloqueos[cat] = !bloqueos[cat]; pintarTarjetas(); }
    else if (accion === "ver") verReceta(cat);
    else if (accion === "cocinar") cocinar(cat);
  });

  $("#lista-compras").addEventListener("change", function (ev) {
    const chk = ev.target.closest("input[type=checkbox][data-clave]");
    if (!chk) return;
    listaMarcada[chk.getAttribute("data-clave")] = chk.checked;
    guardar("ctm_lista_marcada", listaMarcada);
    pintarLista();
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
      await navigator.clipboard.writeText("Lista de compras — Combina tu Menú\n" + texto);
      aviso("#menu-aviso", "Lista copiada 📋 Pégala donde quieras.");
    } catch (e) {
      aviso("#menu-aviso", "No se pudo copiar automáticamente en este navegador.");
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
        $("#tarjetas").scrollIntoView({ behavior: "smooth", block: "center" });
      } else {
        aviso("#menu-aviso", "Ese favorito usa una receta que ya no está en este dispositivo.");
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
      aviso("#form-aviso", "Escribe al menos un ingrediente y un paso, uno por línea.");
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
    aviso("#form-aviso", "¡Guardada! «" + nueva.nombre + "» ya puede salir en el combinador 🎉");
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
