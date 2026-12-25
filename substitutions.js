// Sustituciones simples y comunes, bilingües. Sin ingredientes rebuscados.
// Formato: [id, [palabras clave ES/EN], nombre ES, nombre EN,
//           [[opción ES, opción EN, nota ES, nota EN], ...]]
// La cantidad equivalente se muestra junto a la cantidad original de la receta.
"use strict";

const SUSTITUCIONES = [
["leche-condensada",["leche condensada","condensed milk"],"Leche condensada","Sweetened condensed milk",[
["Leche evaporada + 3/4 taza de azúcar","Evaporated milk + 3/4 cup sugar","Misma lata de leche evaporada, endulzada. Queda un poco menos espesa.","Same-size can of evaporated milk, sweetened. Slightly less thick."],
["Dulce de leche rebajado con leche","Dulce de leche thinned with milk","Misma cantidad, mezclado con 2-3 cucharadas de leche. Sabor a caramelo.","Same amount, mixed with 2-3 tbsp milk. Caramel flavor."]]],
["leche-evaporada",["leche evaporada","evaporated milk"],"Leche evaporada","Evaporated milk",[
["Leche entera","Whole milk","Misma cantidad. Un poco menos cremosa.","Same amount. Slightly less creamy."],
["Crema de leche rebajada con agua","Heavy cream thinned with water","Mitad crema, mitad agua, misma cantidad total.","Half cream, half water, same total amount."]]],
["crema",["crema de leche","heavy cream"],"Crema de leche","Heavy cream",[
["Yogur griego natural","Plain Greek yogurt","Misma cantidad. Más ácido y espeso; ideal en postres fríos.","Same amount. Tangier and thicker; great in cold desserts."],
["Leche evaporada","Evaporated milk","Misma cantidad. Menos grasa, textura más ligera.","Same amount. Less fat, lighter texture."]]],
["yogur",["yogur","yogurt"],"Yogur","Yogurt",[
["Crema agria (sour cream)","Sour cream","Misma cantidad. Sabor muy parecido, un poco más graso.","Same amount. Very similar flavor, a bit richer."],
["Queso crema rebajado con leche","Cream cheese thinned with milk","Misma cantidad, batiendo con 2 cucharadas de leche.","Same amount, whisked with 2 tbsp milk."]]],
["leche",["leche","milk"],"Leche","Milk",[
["Leche evaporada rebajada con agua","Evaporated milk diluted with water","Mitad leche evaporada, mitad agua, misma cantidad total.","Half evaporated milk, half water, same total amount."],
["Leche de avena de caja","Boxed oat milk","Misma cantidad. Sabor suave, funciona en sopas y postres.","Same amount. Mild flavor, works in soups and desserts."],
["Agua + 1 cucharada de mantequilla","Water + 1 tbsp butter","Misma cantidad de agua. Menos cremoso, pero resuelve.","Same amount of water. Less creamy, but it works."]]],
["caldo",["caldo de pollo","chicken broth","caldo","broth"],"Caldo","Broth",[
["Agua con sal y ajo","Water with salt and garlic","Misma cantidad. Sabor más suave.","Same amount. Milder flavor."],
["Agua de cocer el pollo","Chicken cooking water","Misma cantidad, si cocinaste pollo antes.","Same amount, if you cooked chicken earlier."]]],
["salsa-tomate",["salsa de tomate","tomato sauce"],"Salsa de tomate","Tomato sauce",[
["Tomates en lata licuados","Canned tomatoes, blended","Misma cantidad, con sal y una pizca de azúcar.","Same amount, with salt and a pinch of sugar."],
["Kétchup rebajado con agua","Ketchup thinned with water","Mitad kétchup, mitad agua. Más dulce: baja el azúcar de la receta.","Half ketchup, half water. Sweeter: reduce sugar elsewhere."]]],
["masa-empanadas",["masa para empanadas","empanada dough","pastelito dough"],"Masa para empanadas","Empanada dough",[
["Tortillas de harina","Flour tortillas","Una por empanadita, doblada y sellada con tenedor. Queda más fina y crocante.","One per empanadita, folded and fork-sealed. Thinner and crispier."],
["Masa de pizza comprada, estirada fina","Store-bought pizza dough, rolled thin","Corta discos del mismo tamaño.","Cut discs the same size."]]],
["masa-pizza",["masa de pizza","pizza dough"],"Masa de pizza","Pizza dough",[
["Pan francés o de hamburguesa partido","Split French rolls or burger buns","Mini pizzas: misma salsa y queso, hornea 8 minutos.","Mini pizzas: same sauce and cheese, bake 8 minutes."],
["Tortillas de harina grandes","Large flour tortillas","Pizza fina y crocante, hornea 8-10 minutos.","Thin, crispy pizza, bake 8-10 minutes."]]],
["masa-galletas",["masa para galletas de chispas de chocolate","masa para galletas","cookie dough"],"Masa para galletas","Cookie dough",[
["Galletas de chispas compradas, tibias en el horno 3 minutos","Store-bought chocolate chip cookies, warmed 3 minutes","No es hornear, pero salva el postre.","Not baking, but it saves dessert."]]],
["mezcla-torta",["mezcla para torta","cake mix"],"Mezcla para torta","Cake mix",[
["Torta casera de vainilla: 2 tazas de harina, 1 1/2 tazas de azúcar, 1 cucharada de polvo de hornear, 3 huevos, 1/2 taza de aceite y 1 taza de leche","Homemade vanilla cake: 2 cups flour, 1 1/2 cups sugar, 1 tbsp baking powder, 3 eggs, 1/2 cup oil and 1 cup milk","Mezcla secos, agrega líquidos y hornea igual que la caja.","Mix dry, add wet and bake like the box."]]],
["mezcla-brownies",["mezcla para brownies","brownie mix"],"Mezcla para brownies","Brownie mix",[
["Caseros: 1 taza de harina, 1 taza de azúcar, 1/2 taza de cacao, 2 huevos y 1/2 taza de aceite","Homemade: 1 cup flour, 1 cup sugar, 1/2 cup cocoa, 2 eggs and 1/2 cup oil","Mezcla todo y hornea 25 minutos a 350 °F.","Mix everything and bake 25 minutes at 350 °F."]]],
["queso-parmesano",["parmesano","parmesan"],"Queso parmesano","Parmesan cheese",[
["Queso mozzarella rallado","Shredded mozzarella","Misma cantidad. Se derrite más, sabor más suave.","Same amount. Melts more, milder flavor."],
["Queso cheddar rallado","Shredded cheddar","Misma cantidad. Sabor más fuerte.","Same amount. Stronger flavor."]]],
["queso",["queso","cheese","mozzarella","cheddar"],"Queso","Cheese",[
["Queso mozzarella","Mozzarella cheese","Misma cantidad. Se derrite perfecto.","Same amount. Melts perfectly."],
["Queso fresco","Queso fresco","Misma cantidad. Más suave y menos elástico.","Same amount. Milder and less stretchy."],
["Queso cheddar suave o Monterey Jack","Mild cheddar or Monterey Jack","Misma cantidad. Sabor un poco más marcado.","Same amount. Slightly bolder flavor."]]],
["carne-molida",["carne molida","ground beef"],"Carne molida","Ground beef",[
["Pavo molido","Ground turkey","Misma cantidad. Más ligero; agrega 1 cucharada de aceite al cocinar.","Same amount. Leaner; add 1 tbsp oil when cooking."],
["Pollo molido","Ground chicken","Misma cantidad. Sabor más suave.","Same amount. Milder flavor."]]],
["carne-asar",["carne para mechar","carne para asar","chuck roast","beef for shredding","beef roast"],"Carne para mechar o asar","Beef for shredding or roasting",[
["Cerdo para desmenuzar (pork shoulder)","Pork shoulder","Misma cantidad y mismo tiempo. Queda jugoso y se desmenuza igual.","Same amount and time. Juicy and shreds the same way."],
["Pollo entero o muslos con hueso","Whole chicken or bone-in thighs","Misma cantidad; cocina 45 minutos en vez de 60-90.","Same amount; cook 45 minutes instead of 60-90."]]],
["salmon",["salmón","salmon"],"Salmón","Salmon",[
["Tilapia u otro pescado blanco","Tilapia or other white fish","Mismos filetes, hornea 10-12 minutos. Más suave.","Same fillets, bake 10-12 minutes. Milder."],
["Pechuga de pollo","Chicken breast","Misma cantidad, hornea 20-25 minutos hasta cocinar bien.","Same amount, bake 20-25 minutes until fully cooked."]]],
["pescado",["pescado","tilapia","fish fillets","white fish"],"Pescado blanco","White fish",[
["Pechuga de pollo en filetes finos","Thin chicken breast cutlets","Misma cantidad, fríe 4 minutos por lado hasta cocinar bien.","Same amount, fry 4 minutes per side until fully cooked."],
["Atún en lata escurrido, en croquetas","Canned tuna, drained, as croquettes","Forma croquetas con huevo y pan rallado.","Shape into croquettes with egg and breadcrumbs."]]],
["atun",["atún","tuna"],"Atún","Tuna",[
["Pollo cocido desmenuzado","Shredded cooked chicken","Misma cantidad. Textura parecida, sabor más suave.","Same amount. Similar texture, milder flavor."],
["Huevo cocido picado","Chopped hard-boiled egg","Misma cantidad aproximada, para croquetas o rellenos.","About the same amount, for croquettes or fillings."]]],
["pollo",["pollo","chicken"],"Pollo","Chicken",[
["Pavo (muslos o pechuga)","Turkey (thighs or breast)","Misma cantidad y corte. Sabor muy parecido.","Same amount and cut. Very similar flavor."],
["Cerdo en trozos o chuletas","Pork chunks or chops","Misma cantidad; cocina hasta que esté bien cocido.","Same amount; cook until fully done."]]],
["huevo",["huevo","egg"],"Huevo","Egg",[
["1/4 taza de yogur natural por cada huevo","1/4 cup plain yogurt per egg","En tortas y panquecas: queda húmedo y suave.","In cakes and pancakes: moist and soft."],
["1/2 cambur triturado por cada huevo","1/2 mashed banana per egg","En postres: aporta dulzor, baja un poco el azúcar.","In desserts: adds sweetness, reduce sugar a bit."]]],
["mantequilla",["mantequilla","butter"],"Mantequilla","Butter",[
["Aceite vegetal","Vegetable oil","Usa 3/4 de la cantidad. Textura igual de suave.","Use 3/4 of the amount. Just as soft."],
["Margarina","Margarine","Misma cantidad. Sabor casi igual.","Same amount. Almost the same flavor."]]],
["aceite",["aceite","oil"],"Aceite","Oil",[
["Mantequilla derretida","Melted butter","Misma cantidad. Sabor más rico.","Same amount. Richer flavor."],
["Aceite de oliva","Olive oil","Misma cantidad. Sabor un poco más marcado.","Same amount. Slightly bolder flavor."]]],
["harina",["harina de trigo","harina","all-purpose flour","flour"],"Harina de trigo","All-purpose flour",[
["Harina de avena (avena licuada)","Oat flour (blended oats)","Misma cantidad. Textura un poco más densa.","Same amount. Slightly denser texture."],
["Mezcla de harina sin gluten","Gluten-free flour blend","Misma cantidad, siguiendo el paquete.","Same amount, following the package."]]],
["azucar-morena",["azúcar morena","brown sugar"],"Azúcar morena","Brown sugar",[
["Azúcar blanca","White sugar","Misma cantidad. Menos sabor a caramelo.","Same amount. Less caramel flavor."]]],
["azucar",["azúcar","sugar"],"Azúcar","Sugar",[
["Azúcar morena","Brown sugar","Misma cantidad. Sabor a caramelo.","Same amount. Caramel flavor."],
["Miel","Honey","Usa 3/4 de la cantidad y baja un poco el líquido.","Use 3/4 of the amount and reduce liquid a bit."]]],
["miel",["miel","honey"],"Miel","Honey",[
["Azúcar disuelta en 1 cucharada de agua caliente","Sugar dissolved in 1 tbsp hot water","Misma cantidad de azúcar que de miel.","Same amount of sugar as honey."],
["Sirope de maple o de panquecas","Maple or pancake syrup","Misma cantidad.","Same amount."]]],
["arroz",["arroz o papas","rice or potatoes","arroz","rice"],"Arroz","Rice",[
["Pasta corta cocida","Cooked short pasta","Misma cantidad ya cocida. Cambia la textura, llena igual.","Same amount cooked. Different texture, just as filling."],
["Papas en cubitos cocidas","Cooked diced potatoes","Misma cantidad. Más casero y suave.","Same amount. Homier and softer."]]],
["pasta",["pasta","spaghetti","espagueti"],"Pasta","Pasta",[
["Pasta corta (macarrones o tornillos)","Short pasta (macaroni or rotini)","Misma cantidad, mismo tiempo aproximado.","Same amount, about the same time."],
["Arroz blanco cocido","Cooked white rice","Misma cantidad ya cocido, con la misma salsa.","Same amount cooked, with the same sauce."]]],
["yuca",["yuca"],"Yuca","Yuca (cassava)",[
["Papa cocida y triturada","Cooked mashed potato","Misma cantidad. Más suave, igual de rico.","Same amount. Softer, just as good."],
["Batata o camote cocido","Cooked sweet potato","Misma cantidad. Toque dulce.","Same amount. A touch of sweetness."]]],
["papa",["papa","potato","potatoes"],"Papa","Potato",[
["Yuca cocida","Cooked yuca","Misma cantidad. Textura más firme.","Same amount. Firmer texture."],
["Batata o camote","Sweet potato","Misma cantidad. Toque dulce.","Same amount. A touch of sweetness."]]],
["platano",["plátano","plantain"],"Plátano","Plantain",[
["Papa en rodajas gruesas fritas","Thick fried potato slices","Para acompañar: crocante y salado, sin el dulzor.","As a side: crispy and salty, without the sweetness."],
["Pan tostado con mantequilla","Buttered toast","Si es acompañamiento dulce, resuelve rápido.","If it's a sweet side, this solves it fast."]]],
["cambur",["cambur","banana"],"Cambur (banana)","Banana",[
["Puré de manzana (applesauce)","Applesauce","Misma cantidad en panquecas y postres.","Same amount in pancakes and desserts."],
["Mango maduro triturado","Mashed ripe mango","Misma cantidad. Sabor tropical.","Same amount. Tropical flavor."]]],
["fresas",["fresa","strawberr"],"Fresas","Strawberries",[
["Cambur en rodajas","Sliced banana","Misma cantidad. Más dulce y cremoso.","Same amount. Sweeter and creamier."],
["Arándanos (blueberries)","Blueberries","Misma cantidad.","Same amount."],
["Piña en cubitos","Diced pineapple","Misma cantidad, escurrida si es de lata.","Same amount, drained if canned."]]],
["pina",["piña","pineapple"],"Piña","Pineapple",[
["Duraznos en lata en rodajas","Canned peach slices","Misma cantidad, escurridos. Torta igual de jugosa.","Same amount, drained. Just as juicy a cake."],
["Mango en rodajas","Mango slices","Misma cantidad. Sabor tropical.","Same amount. Tropical flavor."]]],
["aguacate",["aguacate","avocado"],"Aguacate","Avocado",[
["Mayonesa con jugo de limón","Mayonnaise with lemon juice","Misma cantidad aproximada. Cremoso, sin el sabor a aguacate.","About the same amount. Creamy, without avocado flavor."],
["Queso crema suave","Soft cream cheese","Misma cantidad. Más espeso y ácido suave.","Same amount. Thicker with mild tang."]]],
["auyama",["auyama","calabaza","squash","pumpkin"],"Auyama o calabaza","Squash or pumpkin",[
["Batata o camote","Sweet potato","Misma cantidad. Crema igual de suave y dulce.","Same amount. Just as smooth and sweet a soup."],
["Papa","Potato","Misma cantidad. Crema más neutra.","Same amount. More neutral soup."]]],
["limon",["limón","lemon"],"Limón","Lemon",[
["Lima (lime)","Lime","Misma cantidad. Sabor casi igual.","Same amount. Almost the same flavor."],
["Vinagre blanco","White vinegar","Usa la mitad de la cantidad.","Use half the amount."]]],
["mayonesa",["mayonesa","mayonnaise","mayo"],"Mayonesa","Mayonnaise",[
["Yogur griego natural","Plain Greek yogurt","Misma cantidad. Más ligero y ácido.","Same amount. Lighter and tangier."],
["Crema agria (sour cream)","Sour cream","Misma cantidad. Sabor muy parecido.","Same amount. Very similar flavor."]]],
["mostaza",["mostaza","mustard"],"Mostaza","Mustard",[
["Mayonesa con un chorrito de limón","Mayonnaise with a squeeze of lemon","Misma cantidad. Sin el picor de la mostaza.","Same amount. Without mustard's bite."],
["Omitirla","Skip it","La receta queda bien sin ella.","The recipe works fine without it."]]],
["granola",["granola"],"Granola","Granola",[
["Cereal crocante triturado","Crushed crunchy cereal","Misma cantidad.","Same amount."],
["Galletas trituradas","Crushed cookies","Misma cantidad. Más dulce.","Same amount. Sweeter."]]],
["chispas",["chispas de chocolate","chocolate chips"],"Chispas de chocolate","Chocolate chips",[
["Chocolate en trocitos","Chopped chocolate bar","Misma cantidad.","Same amount."],
["Pasas","Raisins","Misma cantidad. Dulzor distinto, igual de rico.","Same amount. Different sweetness, just as good."]]],
["cacao",["cacao","cocoa"],"Cacao en polvo","Cocoa powder",[
["Chocolate derretido","Melted chocolate","El doble de cantidad y baja un poco el azúcar.","Double the amount and reduce sugar a bit."]]],
["gelatina",["gelatina","gelatin","jell-o"],"Gelatina","Gelatin dessert",[
["Pudín instantáneo de caja","Instant pudding mix","Sigue la caja; capas cremosas en vez de gelatina.","Follow the box; creamy layers instead of gelatin."]]],
["caraotas",["caraotas","black beans"],"Caraotas negras","Black beans",[
["Frijoles rojos de lata","Canned red beans","Misma cantidad, escurridos.","Same amount, drained."],
["Lentejas cocidas","Cooked lentils","Misma cantidad. Textura más suave.","Same amount. Softer texture."]]],
["lentejas",["lentejas","lentils"],"Lentejas","Lentils",[
["Caraotas o frijoles rojos de lata","Canned black or red beans","Misma cantidad ya cocidos; calienta 10 minutos.","Same amount cooked; heat 10 minutes."]]],
["guisantes",["guisantes","peas"],"Guisantes","Peas",[
["Omitirlos","Skip them","El plato queda bien sin ellos.","The dish works fine without them."]]],
["cebolla",["cebolla","onion"],"Cebolla","Onion",[
["Cebollín picado","Chopped green onions","Misma cantidad aproximada. Sabor más suave.","About the same amount. Milder flavor."],
["1 cucharadita de ajo en polvo y omitir la cebolla","1 tsp garlic powder and skip the onion","Da sabor sin cebolla.","Adds flavor without onion."]]],
["ajo",["ajo","garlic"],"Ajo","Garlic",[
["Ajo en polvo","Garlic powder","1/4 cucharadita por cada diente.","1/4 tsp per clove."],
["Omitirlo","Skip it","Sabor más suave, la receta funciona igual.","Milder flavor, recipe still works."]]],
["tortillas",["tortilla"],"Tortillas","Tortillas",[
["Pan de hamburguesa","Burger buns","Un pan por taco: sándwich de pollo, igual de rico.","One bun per taco: a chicken sandwich, just as good."],
["Pan pita","Pita bread","Misma cantidad, caliéntalo un poco.","Same amount, warm it a little."]]],
["pan-rallado",["pan rallado","breadcrumbs"],"Pan rallado","Breadcrumbs",[
["Galletas saladas trituradas","Crushed saltine crackers","Misma cantidad.","Same amount."],
["Avena molida","Ground oats","Misma cantidad. Textura un poco más suave.","Same amount. Slightly softer texture."]]],
["jamon",["jamón","chopped ham","sliced ham","ham or pepperoni","pepperoni"],"Jamón o pepperoni","Ham or pepperoni",[
["Pollo cocido picado","Chopped cooked chicken","Misma cantidad.","Same amount."],
["Salchicha en rodajas","Sliced sausage","Misma cantidad. Sabor más marcado.","Same amount. Bolder flavor."]]],
["vainilla",["vainilla","vanilla"],"Vainilla","Vanilla",[
["Una pizca de canela","A pinch of cinnamon","Da aroma dulce parecido.","Gives a similar sweet aroma."],
["Omitirla","Skip it","El postre queda bien sin ella.","The dessert works fine without it."]]],
["canela",["canela","cinnamon"],"Canela","Cinnamon",[
["Una pizca de nuez moscada","A pinch of nutmeg","Aroma cálido parecido, usa poquita.","Similar warm aroma, use just a little."],
["Vainilla","Vanilla","1/2 cucharadita en vez de la canela.","1/2 tsp instead of the cinnamon."]]
],
["salsa-rosada",["salsa rosada","pink sauce"],"Salsa rosada","Pink sauce",[
["Mayonesa + kétchup en partes iguales","Equal parts mayonnaise and ketchup","Misma cantidad total. Es la salsa rosada clásica.","Same total amount. The classic pink sauce."],
["Yogur natural + kétchup","Plain yogurt + ketchup","Misma cantidad total. Más ligera y ácida.","Same total amount. Lighter and tangier."]]],
["manzana",["manzana","apple"],"Manzana","Apple",[
["Pera","Pear","Misma cantidad. Igual de jugosa al hornear.","Same amount. Just as juicy when baked."],
["Durazno","Peach","Misma cantidad. Más dulce y suave.","Same amount. Sweeter and softer."]]],
["polvo-hornear",["polvo de hornear","baking powder"],"Polvo de hornear","Baking powder",[
["1/4 cucharadita de bicarbonato + 1 cucharadita de jugo de limón por cada cucharadita","1/4 tsp baking soda + 1 tsp lemon juice per teaspoon","Esponja casi igual en panquecas y tortas.","Rises almost the same in pancakes and cakes."]]],
["comino",["ajo y comino","garlic and cumin","comino","cumin"],"Comino","Cumin",[
["Paprika ahumada o dulce","Smoked or sweet paprika","Misma cantidad. Sabor distinto, igual de casero.","Same amount. Different flavor, just as homey."],
["Omitirlo","Skip it","El plato queda bien sin él.","The dish works fine without it."]]],
["paprika",["paprika","pimentón dulce"],"Paprika","Paprika",[
["Comino","Cumin","Misma cantidad. Sabor más terroso.","Same amount. Earthier flavor."],
["Omitirla","Skip it","Solo cambia el color y un toque de sabor.","Only the color and a hint of flavor change."]]],
["pan",["panes tipo francés","pan tostado","pan francés","toast","french rolls","burger buns"],"Pan","Bread",[
["Tortillas de harina tostadas","Toasted flour tortillas","Una por porción de pan. Crocante y simple.","One per serving of bread. Crispy and simple."],
["Galletas saladas","Saltine crackers","Para untar y acompañar.","For scooping and serving alongside."]]],
["galletas",["galletas trituradas","crushed cookies"],"Galletas trituradas","Crushed cookies",[
["Granola","Granola","Misma cantidad. Más crocante.","Same amount. Crunchier."],
["Cereal triturado con una pizca de azúcar","Crushed cereal with a pinch of sugar","Misma cantidad.","Same amount."]]]
,
["cerdo",["chuletas de cerdo","lomo de cerdo","costillas de cerdo","pernil","cerdo","pork chops","pork loin","pork ribs","pork shoulder","pork"],"Cerdo","Pork",[
["Pechuga o muslos de pollo","Chicken breast or thighs","Misma cantidad. Cocina un poco menos tiempo.","Same amount. Cooks a little faster."],
["Carne molida o en trozos","Ground beef or beef chunks","Misma cantidad. Sabor más fuerte.","Same amount. Stronger flavor."]]],
["salchicha",["salchichas","salchicha","sausages","hot dogs","hot dog"],"Salchichas","Sausages / hot dogs",[
["Jamón en cubos","Cubed ham","Misma cantidad. Ya viene cocido: agrégalo al final.","Same amount. Already cooked: add it at the end."],
["Pollo en cubos sazonado","Seasoned cubed chicken","Misma cantidad. Cocínalo bien antes de mezclar.","Same amount. Cook it through before mixing."]]],
["tocino",["tocineta","tocino","bacon"],"Tocineta","Bacon",[
["Jamón picado dorado en sartén","Chopped ham, browned in a skillet","Misma cantidad. Menos grasa, sabor parecido.","Same amount. Less fat, similar flavor."],
["Omitirla y agregar 1 cucharada de mantequilla","Skip it and add 1 tbsp butter","Para el sabor graso de la receta.","For the rich flavor in the recipe."]]],
["queso-crema",["queso crema","cream cheese"],"Queso crema","Cream cheese",[
["Yogur griego espeso","Thick Greek yogurt","Misma cantidad. Más ácido y ligero.","Same amount. Tangier and lighter."],
["Crema agria","Sour cream","Misma cantidad. Textura más suelta.","Same amount. Looser texture."]]],
["crema-agria",["crema agria","sour cream"],"Crema agria","Sour cream",[
["Yogur natural","Plain yogurt","Misma cantidad. Sabor muy parecido.","Same amount. Very similar flavor."],
["Mayonesa con jugo de limón","Mayonnaise with lemon juice","Misma cantidad. Más cremosa.","Same amount. Creamier."]]],
["queso-cheddar",["queso amarillo","queso cheddar","cheddar"],"Queso amarillo","Cheddar cheese",[
["Queso mozzarella rallado","Shredded mozzarella","Misma cantidad. Se derrite igual de bien.","Same amount. Melts just as well."],
["Queso fresco rallado","Shredded queso fresco","Misma cantidad. Menos salado.","Same amount. Less salty."]]],
["salsa-bbq",["salsa bbq","bbq sauce"],"Salsa BBQ","BBQ sauce",[
["Kétchup + azúcar morena + mostaza","Ketchup + brown sugar + mustard","Mezcla 1/2 taza de kétchup, 2 cucharadas de azúcar morena y 1 cucharadita de mostaza.","Mix 1/2 cup ketchup, 2 tbsp brown sugar and 1 tsp mustard."],
["Salsa de tomate con miel","Tomato sauce with honey","Misma cantidad de salsa y 1 cucharada de miel.","Same amount of sauce plus 1 tbsp honey."]]],
["ketchup",["kétchup","ketchup"],"Kétchup","Ketchup",[
["Salsa de tomate con azúcar","Tomato sauce with sugar","Misma cantidad de salsa y 1 cucharadita de azúcar.","Same amount of sauce plus 1 tsp sugar."],
["Salsa rosada","Pink sauce","Mayonesa con un toque de salsa de tomate.","Mayonnaise with a touch of tomato sauce."]]],
["pan-sandwich",["pan de sándwich","pan de molde","sandwich bread","pan de perro caliente","hot dog buns","pan de hamburguesa","burger buns"],"Pan de sándwich","Sandwich bread",[
["Tortillas de harina","Flour tortillas","Arma wraps en vez de sándwiches.","Make wraps instead of sandwiches."],
["Pan francés partido","Split French rolls","Mismo relleno, pan más crocante.","Same filling, crustier bread."]]],
["frijoles",["frijoles","caraotas","beans","black beans"],"Frijoles / caraotas","Beans",[
["Lentejas cocidas","Cooked lentils","Misma cantidad. Se cocinan rápido y sin remojo.","Same amount. They cook fast with no soaking."],
["Garbanzos en lata","Canned chickpeas","Misma cantidad, escurridos.","Same amount, drained."]]],
["pasta-corta",["macarrones","penne","pasta corta","macaroni","fideos","noodles"],"Pasta corta","Short pasta",[
["Espagueti partido en trozos","Spaghetti broken into pieces","Misma cantidad. Se cocina en el mismo tiempo.","Same amount. Cooks in the same time."],
["Arroz blanco cocido","Cooked white rice","Misma cantidad ya cocido. Cambia la textura, igual de rico.","Same amount, already cooked. Different texture, just as good."]]]
];
