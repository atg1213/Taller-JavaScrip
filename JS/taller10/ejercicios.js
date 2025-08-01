/* Ejercicio 1 */
/* Una empresa quiere analizar una lista de números que representan ganancias (positivas) y pérdidas (negativas) durante 10 días. Cuenta cuántos días tuvieron ganancias y muestra el resultado. */
const numeros = [150, -80, 200, -45, 300, 120, -30, 250, -100, 180];
let diasConGanancias = 0;

for (let i = 0; i < numeros.length; i++) {
    if (numeros[i] > 0) {
        diasConGanancias++;
    }
}

console.log("Total de días con ganancias:", diasConGanancias);


console.log("---------------------------------")

/* Ejercicio 2 */
/* Un usuario ha olvidado su contraseña de 4 dígitos, pero recuerda que está entre 1000 y 1010. Ayúdale a encontrar su contraseña probando todos los números hasta encontrar el correcto. */
let contraseñaEncontrada = false;
for (let i = 1000; i <= 1010; i++) {
    console.log(`Probando contraseña: ${i}`);
    if (i === 1005) { // Supongamos que la contraseña correcta es 1005
        console.log(`Contraseña encontrada: ${i}`);
        contraseñaEncontrada = true;
        break; // Sale del bucle al encontrar la contraseña
    }
}
console.log(contraseñaEncontrada ? "Contraseña encontrada." : "Contraseña no encontrada.");

console.log("---------------------------------");

/* Ejercicio 3 */
/* Un profesor tiene las calificaciones de 8 estudiantes y quiere saber cuántos aprobaron (nota >= 6) y cuántos reprobaron. Clasifica las calificaciones y muestra los totales. */
const calificaciones = [5, 7, 8, 4, 6, 9, 3, 10];
let aprobados = 0;
let reprobados = 0;
for (let i = 0; i < calificaciones.length; i++) {
    if (calificaciones[i] >= 6) {
        aprobados++;
    } else {
        reprobados++;
    }
}
console.log(`Total de aprobados: ${aprobados}`);
console.log(`Total de reprobados: ${reprobados}`);

console.log("---------------------------------");

/* Ejercicio 4 */
/* Una fábrica necesita calcular cuántas formas diferentes puede organizar 6 productos en una fila. Calcula el factorial de 6 (6! = 6 × 5 × 4 × 3 × 2 × 1). */
let factorial = 1;
for (let i = 1; i <= 6; i++) {
    factorial *= i;
}
console.log(`El factorial de 6 es: ${factorial}`);

console.log("---------------------------------");

/* Ejercicio 5 */
/* Un escritor quiere analizar su texto y necesita contar cuántas vocales (a, e, i, o, u) contiene. Cuenta las vocales en la palabra dada. */
const palabra = "programacion";
let contadorVocales = 0;
const vocales = "aeiou";
for (let i = 0; i < palabra.length; i++) {
    if (vocales.includes(palabra[i].toLowerCase())) {
        contadorVocales++;
    }
}
console.log(`La palabra "${palabra}" contiene ${contadorVocales} vocales.`);

console.log("---------------------------------");

/* Ejercicio 6 */
/* Una tienda tiene un inventario de productos con sus cantidades. Quiere identificar qué productos necesita reabastecer (cantidad < 10) y cuáles están bien surtidos. Clasifica el inventario. */
const inventario = {
    laptops: 5,
    mouse: 25,
    teclados: 8,
    monitores: 15,
    cables: 3
};

for (let producto in inventario) {
    let cantidad = inventario[producto];
    if (cantidad < 10) {
        console.log(`REABASTECER: ${producto} (${cantidad})`);
    } else {
        console.log(`BIEN SURTIDO: ${producto} (${cantidad})`);
    }
}

console.log("---------------------------------");

