/* Ejercicio 1 */
// Una tienda vendió 3 productos durante el día:
// • Producto A: $1250.75
// • Producto B: $890.50
// • Producto C: $2340.25
// Calcular el total de ventas, el promedio de venta por producto, y mostrar el total redondeado a 2 decimales.
const productoA = 1250.75;
const productoB = 890.50;
const productoC = 2340.25;
const totalVentas = (productoA + productoB + productoC);
const promedioVentas = (totalVentas / 3);

console.log(`producto A: $${productoA}`);
console.log(`producto B: $${productoB}`);
console.log(`producto C: $${productoC}`);
console.log(`Total de ventas: $${totalVentas}`);
console.log(`Promedio de ventas: $${promedioVentas.toFixed(2)}`);

console.log("-------------------------------");

/* Ejercicio 2 */
// El termómetro marca 77 grados Fahrenheit. Convertir esta temperatura a grados Celsius usando la fórmula: C = (F - 32) × 5/9
// Mostrar el resultado redondeado a 1 decimal.
const gradosF = 77;
const gradosC = (gradosF - 32) * 5 / 9;
console.log("Temperatura en Farenheit:", gradosF,"°F");
console.log("Temperatura en Celsius:", gradosC.toFixed(1),"°C");

console.log("-------------------------------");

/* Ejercicio 3 */
// Generar 5 números aleatorios para un boleto de lotería. Cada número debe estar entre 1 y 50 (inclusive).
// Mostrar los números generados en el formato: "Números de lotería: 15, 32, 8, 41, 27"
let numero1 = Math.floor(Math.random() * 50) + 1; 
let numero2 = Math.floor(Math.random() * 50) + 1; 
let numero3 = Math.floor(Math.random() * 50) + 1; 
let numero4 = Math.floor(Math.random() * 50) + 1; 
let numero5 = Math.floor(Math.random() * 50) + 1;

console.log(`Numeros para la loteria: ${numero1}, ${numero2}, ${numero3}, ${numero4}, ${numero5}`);

console.log("-------------------------------");

/* Ejercicio 4 */
// Un cliente tiene $5000 ahorrados en un banco que paga 3.5% de interés anual simple.
// Calcular cuánto dinero tendrá después de 2 años.
// Fórmula: Monto Final = Capital + (Capital × Tasa × Tiempo)
const capital = 5000;
const tasa = 3.5 / 100;//0.035
const tiempo = 2; 
const interes = capital * tasa * tiempo;
const montoFinal = capital + interes;
console.log(`Capital inicial: $${capital}`);
console.log(`Tasa de interés: ${(tasa * 100).toFixed(2)}% Anual`);
console.log(`Tiempo: ${tiempo} años`);
console.log(`Interés ganado: $${interes.toFixed(2)}`);
console.log(`Monto final después de ${tiempo} años: $${montoFinal}`);

console.log("-------------------------------");

/* Ejercicio 5 */
// Convertir el número decimal 42 a:
// • Sistema binario (base 2)
// • Sistema octal (base 8)
// • Sistema hexadecimal (base 16)
const numeroDecimal = 42;
const numeroBinario = numeroDecimal.toString(2);
const numeroOctal = numeroDecimal.toString(8);
const numeroHexadecimal = numeroDecimal.toString(16).toUpperCase();
console.log(`Número decimal: ${numeroDecimal}`);
console.log(`Número en binario: ${numeroBinario}`); 
console.log(`Número en octal: ${numeroOctal}`);
console.log(`Número en hexadecimal: ${numeroHexadecimal}`);

console.log("-------------------------------");

/* Ejercicio 6 */
// Un círculo tiene un radio de 7.5 metros.
// Calcular su área y perímetro.
// Fórmulas:
// • Área = π × radio²
// • Perímetro = 2 × π × radio
// Mostrar los resultados con 2 decimales.
const radio = 7.5;
const pi = Math.PI;
const area = pi * Math.pow(radio, 2);
const perimetro = 2 * pi * radio;
console.log(`Radio del círculo: ${radio} metros`);
console.log(`Área del círculo: ${area.toFixed(2)} metros cuadrados`);
console.log(`Perímetro del círculo: ${perimetro.toFixed(2)} metros`);

