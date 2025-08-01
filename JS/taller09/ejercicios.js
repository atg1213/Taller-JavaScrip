/* Ejercicio 1 */
/* Utilice un ciclo for para imprimir todos los números del 1 al 15. */
for (let i = 1; i <= 15; i++) {
    console.log(i);
}   

console.log("---------------------------------");

/* Ejercicio 2 */
/* Utilice un ciclo for para imprimir solo los números pares del 2 al 20. */
for (let i = 2; i <= 20; i += 2) {
    console.log(i);
}

console.log("---------------------------------");

/* Ejercicio 3 */
/* Utilice un ciclo for para hacer una cuenta regresiva desde 10 hasta 1, luego imprima "¡Despegue!" */
for (let i = 10; i >= 1; i--) {
    console.log(i);
}   
console.log("¡Despegue!");

console.log("---------------------------------");

/* Ejercicio 4 */
/* Utilice un ciclo for para generar la tabla de multiplicar del 7 (del 1 al 10). */
for (let i = 1; i <= 10; i++) {
    console.log(`7 x ${i} = ${7 * i}`);
}   

console.log("---------------------------------");

/* Ejercicio 5 */
/* Utilice un ciclo for para calcular la suma de todos los números del 1 al 100. */
let suma = 0;
for (let i = 1; i <= 100; i++) {
    suma += i;
}   
console.log(`La suma de los números del 1 al 100 es: ${suma}`);

console.log("---------------------------------");

/* Ejercicio 6 */
/* Tiene el número 128. Utilice un ciclo while para dividirlo entre 2 hasta que sea menor o igual a 1. Cuente cuántas divisiones hizo. */
let numero = 128;
let divisiones = 0;   
while (numero > 1) {
    numero = numero / 2;
    divisiones++;  
console.log(`Divisiones ${divisiones}:${numero}`);
}
console.log(`Total de divisiones: ${divisiones}`);

console.log("---------------------------------");

/* Ejercicio 7 */
/* Utilice un ciclo while para imprimir todos los números impares menores a 25. */
let numeroImpar = 1;
while (numeroImpar < 25) {
    console.log(numeroImpar);
    numeroImpar += 2; // Incrementa de 2 en 2 para obtener solo impares
}

console.log("---------------------------------");

/* Ejercicio 8 */
/* Utilice un ciclo while para imprimir las primeras 8 potencias de 2 (2^1, 2^2, 2^3, etc.). */
let potencia = 1;
let exponente = 1;
while (exponente <= 8) {
    potencia = Math.pow(2, exponente);
    console.log(`2^${exponente} = ${potencia}`);
    exponente++;
}

console.log("---------------------------------");

/* Ejercicio 9 */
/* Simule un menú que se muestre al menos una vez. Utilice do-while para mostrar opciones del 1 al 4, y "salir" cuando la opción sea 4. */
let opcion = 0; 
do { 
    console.log("=== MENÚ ==="); 
    console.log("1. Opción 1"); 
    console.log("2. Opción 2"); 
    console.log("3. Opción 3"); 
    console.log("4. Salir"); 
    opcion++; // Simula selección de usuario 
    console.log("Opción seleccionada:", opcion); 
} while (opcion !== 4);

console.log("--------------------------------");

/* Ejercicio 10 */
/* Utilice do-while para contar cuántos dígitos tiene el número 9876. Divida entre 10 en cada iteración. */
let numeroDigitos = 9876;
let contadorDigitos = 0;    
do {
    numeroDigitos = Math.floor(numeroDigitos / 10); // Divide entre 10 y redondea hacia abajo
    contadorDigitos++;
} while (numeroDigitos > 0);
console.log(`El número 9876 tiene ${contadorDigitos} dígitos.`);

console.log("---------------------------------");

/* Ejercicio 11 */
/* Cree un objeto estudiante con propiedades (nombre, edad, curso, nota). Utilice for...in para mostrar todas las propiedades y sus valores. */
let estudiante = {
    nombre: "Albeiro Toro Garcia", 
    edad: 43,
    curso: "Desarrollo Web",
    nota: 10
};
for (let propiedad in estudiante) {
    console.log(`${propiedad}: ${estudiante[propiedad]}`);
}   

console.log("---------------------------------");

/* Ejercicio 12 */
/* Tiene el array: ["lunes", "martes", "miércoles", "jueves", "viernes"]. Utilice for...in para mostrar cada índice y su valor correspondiente. */
let diasSemana = ["lunes", "martes", "miércoles", "jueves", "viernes"];
for (let indice in diasSemana) {
    console.log(`Índice ${indice}: ${diasSemana[indice]}`);
}