/* Ejercicio 7 */
/* Un matemático necesita verificar si un número es primo (solo divisible por 1 y por sí mismo). Verifica si el número 17 es primo probando todas las divisiones posibles. */
const numeroPrimo = 17;
let esPrimo = true;
for (let i = 2; i <= Math.sqrt(numeroPrimo); i++) {
    if (numeroPrimo % i === 0) {
        esPrimo = false;
        break; // Sale del bucle si encuentra un divisor
    }
}
console.log(`El número ${numeroPrimo} es ${esPrimo ? "primo" : "no primo"}.`);

console.log("---------------------------------");

/* Ejercicio 8 */
/* Una estación meteorológica registró temperaturas durante una semana. Necesita calcular el promedio y determinar cuántos días estuvieron por encima del promedio. Analiza las temperaturas. */
const temperaturas = [22, 25, 19, 27, 24, 21, 26];
let sumaTemperaturas = 0;
for (let i = 0; i < temperaturas.length; i++) {
    sumaTemperaturas += temperaturas[i];
}
let promedioTemperaturas = sumaTemperaturas / temperaturas.length;
let diasPorEncimaDelPromedio = 0;
for (let i = 0; i < temperaturas.length; i++) {
    if (temperaturas[i] > promedioTemperaturas) {
        diasPorEncimaDelPromedio++;
    }
}
console.log(`Promedio de temperaturas: ${promedioTemperaturas.toFixed(2) + "°C"}`);
console.log(`Días por encima del promedio: ${diasPorEncimaDelPromedio}`);

console.log("---------------------------------");

/* Ejercicio 9 */
/* Un profesor quiere generar tablas de multiplicar para varios números, pero solo hasta cierto límite. Genera las tablas del 3, 7 y 9 hasta el 6. */
const numerosTabla = [3, 7, 9];
const limite = 6;
for (let numero of numerosTabla) {
    console.log(`Tabla del ${numero}:`);
    for (let i = 1; i <= limite; i++) {
        console.log(`${numero} x ${i} = ${numero * i}`);
    }
}

console.log("---------------------------------");

/* Ejercicio 10 */
/* Un editor de texto necesita contar cuántas palabras tiene un párrafo. Las palabras están separadas por espacios. Cuenta las palabras en el texto dado. */
const texto = "Este es un párrafo de ejemplo para contar palabras.";
let contadorPalabras = 0;
for (let i = 0; i < texto.length; i++) {
    if (texto[i] === " " || i === texto.length - 1) {
        contadorPalabras++;
    }
}
console.log(`El párrafo tiene ${contadorPalabras} palabras.`);

console.log("---------------------------------");

/* Ejercicio 11 */
/* En una elección estudiantil, se registraron votos para diferentes candidatos. Necesitas determinar quién ganó, cuántos votos obtuvo y si hay empate. Procesa los resultados electorales. */
const votos = ["Ana", "Carlos", "Ana", "María", "Carlos", "Ana", "Luis", "María", "Carlos", "Ana"];
let conteoVotos = {};

// Contar votos
for (let i = 0; i < votos.length; i++) {
    let candidato = votos[i];
    if (conteoVotos[candidato]) {
        conteoVotos[candidato]++;
    } else {
        conteoVotos[candidato] = 1;
    }
}

// Mostrar resultados
let ganador = "";
let maxVotos = 0;

for (let candidato in conteoVotos) {
    console.log(`${candidato}: ${conteoVotos[candidato]} votos`);
    if (conteoVotos[candidato] > maxVotos) {
        maxVotos = conteoVotos[candidato];
        ganador = candidato;
    }
}

console.log(`Ganador: ${ganador} con ${maxVotos} votos`);

console.log("---------------------------------");