console.log("-------------------------------");

/* Ejercicio 7 */
/* Analizar estos valores: 42, "123", NaN, 3.14, "texto", Infinity, 0
Para cada valor, determinar si:
• Es de tipo número
• Es un número finito
• Es un número entero */
let valor1 = 42;
let valor2 = "123";
let valor3 = NaN;
let valor4 = 3.14;
let valor5 = "texto";
let valor6 = Infinity;
let valor7 = 0;
console.log("Analizando valor1");
console.log("Es numero:", typeof valor1 === "number");
console.log("Es finito:", Number.isFinite(valor1));
console.log("Es entero:", Number.isInteger(valor1));
console.log("-------------------------------");
console.log("Analizando valor2");
console.log("Es numero:", typeof valor2 === "number");
console.log("Es finito:", Number.isFinite(valor2));
console.log("Es entero:", Number.isInteger(valor2));
console.log("-------------------------------");
console.log("Analizando valor3");
console.log("Es numero:", typeof valor3 === "number");
console.log("Es finito:", Number.isFinite(valor3));
console.log("Es entero:", Number.isInteger(valor3));
console.log("-------------------------------");
console.log("Analizando valor4");
console.log("Es numero:", typeof valor4 === "number");
console.log("Es finito:", Number.isFinite(valor4));
console.log("Es entero:", Number.isInteger(valor4));
console.log("-------------------------------");
console.log("Analizando valor5");
console.log("Es numero:", typeof valor5 === "number");
console.log("Es finito:", Number.isFinite(valor5));
console.log("Es entero:", Number.isInteger(valor5));
console.log("-------------------------------");
console.log("Analizando valor6");
console.log("Es numero:", typeof valor6 === "number");
console.log("Es finito:", Number.isFinite(valor6));
console.log("Es entero:", Number.isInteger(valor6));
console.log("-------------------------------");
console.log("Analizando valor7");
console.log("Es numero:", typeof valor7 === "number");
console.log("Es finito:", Number.isFinite(valor7));
console.log("Es entero:", Number.isInteger(valor7));

console.log("-------------------------------");

/* Ejercicio 8 */
/* Analizar este texto: " Aprender JavaScript es muy Divertido "

Mostrar:
• Longitud original (con espacios)
• Texto sin espacios al inicio y final
• Longitud sin espacios extra
• Texto en mayúsculas
• Texto en minúsculas
• Primer y último carácter (del texto limpio) */
const texto = " Aprender JavaScript es muy Divertido "; 
const textoLimpio = texto.trim();
console.log('Texto original:"' + texto + "'");
console.log("Longitud original:" + texto.length);
console.log('Texto Limpio:" ' + textoLimpio + '"');
console.log("Longitud Limpia:" + textoLimpio.length);
console.log('Texto en mayúsculas:" ' + textoLimpio.toUpperCase() + '"');
console.log('Texto en minúsculas:"' + textoLimpio.toLowerCase() + '"');
console.log("Primer carácter:" + textoLimpio[0]);
console.log("Último carácter:" + textoLimpio[textoLimpio.length - 1]);

console.log("-------------------------------");

/* Ejercicio 9 */
/* En el texto "JavaScript es genial y JavaScript es poderoso", buscar información sobre la palabra "JavaScript":
Encontrar:
• Posición de la primera aparición
• Posición de la última aparición
• Si el texto contiene "genial"
• Si el texto empieza con "JavaScript"
• Si el texto termina con "poderoso" */
const frase = "JavaScript es genial y JavaScript es poderoso";
console.log(`Frase: "${frase}"`);
console.log('Primera aparición de "JavaScript": posición ' + frase.indexOf("JavaScript"));
console.log('Última aparición de "JavaScript": posición ' + frase.lastIndexOf("JavaScript"));
console.log('¿Contiene "genial"? ' + frase.includes("genial"));
console.log('¿Empieza con "JavaScript"? ' + frase.startsWith("JavaScript"));
console.log('¿Termina con "poderoso"? ' + frase.endsWith("poderoso"));

