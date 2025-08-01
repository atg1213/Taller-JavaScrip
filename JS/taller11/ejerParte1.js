/* Ejercicio 1 */
/* Crea una función llamada 'darBienvenida' que reciba un nombre como parámetro y retorne el mensaje: "Bienvenido/a [nombre] al curso de JavaScript"
• Usa function declaration
• La función debe recibir un parámetro 'nombre'
• Debe retornar un string con el mensaje de bienvenida */
function darBienvenida(nombre) {
    return `Bienvenido/a ${nombre} al curso de JavaScript`;
} 
console.log(darBienvenida("Ana")); 
console.log(darBienvenida("Carlos"));

console.log("---------------------------------");

/* Ejercicio 1.2 */
/* Crea una función 'calcularDescuento' que reciba precio y descuento (por defecto 10) y retorne el precio final después del descuento. 
• Usa parámetros por defecto
• Fórmula: precio - (precio * descuento / 100)
• El descuento por defecto debe ser 10% */
function calcularDescuento(precio, descuento = 10) {
    return precio - (precio * descuento / 100);
}
console.log("calcular descuento(100):",calcularDescuento(100)); 
console.log("calcular descuento(100,20):",calcularDescuento(100, 20)); 

console.log("---------------------------------");

/* Ejercicio 2.1 */
/* Asigna a la variable 'validarEdad' una función expresión que reciba una edad y retorne true si es mayor o igual a 18, false en caso contrario.
• Usa function expression (no arrow function)
• Asigna la función a la variable 'validarEdad'
• Retorna boolean */
const validarEdad = function(edad) {
    return edad >= 18;
};
console.log("validarEdad(20):", validarEdad(20));
console.log("validarEdad(16):", validarEdad(16));

console.log("---------------------------------");

/* Ejercicio 2.2 */
/* Crea una función expresión nombrada 'contarRegresivo' que cuente desde n hasta 1 usando recursión y retorne un array con los números.
• Usa función expresión nombrada
• Implementa recursión
• Caso base: n <= 0 retorna array vacío
• Caso recursivo: [n] + resto de números */
const contarRegresivo = function contar(n) {
    if (n <= 0) {
        return [];
    } else {
        return [n].concat(contar(n - 1));
    }
};
console.log("contarRegresivo(5):", contarRegresivo(5));
console.log("contarRegresivo(0):", contarRegresivo(3));

console.log("---------------------------------");

/* Ejercicio 3.1 */
/* Convierte esta función normal a arrow function de una línea:
function doblar(numero) { return numero * 2; }
• Usa sintaxis de arrow function
• Debe ser de una sola línea
• No uses llaves ni return explícito */
const doblar = numero => numero * 2;
console.log("doblar(5):", doblar(5));
console.log("doblar(10):", doblar(10));

console.log("---------------------------------");

/* Ejercicio 3.2 */
/* Crea una arrow function 'crearEstudiante' que reciba nombre y nota y retorne un objeto con {nombre, nota, aprobado} donde aprobado es true si nota >= 60.
• Usa arrow function
• Usa paréntesis para retornar objeto
• aprobado = true si nota >= 60 */
const crearEstudiante = (nombre, nota) => ({
    nombre,
    nota,
    aprobado: nota >= 60
}); 
console.log("crearEstudiante('Ana', 70):", crearEstudiante("Ana", 70));
console.log("crearEstudiante('Carlos', 50):", crearEstudiante("Carlos", 50));
console.log("crearEstudiante('Luis', 60):", crearEstudiante("Luis", 60));
console.log("crearEstudiante('Marta', 90):", crearEstudiante("Marta", 90));         
console.log("crearEstudiante('Pedro', 30):", crearEstudiante("Pedro", 30));

console.log("---------------------------------");

/* Ejercicio 4.1 */
/* Crea una función 'crearContadorPersonalizado' que reciba un valor inicial y retorne una función que incremente desde ese valor.
• Usa closure para mantener el estado
• La función interna debe incrementar el contador
• Cada llamada debe retornar el nuevo valor */
function crearContadorPersonalizado(inicial) {
    let contador = inicial;
    return function() {
        contador++;
        return contador;
    };
}
const contador10 = crearContadorPersonalizado(10);
console.log("contador10():",contador10()); 
console.log("contador10():",contador10()); 
const contador100 = crearContadorPersonalizado(100);
console.log("contador100():",contador100(), "(independiente)");

console.log("--------------------------------")

/* Ejercicio 4.2 */
/* Crea una función 'crearCuentaBancaria' que reciba saldo inicial y retorne un objeto con métodos depositar, retirar y consultarSaldo.
• Usa closure para mantener saldo privado
• depositar(cantidad): suma al saldo
• retirar(cantidad): resta del saldo
• consultarSaldo(): retorna saldo actual */
function crearCuentaBancaria(saldoInicial) {
    let saldo = saldoInicial;
    
    return {
        depositar: function(cantidad) {
            saldo += cantidad;
        },
        retirar: function(cantidad) {
            saldo -= cantidad;
        },
        consultarSaldo: function() {
            return saldo;
        }
    };
}
const cuenta = crearCuentaBancaria(1000);
console.log("Saldo:",cuenta.consultarSaldo()); 
cuenta.depositar(500);
console.log("Deposito: 500--Nuevo Saldo:", cuenta.consultarSaldo()); 
cuenta.retirar(200);
console.log("Retirar: 200--Nuevo Saldo:", cuenta.consultarSaldo());

console.log("--------------------------------")

/* Ejercicio 5.1 */
/* Crea una función 'calcularPromedio' que use parámetros rest (...numeros) para recibir cualquier cantidad de números y retorne su promedio.
• Usa parámetros rest (...numeros)
• Suma todos los números
• Divide entre la cantidad de números
• Retorna el promedio */
function calcularPromedio(...numeros) {
    let suma = 0;
    for (let numero of numeros) {
        suma += numero;
    }
    return suma / numeros.length;
}
console.log("Calcular el promedio (10,20,30)=", calcularPromedio(10, 20, 30)); 
console.log("Calcular el promedio (5,15,25,35)=", calcularPromedio(5, 15, 25, 35));

console.log("--------------------------------")

/* Ejercicio 5.2 */
/* Crea una función 'presentarPersona' que use destructuring para extraer nombre, edad y ciudad (por defecto 'No especificada') de un objeto.
• Usa destructuring en los parámetros
• ciudad debe tener valor por defecto
• Muestra la información formateada */
function presentarPersona({nombre, edad, ciudad = "No especificada"}) {
    console.log(`${nombre}, ${edad} años, vive en ${ciudad}`);
}
presentarPersona({nombre: "Alberto", edad: 30, ciudad: "Londres"});
presentarPersona({nombre: "Claudia", edad: 45});