/* Ejercicio 12 */
/* Un científico está analizando datos y necesita encontrar la secuencia de números consecutivos más larga. Encuentra la secuencia consecutiva más larga en el array dado. */
const datos = [1, 2, 3, 7, 8, 12, 13, 14, 15, 20];
let maxSecuencia = 0;
let secuenciaActual = 1;
for (let i = 1; i < datos.length; i++) {
    if (datos[i] === datos[i - 1] + 1) {
        secuenciaActual++;
    } else {
        if (secuenciaActual > maxSecuencia) {
            maxSecuencia = secuenciaActual;
        }
        secuenciaActual = 1; 
    }
}
if (secuenciaActual > maxSecuencia) {
    maxSecuencia = secuenciaActual;
}
console.log(`La secuencia de números consecutivos más larga tiene ${maxSecuencia} elementos.`);

console.log("---------------------------------");

/* Ejercicio 13 */
/* Un número perfecto es aquel que es igual a la suma de sus divisores propios (excluyendo el número mismo). Encuentra todos los números perfectos menores a 30. */
const tope = 30;
const numerosPerfectos = [];

for (let num = 1; num < tope; num++) {
    let divisores = [];
    let sumaDivisores = 0;
    for (let i = 1; i < num; i++) {
        if (num % i === 0) {
            divisores.push(i);
            sumaDivisores += i;
        }
    }
    
    if (sumaDivisores === num && divisores.length > 0) {
        console.log(`Verificando número ${num}: Divisores [${divisores.join(", ")}], Suma: ${sumaDivisores} - ES PERFECTO`);
        numerosPerfectos.push(num);
    }
}
console.log("Números perfectos encontrados:", numerosPerfectos);

console.log("---------------------------------");

/* Ejercicio 14 */
/* Una empresa quiere analizar sus ventas diarias para identificar tendencias. Necesita encontrar la racha más larga de días consecutivos con ventas crecientes. Encuentra la mejor racha. */
const ventas = [100, 120, 130, 125, 140, 150, 160, 155, 170, 180];
let rachaActual = 1;
let mejorRacha = 1;
let inicioMejorRacha = 0;
let inicioRachaActual = 0;

for (let i = 1; i < ventas.length; i++) {
    if (ventas[i] > ventas[i-1]) {
        // Ventas crecientes
        rachaActual++;
    } else {
        // Se rompió la racha
        if (rachaActual > mejorRacha) {
            mejorRacha = rachaActual;
            inicioMejorRacha = inicioRachaActual;
        }
        rachaActual = 1;
        inicioRachaActual = i;
    }
}

// Verificar la última racha
if (rachaActual > mejorRacha) {
    mejorRacha = rachaActual;
    inicioMejorRacha = inicioRachaActual;
}

// Extraer las ventas de la mejor racha
let ventasMejorRacha = [];
for (let i = inicioMejorRacha; i < inicioMejorRacha + mejorRacha; i++) {
    ventasMejorRacha.push(ventas[i]);
}

console.log(`Mayor racha de crecimiento: ${mejorRacha} días consecutivos (días ${inicioMejorRacha + 1}-${inicioMejorRacha + mejorRacha})`);
console.log("Ventas en esa racha:", ventasMejorRacha);

console.log("---------------------------------");

/* Ejercicio 15 */
/* Un programador necesita crear una pirámide numérica donde cada fila tenga números consecutivos empezando desde 1. Genera una pirámide de 5 niveles. */
const niveles = 5;
for (let i = 1; i <= niveles; i++) {
    let linea = "";
    for (let j = 1; j <= i; j++) {
        linea += j + " "; // Agrega números consecutivos a la línea
    }
    console.log(linea.trim()); // Imprime la línea completa, eliminando espacios al final
}

console.log("---------------------------------");