console.log("---------------------------------");

/* Ejercicio 13 */
/* Cree un objeto que represente un inventario con al menos 5 productos y sus cantidades. Utilice for...in para mostrar el inventario completo. */
let inventario = {
    "tuercas": 50,
    "tornillos": 30,
    "arandelas": 20,
    "grapas": 15,
    "puntillas": 25
};
for (let producto in inventario) {
    console.log(`${producto}: ${inventario[producto]} unidades`);
}

console.log("---------------------------------");

/* Ejercicio 14 */
/* Tiene el array: ["rojo", "azul", "verde", "amarillo", "morado"]. Utilice for...of para mostrar cada color con un mensaje. */
let colores = ["rojo", "azul", "verde", "amarillo", "morado"];
for (let color of colores) {
    console.log(`El color es: ${color}`);
}   

console.log("---------------------------------");

/* Ejercicio 15 */
/* Utilice for...of para recorrer cada letra de la palabra "JAVASCRIPT" y mostrarla en una línea separada. */
let palabra = "JAVASCRIPT";
for (let letra of palabra) {
    console.log(letra);
}

console.log("---------------------------------");

/* Ejercicio 16 */
/* Utilice un ciclo for del 1 al 50. Cuando encuentre el número 23, muestre "¡Encontrado!" y salga del ciclo usando break. */
for (let i = 1; i <= 50; i++) {
    if (i === 23) {
        console.log("¡Encontrado!");
        break; // Sale del ciclo cuando encuentra el número 23
    }
    console.log(i);
}

console.log("---------------------------------");

/* Ejercicio 17 */
/* Utilice un ciclo for del 1 al 20. Use continue para saltar los números que sean múltiplos de 3, pero muestre los demás. */
for (let i = 1; i <= 20; i++) {
    if (i % 3 === 0) {
        continue; // Salta los números que son múltiplos de 3
    }
    console.log(i);
}

console.log("---------------------------------");

/* Ejercicio 18 */
/* Utilice ciclos anidados (for dentro de for) para crear este patrón de asteriscos:
*
**
***
****
***** */
for (let i = 1; i <= 5; i++) {
    let linea = "";
    for (let j = 1; j <= i; j++) {
        linea += "*"; // Agrega un asterisco por cada iteración del ciclo interno
    }
    console.log(linea); // Imprime la línea completa de asteriscos
}

console.log("---------------------------------");

/* Ejercicio 19 */
/* Utilice ciclos anidados y condicionales para encontrar todos los números primos del 1 al 30. (Un número primo solo es divisible por 1 y por sí mismo) */
for (let num = 2; num <= 30; num++) {
    let esPrimo = true; // Asumimos que el número es primo
    for (let i = 2; i <= Math.sqrt(num); i++) { // Verificamos divisibilidad hasta la raíz cuadrada del número
        if (num % i === 0) {
            esPrimo = false; // Si es divisible, no es primo
            break; // Salimos del ciclo interno
        }
    }
    if (esPrimo) {
        console.log(num);
    }
}

console.log("---------------------------------");

/* Ejercicio 20 */
/* Simule un cajero automático. Utilice do-while para mostrar un menú con opciones:
1. Consultar saldo (saldo inicial: 1000)
2. Retirar dinero (verifica que no sea mayor al saldo)
3. Depositar dinero
4. Salir
Simule las transacciones y muestre el saldo actualizado. */
                                                    
let saldo = 1000; 
let movimiento = 0;
let operaciones = [1, 2, 3,1,4]; 
let indiceOp = 0; 
do {
    console.log("\n=== CAJERO AUTOMÁTICO ===");
    console.log("1. Consultar saldo");
    console.log("2. Retirar dinero");
    console.log("3. Depositar dinero");
    console.log("4. Salir");
    movimiento = operaciones[indiceOp];
    console.log("Opción seleccionada:", movimiento); 
    if (movimiento === 1) { 
        console.log("Su saldo actual es: $" + saldo); 
    } else if (movimiento === 2) { 
        let retiro = 200; 
        if (retiro <= saldo) { 
            saldo = saldo - retiro; 
            console.log("Retiro exitoso. Nuevo saldo: $" + saldo); 
        } else { 
            console.log("Saldo insuficiente"); 
        } 
    } else if (movimiento===3) { 
        let deposito=300; 
        saldo = saldo + deposito;
        console.log("Depósito exitoso. Nuevo saldo: $" + saldo); 
    }
    indiceOp++; 
    if (indiceOp >= operaciones.length) 
        indiceOp = operaciones.length - 1;
} while (movimiento !== 2 && movimiento !== 4);
console.log("¡Gracias por usar nuestro cajero!");




