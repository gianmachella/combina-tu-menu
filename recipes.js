// Catálogo inicial de Combina tu Menú. Recetas originales, simples y caseras:
// ingredientes comunes de supermercado, pocos por receta, pasos cortos.
// Etiquetas: venezolano, rapido, saludable, economico, celebracion, ninos
"use strict";

const ETIQUETAS = {
  venezolano: "🇻🇪 Venezolano",
  rapido: "⏱️ Rápido (≤30 min)",
  saludable: "🥗 Saludable",
  economico: "💰 Económico",
  celebracion: "🎉 Celebración",
  ninos: "🧒 Para niños"
};

const CATEGORIAS = {
  entrante: { nombre: "Entrante", icono: "🥟", clase: "cat-entrante" },
  principal: { nombre: "Plato principal", icono: "🍗", clase: "cat-principal" },
  postre: { nombre: "Postre", icono: "🍮", clase: "cat-postre" }
};

// [id, categoria, nombre, minutos, porciones, dificultad, etiquetas, ingredientes, pasos]
const RECETAS_BASE = [
// ---------- ENTRANTES ----------
["e01","entrante","Tequeños fáciles",25,6,"Fácil",["venezolano","ninos","celebracion","rapido"],
["1 paquete de masa para empanadas o pastelitos","300 g de queso mozzarella en bastones","Aceite para freír","Salsa rosada para acompañar"],
["Corta la masa en tiras largas.","Envuelve cada bastón de queso en espiral, sellando los extremos.","Fríe en aceite caliente hasta dorar. Sirve con salsa rosada."]],
["e02","entrante","Empanaditas de queso",25,6,"Fácil",["venezolano","ninos","economico","rapido"],
["1 paquete de masa para empanadas","250 g de queso rallado (mozzarella o fresco)","Aceite para freír (o hornea)"],
["Pon queso en el centro de cada disco de masa.","Dobla y sella el borde con un tenedor.","Fríe hasta dorar u hornea a 400 °F (200 °C) por 15 minutos."]],
["e03","entrante","Arepitas de yuca con pollo y aguacate",35,6,"Fácil",["venezolano","celebracion"],
["600 g de yuca cocida (puede ser congelada)","1/2 taza de harina de trigo","1 cucharadita de sal","1 pechuga de pollo cocida y desmenuzada","1 aguacate","2 cucharadas de mayonesa"],
["Tritura la yuca tibia y amásala con harina y sal. Haz arepitas pequeñas.","Ásalas en sartén con poco aceite, 4 minutos por lado.","Tritura el aguacate, mézclalo con mayonesa, sal y el pollo. Abre las arepitas y rellénalas."]],
["e04","entrante","Sopa de pollo casera",35,4,"Fácil",["venezolano","saludable","economico","ninos"],
["2 muslos de pollo","6 tazas de agua","2 papas en trozos","1/2 taza de arroz","Sal y ajo al gusto","Cilantro picado (opcional)"],
["Hierve el pollo en el agua con sal y ajo por 20 minutos.","Agrega papas y arroz. Cocina 15 minutos más.","Desmenuza el pollo dentro de la sopa y sirve con cilantro si quieres."]],
["e05","entrante","Crema de auyama",30,4,"Fácil",["venezolano","saludable","economico","ninos","rapido"],
["700 g de auyama o calabaza en trozos","3 tazas de caldo de pollo o agua","1/2 taza de leche","Sal al gusto","Queso rallado para servir"],
["Cocina la auyama en el caldo 18 minutos, hasta ablandar.","Licúa con la leche y sal hasta que quede cremosa.","Calienta y sirve con queso rallado por encima."]],
["e06","entrante","Mini pizzas de pan",15,4,"Fácil",["ninos","economico","rapido","celebracion"],
["4 panes tipo francés o de hamburguesa partidos","1/2 taza de salsa de tomate","1 1/2 tazas de queso mozzarella rallado","Jamón picado (opcional)"],
["Pon salsa y queso sobre cada pan. Agrega jamón si quieres.","Hornea a 400 °F (200 °C) por 8 minutos, hasta derretir el queso."]],
["e07","entrante","Croquetas de atún",25,4,"Fácil",["economico","ninos","rapido"],
["2 latas de atún escurridas","2 papas cocidas y trituradas","1 huevo","3 cucharadas de pan rallado","Sal y pimienta al gusto"],
["Mezcla atún, papa, huevo, sal y pimienta.","Forma croquetas y pásalas por pan rallado.","Dora en sartén con poco aceite, 3 minutos por lado."]],
["e08","entrante","Tostones con queso",20,4,"Fácil",["venezolano","ninos","economico","rapido"],
["2 plátanos verdes","Aceite para freír","Sal al gusto","Queso rallado para servir"],
["Corta los plátanos en trozos gruesos y fríelos 4 minutos.","Aplástalos con un plato y fríelos de nuevo hasta que estén crujientes.","Sala y sirve con queso rallado por encima."]],
["e09","entrante","Bolitas de yuca con queso",35,6,"Fácil",["venezolano","ninos"],
["600 g de yuca cocida (puede ser congelada)","200 g de queso rallado","1 huevo","Sal al gusto","Aceite para freír"],
["Tritura la yuca tibia y mézclala con queso, huevo y sal.","Forma bolitas pequeñas.","Fríe hasta dorar por todos lados."]],
["e10","entrante","Queso horneado con pan tostado",15,4,"Fácil",["celebracion","rapido","ninos"],
["250 g de queso mozzarella o queso fresco en un bloque","1/2 taza de salsa de tomate","Orégano al gusto","Pan tostado para acompañar"],
["Pon el queso en un molde pequeño con la salsa por encima y orégano.","Hornea a 400 °F (200 °C) por 10 minutos, hasta que burbujee.","Sirve caliente con pan tostado para untar."]],
["e11","entrante","Huevos rellenos",20,4,"Fácil",["economico","celebracion","rapido","ninos"],
["6 huevos","3 cucharadas de mayonesa","1 cucharadita de mostaza","Sal y pimienta al gusto","Paprika para decorar (opcional)"],
["Hierve los huevos 10 minutos. Pélalos y pártelos por la mitad.","Saca las yemas y mézclarlas con mayonesa, mostaza, sal y pimienta.","Rellena las claras con la mezcla y decora con paprika."]],
["e12","entrante","Vasitos de fruta con yogur",10,4,"Fácil",["saludable","ninos","rapido","economico"],
["2 tazas de yogur natural","1 taza de fresas picadas","1 cambur (banana) en rodajas","2 cucharadas de miel"],
["Mezcla el yogur con la miel.","En vasitos, alterna capas de yogur y fruta.","Sirve frío."]],

// ---------- PRINCIPALES ----------
["p01","principal","Pabellón criollo sencillo",75,6,"Media",["venezolano","celebracion"],
["700 g de carne para mechar (chuck roast)","1 lata de caraotas negras escurridas","2 tazas de arroz blanco cocido","2 plátanos maduros en tajadas","1 cebolla pequeña picada","Sal, ajo y comino al gusto"],
["Cocina la carne en agua con sal hasta ablandar, unos 60 minutos. Desmenúzala.","Sofríe la cebolla, agrega la carne con un poco de su caldo, ajo y comino. Cocina 10 minutos.","Calienta las caraotas y fríe las tajadas.","Sirve arroz, caraotas, carne y tajadas en el mismo plato."]],
["p02","principal","Asado negro sencillo",100,6,"Media",["venezolano","celebracion"],
["1 kg de carne para asar (chuck roast)","3/4 taza de azúcar morena","1 cebolla picada","2 tazas de caldo de res o agua","Sal y pimienta al gusto"],
["Sazona la carne y dórala bien por todos lados en una olla pesada.","Agrega el azúcar morena y deja que caramelice sobre la carne.","Añade cebolla y caldo. Tapa y cocina a fuego bajo 90 minutos.","Rebana y sirve con su salsa oscura."]],
["p03","principal","Pollo guisado",50,4,"Fácil",["venezolano","economico","saludable"],
["4 muslos de pollo","1 cebolla pequeña picada","1 taza de salsa de tomate","Sal, ajo y comino al gusto","Arroz blanco para acompañar"],
["Sazona el pollo y dóralo en una olla con poco aceite.","Agrega cebolla, salsa de tomate y 1/2 taza de agua.","Tapa y cocina a fuego bajo 30 minutos. Sirve con arroz."]],
["p04","principal","Arroz con pollo",45,6,"Fácil",["venezolano","ninos","economico"],
["2 pechugas de pollo en cubos","2 tazas de arroz","4 tazas de caldo de pollo","1 taza de guisantes (opcional)","Sal y ajo al gusto"],
["Dora el pollo en una olla grande con sal y ajo.","Agrega el arroz y el caldo caliente. Tapa y cocina 18 minutos a fuego bajo.","Añade los guisantes, reposa 5 minutos y esponja con un tenedor."]],
["p05","principal","Carne molida guisada con arroz",30,4,"Fácil",["economico","ninos","rapido"],
["500 g de carne molida","1 taza de salsa de tomate","1 cebolla pequeña picada","Sal, ajo y comino al gusto","Arroz blanco cocido para servir"],
["Sofríe la cebolla y agrega la carne. Cocina hasta que pierda el color rosado.","Añade salsa de tomate, sal, ajo y comino. Cocina 10 minutos.","Sirve sobre arroz blanco."]],
["p06","principal","Pasta con albóndigas",40,4,"Fácil",["ninos","economico"],
["400 g de pasta larga","500 g de carne molida","1 huevo","1/3 taza de pan rallado","2 tazas de salsa de tomate","Queso parmesano al gusto","Sal y pimienta al gusto"],
["Mezcla carne, huevo, pan rallado, sal y pimienta. Forma albóndigas.","Dóralas en sartén, agrega la salsa y cocina tapado 15 minutos.","Cocina la pasta, escúrrela y mézclala con la salsa. Sirve con parmesano."]],
["p07","principal","Salmón al horno con limón",25,4,"Fácil",["saludable","celebracion","rapido"],
["4 filetes de salmón","1 limón","2 cucharadas de aceite de oliva o mantequilla","Sal y pimienta al gusto","Arroz o papas para acompañar"],
["Pon el salmón en una bandeja con sal, pimienta, aceite y jugo de limón.","Hornea a 400 °F (200 °C) por 12 a 15 minutos.","Sirve con arroz o papas."]],
["p08","principal","Pollo a la plancha con arroz",25,4,"Fácil",["saludable","rapido","economico"],
["4 pechugas de pollo","Jugo de 1 limón","1 cucharadita de paprika","Sal y pimienta al gusto","Arroz blanco cocido para servir"],
["Sazona el pollo con limón, paprika, sal y pimienta.","Cocina a la plancha 6 minutos por lado.","Deja reposar 5 minutos, rebana y sirve con arroz."]],
["p09","principal","Tacos de pollo",25,4,"Fácil",["ninos","rapido","economico"],
["2 pechugas de pollo en tiras","8 tortillas de harina","1 cucharadita de comino","1 cucharadita de paprika","Queso rallado al gusto","Sal y pimienta al gusto"],
["Sazona el pollo con comino, paprika, sal y pimienta.","Cocina en sartén caliente 8 minutos, hasta dorar.","Calienta las tortillas y arma los tacos con pollo y queso."]],
["p10","principal","Lentejas con arroz",40,4,"Fácil",["saludable","economico"],
["2 tazas de lentejas","1 cebolla pequeña picada","4 tazas de agua o caldo","1 cucharadita de comino","Sal y ajo al gusto","Arroz blanco cocido para servir"],
["Sofríe la cebolla con ajo 3 minutos.","Agrega lentejas, comino y el agua. Cocina 30 minutos.","Ajusta la sal y sirve sobre arroz."]],
["p11","principal","Pizza casera fácil",30,4,"Fácil",["ninos","celebracion","rapido"],
["1 masa de pizza comprada","1 taza de salsa de tomate","2 tazas de queso mozzarella rallado","Jamón o pepperoni al gusto"],
["Estira la masa en una bandeja.","Cubre con salsa, queso y jamón o pepperoni.","Hornea a 475 °F (245 °C) por 12 minutos, hasta dorar el queso."]],
["p12","principal","Pescado empanizado con tostones",30,4,"Fácil",["venezolano","ninos","saludable","rapido"],
["4 filetes de pescado blanco (tilapia o similar)","Jugo de 1 limón","1/2 taza de harina de trigo","2 plátanos verdes","Sal, pimienta y aceite para freír"],
["Sazona el pescado con limón, sal y pimienta. Pásalo por harina.","Fríe los tostones: trozos de plátano 4 minutos, aplasta y fríe de nuevo.","Fríe el pescado 3 minutos por lado. Sirve con tostones y limón."]],

// ---------- POSTRES ----------
["d01","postre","Quesillo venezolano",70,8,"Media",["venezolano","celebracion"],
["1 lata de leche condensada","1 lata de leche entera (usa la misma lata)","5 huevos","1 cucharadita de vainilla","3/4 taza de azúcar para el caramelo"],
["Haz caramelo con el azúcar en el molde y cubre fondo y paredes.","Licúa leche condensada, leche, huevos y vainilla. Vierte en el molde.","Tapa y cocina a baño de María 60 minutos.","Enfría, refrigera 4 horas y desmolda volteando."]],
["d02","postre","Torta tres leches",50,10,"Media",["venezolano","celebracion","ninos"],
["1 caja de mezcla para torta de vainilla","Ingredientes que pide la caja (huevos, aceite, agua)","1 lata de leche condensada","1 lata de leche evaporada","1 taza de crema de leche","Canela en polvo para decorar"],
["Prepara y hornea la torta según la caja.","Mezcla las tres leches. Pincha la torta tibia y báñala poco a poco.","Refrigera al menos 4 horas. Sirve con canela."]],
["d03","postre","Arroz con leche",35,6,"Fácil",["venezolano","economico","ninos"],
["1 taza de arroz","4 tazas de leche","1 taza de agua","3/4 taza de azúcar","1 rama de canela","Canela en polvo para servir"],
["Cocina el arroz en el agua con la rama de canela, 12 minutos.","Agrega la leche y cocina a fuego bajo 15 minutos, removiendo.","Añade el azúcar, cocina 5 minutos más y sirve con canela."]],
["d04","postre","Galletas de chispas de chocolate",30,8,"Fácil",["ninos","celebracion","rapido"],
["1 paquete de masa para galletas de chispas de chocolate","Opcional: 1/2 taza extra de chispas de chocolate"],
["Forma bolitas de masa en una bandeja.","Hornea según el paquete, unos 10 minutos a 375 °F (190 °C).","Deja enfriar 5 minutos: quedan suaves por dentro."]],
["d05","postre","Brownies fáciles",35,8,"Fácil",["ninos","celebracion"],
["1 caja de mezcla para brownies","Ingredientes que pide la caja (huevos, aceite, agua)","1/2 taza de chispas de chocolate (opcional)"],
["Prepara la mezcla según la caja y agrega las chispas.","Hornea en molde cuadrado según la caja, unos 25 minutos.","Enfría antes de cortar en cuadros."]],
["d06","postre","Helado rápido de cambur y chocolate",15,4,"Fácil",["saludable","rapido","ninos","economico"],
["4 cambures (bananas) maduros congelados en trozos","2 cucharadas de cacao en polvo","2 cucharadas de leche","1 cucharada de miel (opcional)"],
["Licúa o procesa el cambur congelado con cacao y leche.","Procesa hasta que quede como helado cremoso.","Sirve de inmediato."]],
["d07","postre","Yogur con fresas y granola",10,4,"Fácil",["saludable","rapido","ninos"],
["2 tazas de yogur natural o griego","2 tazas de fresas picadas","1 taza de granola","2 cucharadas de miel"],
["En vasos, alterna capas de yogur, fresas y granola.","Termina con granola y un hilo de miel. Sirve de inmediato."]],
["d08","postre","Mousse de limón",20,6,"Fácil",["celebracion","rapido","economico"],
["1 lata de leche condensada","1 taza de crema de leche fría","Jugo de 3 limones","Galletas trituradas para decorar (opcional)"],
["Mezcla leche condensada con jugo de limón: espesa sola.","Bate la crema hasta picos suaves e incorpórala suave.","Vierte en copas y refrigera 2 horas."]],
["d09","postre","Torta de piña fácil",45,8,"Fácil",["celebracion","ninos"],
["1 caja de mezcla para torta amarilla o de vainilla","Ingredientes que pide la caja","1 lata de piña en rodajas","1/2 taza de azúcar morena","3 cucharadas de mantequilla derretida"],
["Mezcla mantequilla y azúcar morena en el fondo del molde. Acomoda las rodajas de piña.","Prepara la mezcla de torta y viértela encima.","Hornea según la caja. Voltea caliente sobre un plato."]],
["d10","postre","Panquecas dulces de cambur",20,4,"Fácil",["ninos","economico","rapido"],
["2 cambures (bananas) maduros","2 huevos","1 taza de harina de trigo","1/2 taza de leche","1 cucharadita de polvo de hornear","Miel o sirope para servir"],
["Tritura los cambures y mézclalos con huevos y leche.","Agrega harina y polvo de hornear. No sobremezcles.","Cocina porciones en sartén, 2 minutos por lado. Sirve con miel o sirope."]],
["d11","postre","Gelatina de colores",15,6,"Fácil",["ninos","economico","rapido"],
["2 sobres de gelatina de sabores distintos","4 tazas de agua caliente","2 tazas de agua fría"],
["Prepara el primer sabor según el sobre, vierte en vasos y refrigera 1 hora.","Prepara el segundo sabor y viértelo tibio encima.","Refrigera 2 horas más, hasta cuajar."]],
["d12","postre","Manzanas horneadas con canela",30,4,"Fácil",["saludable","economico","rapido"],
["4 manzanas","4 cucharaditas de miel","1 cucharadita de canela","1/2 taza de agua"],
["Retira el corazón de las manzanas sin atravesarlas.","Rellena con miel y canela. Ponlas en un molde con el agua.","Hornea a 375 °F (190 °C) por 25 minutos, hasta tiernas."]]
];

const RECETAS = RECETAS_BASE.map(function (r) {
  return {
    id: r[0], categoria: r[1], nombre: r[2], tiempo: r[3], porciones: r[4],
    dificultad: r[5], etiquetas: r[6], ingredientes: r[7], pasos: r[8], propia: false
  };
});