/* Ejercicio 16 */
/* Simula un juego donde dos jugadores lanzan dados por turnos. El primer jugador en obtener una suma total de 20 o más puntos gana. Simula el juego completo con dados predefinidos. */
const dadosJugador1 = [3, 5, 2, 6, 4];
const dadosJugador2 = [4, 1, 6, 3, 5];
let puntosJugador1 = 0; 
let puntosJugador2 = 0;
for (let i = 0; i < Math.max(dadosJugador1.length, dadosJugador2.length); i++) {
    if (i < dadosJugador1.length) {
        puntosJugador1 += dadosJugador1[i];
        console.log(`Jugador 1 lanza: ${dadosJugador1[i]}, Puntos totales: ${puntosJugador1}`);
    }
    if (i < dadosJugador2.length) {
        puntosJugador2 += dadosJugador2[i];
        console.log(`Jugador 2 lanza: ${dadosJugador2[i]}, Puntos totales: ${puntosJugador2}`);
    }
    
    if (puntosJugador1 >= 20) {
        console.log("¡Jugador 1 gana!");
        break;
    } else if (puntosJugador2 >= 20) {
        console.log("¡Jugador 2 gana!");
        break;
    }
}

console.log("---------------------------------");

/* Ejercicio 17 */
/* Un matemático está estudiando números especiales llamados palíndromos (que se leen igual al derecho y al revés). Encuentra todos los palíndromos de 3 dígitos entre 100 y 150. */
const palindromos = [];
for (let i = 100; i <= 150; i++) {
    const numeroStr = i.toString();
    if (numeroStr[0] === numeroStr[2]) { // Verifica si el primer y último dígito son iguales
        palindromos.push(i);
    }
}
console.log("Palíndromos de 3 dígitos entre 100 y 150:", palindromos);

console.log("---------------------------------");

/* Ejercicio 18 */
/* Una universidad calcula promedios ponderados donde diferentes materias tienen diferentes pesos. Calcula el promedio ponderado y determina si el estudiante aprueba (>=7.0). */
const materias = {
    matematicas: { nota: 8.5, creditos: 4 },
    fisica: { nota: 7.2, creditos: 3 },
    quimica: { nota: 9.0, creditos: 3 },
    literatura: { nota: 6.8, creditos: 2 }
};
let sumaNotasPonderadas = 0;
let totalCreditos = 0;
for (let materia in materias) {
    let nota = materias[materia].nota;
    let creditos = materias[materia].creditos;
    console.log(`${materia}: ${nota} (${creditos} créditos)`);
    sumaNotasPonderadas += nota * creditos;
    totalCreditos += creditos;
}
let promedioPonderado = sumaNotasPonderadas / totalCreditos;
let estado = promedioPonderado >= 7.0 ? "APROBADO" : "REPROBADO";
console.log("Promedio ponderado:", promedioPonderado.toFixed(2));
console.log("Estado:", estado);

console.log("---------------------------------");

/* Ejercicio 19 */
/* Un desarrollador necesita implementar el algoritmo de ordenamiento burbuja para ordenar una lista de números. Ordena el array mostrando cada intercambio realizado. */
let arr = [64, 34, 25, 12, 22, 11, 90];
let n = arr.length;
console.log("Array inicial:", arr);
for (let i = 0; i < n - 1; i++) {
    let intercambios = false;
    for (let j = 0; j < n - i - 1; j++) {
        if (arr[j] > arr[j + 1]) {
            let temp = arr[j];
            arr[j] = arr[j + 1];
            arr[j + 1] = temp;
            intercambios = true;
        }
    }
    console.log(`Pasada ${i + 1}:`, [...arr]);
    if (!intercambios) {
        break;
    }
}
console.log("Array ordenado:", arr);

console.log("---------------------------------");

/* Ejercicio 20 */
/* Un matemático estudia la secuencia de Fibonacci donde cada número es la suma de los dos anteriores (0, 1, 1, 2, 3, 5, 8...). Genera los primeros 15 números de Fibonacci y encuentra cuáles son pares. */
let fibonacci = [0, 1];
for (let i = 2; i < 15; i++) {
    fibonacci[i] = fibonacci[i - 1] + fibonacci[i - 2];
}
console.log("Secuencia de Fibonacci:", fibonacci);
let paresFibonacci = fibonacci.filter(num => num % 2 === 0);
console.log("Números pares en la secuencia de Fibonacci:", paresFibonacci);





