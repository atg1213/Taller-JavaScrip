// Ejercicio 1
let nombre = "Estudiante";
console.log(nombre);

console.log("-----------------------------");

// Ejercicio 2
let edad = 20;
let ciudad = "Madrid";
let esEstudiante = true;
console.log(edad, ciudad, esEstudiante);

console.log("------------------------------");

// Ejercicio 3
console.log(typeof 42);
console.log(typeof "Hola");
console.log(typeof true);
console.log(typeof undefined);

console.log("-------------------------------");

// Ejercicio 4
let a = 10;
let b = 3;
console.log("Suma:",a+b);
console.log("Resta:", a-b);
console.log("Multiplicacion:", a*b);
console.log("Division:", a/b);

console.log("----------------------------");

// Ejercicio 5
nombre = "Ana";
let apellido = "Garcia";
let nombreCompleto = nombre + "" + apellido;
console.log("Nombre completo:", nombreCompleto);

console.log("--------------------------");

// Ejercicio 6
let producto = "Laptop";
let precio = 999;
console.log(`El ${producto} cuesta $${precio}`);
console.log("-------------------------");

// Ejercicio 7
let texto = "25";
console.log("Number():", Number(texto));
console.log("parseInt():", parseInt(texto));
console.log("parseFloat():", parseFloat(texto));

console.log("--------------------------");

// Ejercicio 8
numero = 123;
console.log("String():", String(numero));
console.log("toString():", numero.toString());
console.log("Concatenacion:", numero + "");

console.log("----------------------------");

// Ejercicio 9
console.log("5 + '3' =", 5 + "3");
console.log("'5' + 3 =", "5" + 3);
console.log("5 + 3 =", 5 + 3);

console.log("------------------------------");

// Ejercicio 10
console.log("'10' - 3 =", "10" - 3);
console.log("'10' * 2 =", "10" * 2);
console.log("'10' / 2 =", "10" / 2);

console.log("------------------------------");

// Ejercicio 11
let valor1 = null;
let valor2 = undefined;
let valor3 = Number("abc");
console.log("null:", valor1);
console.log("undefined:", valor2);
console.log("NaN:", valor3);

console.log("-------------------------------");

// Ejercicio 12
precio = 19.99;
let descuento = 0.15;
let precioFinal = precio * (1 - descuento);
console.log("Precio final:", precioFinal);

console.log("-------------------------------");

// Ejercicio 13
numero = 15.789;
console.log("Math.round():", Math.round(numero));
console.log("Math.floor():", Math.floor(numero));
console.log("Math.ceil():", Math.ceil(numero));

console.log("-------------------------------");

// Ejercicio 14
precio = 123.456789;
console.log("Precio formateado:", precio.toFixed(2));
console.log("Tipo del resultado:", typeof precio.toFixed(2));

console.log("---------------------------------");

// Ejercicio 15
console.log("5 == '5':", 5 == "5");
console.log("5 === '5':", 5 === "5");
console.log("true == 1:", true == 1);
console.log("true === 1:", true === 1);

console.log("--------------------------------");

// Ejercicio 16
let radio = 5;
let area = Math.PI * radio * radio;
console.log("Área del círculo:", area);
console.log("Área redondeada:", Math.round(area));

console.log("---------------------------------");

// Ejercicio 17
let textoMixto = "12.34abc";
console.log("parseInt():", parseInt(textoMixto));
console.log("parseFloat():", parseFloat(textoMixto));
console.log("Number():", Number(textoMixto));

console.log("---------------------------------");

// Ejercicio 18
let resultado = (parseFloat("10.5") + parseInt("20.7")) * Number("2");
console.log("Resultado:", resultado);
console.log("Paso a paso:");
console.log("parseFloat('10.5'):", parseFloat("10.5"));
console.log("parseInt('20.7'):", parseInt("20.7"));
console.log("Number('2'):", Number("2"));

console.log("---------------------------------");

// Ejercicio 19
console.log("isNaN(42):", isNaN(42));
console.log("isNaN('42'):", isNaN("42"));
console.log("isNaN('abc'):", isNaN("abc"));
console.log("isNaN(NaN):", isNaN(NaN));

console.log("---------------------------------");

// Ejercicio 20
let numeroTexto1 = "15.5";
let numeroTexto2 = "4.2";

let num1 = parseFloat(numeroTexto1);
let num2 = parseFloat(numeroTexto2);

console.log(`Números: ${num1} y ${num2}`);
console.log(`Suma: ${(num1 + num2).toFixed(2)}`);
console.log(`Resta: ${(num1 - num2).toFixed(2)}`);
console.log(`Multiplicación: ${(num1 * num2).toFixed(2)}`);
console.log(`División: ${(num1 / num2).toFixed(2)}`);