console.log("-------------------------------");

/* Ejercicio 10 */
/* De la cadena "Juan Carlos Pérez González", extraer:
• El primer nombre (primeras 4 letras)
• El segundo nombre (letras de la posición 5 a 11)
• Los apellidos (desde la posición 13 hasta el final)
• Las últimas 8 letras
• Solo la palabra "Pérez" (posición 13 a 17) */
const cadena = "Juan Carlos Pérez González";
const primerNombre = cadena.slice(0, 4);
const segundoNombre = cadena.slice(5, 11);
const apellidos = cadena.slice(13);
const ultimasLetras = cadena.slice(-8);
const apellidoPerez = cadena.slice(12, 17);
console.log(`Nombre completo: "${cadena}"`);
console.log(`Primer nombre: "${primerNombre}"`);
console.log(`Segundo nombre: "${segundoNombre}"`);
console.log(`Apellidos: "${apellidos}"`);
console.log(`Últimas 8 letras: "${ultimasLetras}"`);
console.log(`Palabra "Pérez": "${apellidoPerez}"`);

console.log("-------------------------------");

/* Ejercicio 11 */
/* Corregir este texto con errores: "Me gusta Python. Python es facil. Python es rapido."

Cambios requeridos:
• Cambiar todas las apariciones de "Python" por "JavaScript"
• Cambiar "facil" por "fácil"
• Cambiar "rapido" por "rápido"

Mostrar el texto original y el corregido. */
const textoConErrores = "Me gusta Python. Python es facil. Python es rapido.";
const textoCorregido = textoConErrores
    .replace(/Python/g, "JavaScript")
    .replace("facil", "fácil")
    .replace("rapido", "rápido");
console.log(`Texto original: "${textoConErrores}"`);
console.log(`Texto corregido: "${textoCorregido}"`);

console.log("-------------------------------");

/* Ejercicio 12 */
/* Procesar esta lista de compras como texto: "pan,leche,huevos,queso,manzanas"
Realizar las siguientes tareas:
• Convertirla en elementos separados
• Contar cuántos productos hay
• Mostrar cada producto en una línea
• Crear una nueva lista separada por " - " */
const listaCompras = "pan,leche,huevos,queso,manzanas";
const productos = listaCompras.split(",");      
console.log(`Lista de compras original: "${listaCompras}"`);
console.log(`Cantidad de productos: ${productos.length}`);
productos.forEach((producto, index) => {
    console.log(`Producto ${index + 1}: ${producto}`);
});
const nuevaLista = productos.join(" - ");
console.log(`Nueva lista separada por guion: " ${nuevaLista} "`);   

console.log("-------------------------------");

/* Ejercicio 13 */
/* Crear mensajes personalizados usando estos datos:
• Nombre: "María"
• Edad: 25
• Ciudad: "Barcelona"
• Profesión: "Diseñadora"
Generar estos mensajes usando template literals:
• Saludo personal
• Información completa
• Mensaje de años hasta jubilación (65 años) */
const nombre = "María";
const edad = 25;
const ciudad = "Barcelona";
const profesion = "Diseñadora";
console.log(`Hola, ${nombre}!`);
console.log(`Tienes ${edad} años, vives en ${ciudad} y trabajas como ${profesion}.`);
const añosHastaJubilacion = 65 - edad;
console.log(`Te quedan ${añosHastaJubilacion} años hasta la jubilación.`);

console.log("-------------------------------");

/* Ejercicio 14 */
/* Formatear estos códigos:
• Número de factura: "7" → debe quedar "F-007"
• Código de producto: "42" → debe quedar "PROD-0042"
• ID de usuario: "123" → debe quedar "USER-00123"
También crear un separador de 30 guiones y repetir "¡OFERTA!" 3 veces. */

const numeroFactura = "7";
const codigoProducto = "42";
const idUsuario = "123";
const facturaFormateada = `F-${numeroFactura.padStart(3, '0')}`;
const productoFormateado = `PROD-${codigoProducto.padStart(4, '0')}`;
const usuarioFormateado = `USER-${idUsuario.padStart(5, '0')}`;
const separador = '-'.repeat(30);   
console.log(`Número de factura: ${facturaFormateada}`);
console.log(`Código de producto: ${productoFormateado}`);   
console.log(`ID de usuario: ${usuarioFormateado}`);
console.log(separador);
console.log('¡OFERTA! '.repeat(3).trim());
console.log(separador);

console.log("-------------------------------");

/* Ejercicio 15 */
/* Un usuario ingresa estos valores como texto: "15" y "8"
Mostrar qué pasa cuando:
• Se suman con el operador +
• Se restan con el operador -
• Se multiplican con el operador *
• Se dividen con el operador /
• Se convierten a número y luego se suman */
const valor1Texto = "15";
const valor2Texto = "8";
console.log(`Valores ingresados: "${valor1Texto}" y "${valor2Texto}"`);
console.log(`Suma con +: ${valor1Texto + valor2Texto}`);
console.log(`Resta con -: ${valor1Texto - valor2Texto}`);
console.log(`Multiplicación con *: ${valor1Texto * valor2Texto}`);
console.log(`División con /: ${valor1Texto / valor2Texto}`);
const valor1Numero = Number(valor1Texto);
const valor2Numero = Number(valor2Texto);
console.log(`Suma convertidos a número: ${valor1Numero + valor2Numero}`);

console.log("-------------------------------");

/* Ejercicio 16 */
/* Analizar estos valores para ver si JavaScript los considera verdaderos o falsos:
• 0
• ""
• "0"
• "false"
• null
• undefined
• []
• {}
Para cada uno, mostrar si es verdadero o falso usando el operador ! */
let valor1 = 0;
let valor2 = "";
let valor3 = "0";
let valor4 = "false";
let valor5 = null;
let valor6 = undefined;
let valor7 = [];
let valor8 = {};

console.log("El valor " + valor1 + " es: " + (!!valor1 ? "verdadero" : "falso"));
console.log('El valor "' + valor2 + '" es: ' + (!!valor2 ? "verdadero" : "falso"));
console.log('El valor "' + valor3 + '" es: ' + (!!valor3 ? "verdadero" : "falso"));
console.log('El valor "' + valor4 + '" es: ' + (!!valor4 ? "verdadero" : "falso"));
console.log("El valor " + valor5 + " es: " + (!!valor5 ? "verdadero" : "falso"));
console.log("El valor " + valor6 + " es: " + (!!valor6 ? "verdadero" : "falso"));
console.log("El valor [] es: " + (!!valor7 ? "verdadero" : "falso"));
console.log("El valor {} es: " + (!!valor8 ? "verdadero" : "falso"));


console.log("-------------------------------");

/* Ejercicio 17 */
/* Comparar estos pares de valores usando == y === para entender la diferencia:
• 5 y "5"
• true y 1
• false y 0
• null y undefined
• "" y 0
Para cada par, mostrar el resultado de ambas comparaciones. */
const a1 = 5, b1 = "5";
const a2 = true, b2 = 1;
const a3 = false, b3 = 0;
const a4 = null, b4 = undefined;
const a5 = "", b5 = 0;

console.log("Comparando " + a1 + ' y "' + b1 + '":');
console.log("- Con == (con conversión): " + (a1 == b1));
console.log("- Con === (sin conversión): " + (a1 === b1));

console.log("\nComparando " + a2 + " y " + b2 + ":");
console.log("- Con == (con conversión): " + (a2 == b2));
console.log("- Con === (sin conversión): " + (a2 === b2));

console.log("\nComparando " + a3 + " y " + b3 + ":");
console.log("- Con == (con conversión): " + (a3 == b3));
console.log("- Con === (sin conversión): " + (a3 === b3));

console.log("\nComparando " + a4 + " y " + b4 + ":");
console.log("- Con == (con conversión): " + (a4 == b4));
console.log("- Con === (sin conversión): " + (a4 === b4));

console.log('\nComparando "' + a5 + '" y ' + b5 + ':');
console.log("- Con == (con conversión): " + (a5 == b5));
console.log("- Con === (sin conversión): " + (a5 === b5));

console.log("-------------------------------");

/* Ejercicio 18 */
/* Tomar el valor "42" y convertirlo a:
• Número usando Number()
• Número usando el operador +
• Número usando parseInt()
• Booleano usando Boolean()
• Booleano usando !!
También tomar el número 0 y convertirlo a string y booleano. */
const valor = "42";
const numeroConNumber = Number(valor);
const numeroConSuma = +valor;
const numeroConParseInt = parseInt(valor);
const booleanoConBoolean = Boolean(valor);
const booleanoConDobleNegacion = !!valor;
const numeroCero = 0;
const stringCero = String(numeroCero);
const booleanoCero = Boolean(numeroCero);
console.log(`Valor original: "${valor}"`);
console.log(`Número con Number(): ${numeroConNumber}`);
console.log(`Número con operador +: ${numeroConSuma}`);
console.log(`Número con parseInt(): ${numeroConParseInt}`);
console.log(`Booleano con Boolean(): ${booleanoConBoolean}`);
console.log(`Booleano con !!: ${booleanoConDobleNegacion}`);
console.log(`Número cero: ${numeroCero}`);
console.log(`String de cero: "${stringCero}"`);
console.log(`Booleano de cero: ${booleanoCero}`);

console.log("-------------------------------");

/* Ejercicio 19 */
/* JavaScript a veces hace cosas raras con las conversiones. Calcular y explicar qué pasa en estas operaciones:
• true + true
• "5" - "2"
• "5" + 2
• "5" * "2"
• [] + []
• [] + {}
• "10" - 5 + "3" */
const operacion1 = true + true; 
const operacion2 = "5" - "2"; 
const operacion3 = "5" + 2; 
const operacion4 = "5" * "2";    
const operacion5 = [] + []; 
const operacion6 = [] + {}; 
const operacion7 = "10" - 5 + "3"; 
console.log(`true + true = ${operacion1}`);
console.log(`"5" - "2" = ${operacion2}`);
console.log(`"5" + 2 = "${operacion3}"`);
console.log(`"5" * "2" = ${operacion4}`);
console.log(`[] + [] = "${operacion5}"`);
console.log(`[] + {} = "${operacion6}"`);
console.log(`"10" - 5 + "3" = "${operacion7}"`); 

console.log("-------------------------------");

/* Ejercicio 20 */
/* Crear un analizador que tome cualquier valor y muestre:
• Su valor original
• Su tipo usando typeof
• Cómo se ve convertido a string
• Cómo se ve convertido a número
• Cómo se ve convertido a booleano
Analizar estos valores: 42, "texto", null, undefined, [] */
const valorA = 42;
const valorB = "texto";
const valorC = null;
const valorD = undefined;
const valorE = [];

console.log("=== ANALIZANDO: " + valorA + " ===");
console.log("Tipo: " + typeof valorA);
console.log('Como string: "' + String(valorA) + '"');
console.log("Como número: " + Number(valorA));
console.log("Como booleano: " + Boolean(valorA));

console.log('\n=== ANALIZANDO: "' + valorB + '" ===');
console.log("Tipo: " + typeof valorB);
console.log('Como string: "' + String(valorB) + '"');
console.log("Como número: " + Number(valorB));
console.log("Como booleano: " + Boolean(valorB));

console.log("\n=== ANALIZANDO: " + valorC + " ===");
console.log("Tipo: " + typeof valorC);
console.log('Como string: "' + String(valorC) + '"');
console.log("Como número: " + Number(valorC));
console.log("Como booleano: " + Boolean(valorC));

console.log("\n=== ANALIZANDO: " + valorD + " ===");
console.log("Tipo: " + typeof valorD);
console.log('Como string: "' + String(valorD) + '"');
console.log("Como número: " + Number(valorD));
console.log("Como booleano: " + Boolean(valorD));

console.log("\n=== ANALIZANDO: [] ===");
console.log("Tipo: " + typeof valorE);
console.log('Como string: "' + String(valorE) + '"');
console.log("Como número: " + Number(valorE));
console.log("Como booleano: " + Boolean(valorE));

















