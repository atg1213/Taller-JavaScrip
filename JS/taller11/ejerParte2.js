/* Ejercicio 6.1 */
/* Crear y ejecutar una función anónima que calcule el área de un rectángulo.
• Crea una función anónima que reciba ancho y alto como parámetros
• La función debe retornar el área (ancho * alto)
• Asigna la función a una variable llamada calcularArea
• Prueba la función con valores 5 y 8 */
let calcularArea = function(ancho, alto){
    return ancho * alto;
}
console.log("Calcular Area(5,8)=",calcularArea(5,8)); 

console.log("---------------------------")

/* Ejercicio 6.2 */
/* Crear una función anónima como callback para procesar un array de números.
• Crea un array con los números [1, 2, 3, 4, 5]
• Usa el método map() con una función anónima
• La función debe duplicar cada número
• Muestra el resultado en la consola */
let numeros = [1, 2, 3, 4, 5];
let duplicar = numeros.map(function(numero){
    return numero * 2;
});
console.log("Duplicar numeros=",duplicar);

console.log("---------------------------")

/* Ejercicio 7.1 */
/* Convertir función tradicional a arrow function para calcular el cuadrado de un número.
• Crea una arrow function llamada cuadrado
• Debe recibir un número como parámetro
• Debe retornar el número elevado al cuadrado
• Usa la sintaxis más corta posible */
let cuadrado = numero => numero * numero;
console.log("Cuadrado(5)=",cuadrado(5));

console.log("---------------------------")

/* Ejercicio 7.2 */
/* Usar arrow functions con métodos de array para filtrar y transformar datos.
• Crea un array de números del 1 al 10
• Usa filter() con arrow function para obtener números pares
• Usa map() con arrow function para elevar al cubo cada número par
• Combina ambas operaciones en una sola cadena */
let numeros1 = [1, 2, 3, 4, 5, 6, 7, 8, 9, 10];
let numerosPares = numeros1.filter(function(numero){
    return numero % 2 === 0;
});
let numerosParesCubos = numerosPares.map(function(numero){
    return numero * numero * numero;
});
console.log("Numeros Pares al Cubo =",numerosParesCubos);

console.log("---------------------------")

/* Ejercicio 8.1 */
/* Crear una función que use un callback para procesar datos de manera personalizada.
• Crea una función procesarNumero que reciba un número y un callback
• El callback debe ser ejecutado con el número como argumento
• Crea tres callbacks diferentes: duplicar, triplicar y elevar al cuadrado
• Prueba la función con cada callback */
function procesarNumero(numero, callback){
    callback(numero);
}
function duplicar(numero){
    console.log("Duplicar=",numero * 2);
}

function triplicar(numero){
    console.log("Triplicar=",numero * 3);
}

function elevarAlCuadrado(numero){
    console.log("Elevar al Cuadrado=",numero * numero);
}
procesarNumero(5, duplicar);
procesarNumero(5, triplicar);
procesarNumero(5, elevarAlCuadrado);

console.log("---------------------------")

/* Ejercicio 8.2 */
/* Implementar una función personalizada que emule el comportamiento de forEach.
• Crea una función miForEach que reciba un array y un callback
• La función debe iterar sobre el array y ejecutar el callback en cada elemento
• El callback debe recibir: elemento, índice y array completo
• Prueba con diferentes callbacks */
function miForEach(array, callback){
    for(let i = 0; i < array.length; i++){
        callback(array[i], i, array);
    }
}
let array = ["a", "b", "c", "d", "e", "f"];
miForEach(array, function(elemento, indice, array){
    console.log("Elemento=",elemento, "Indice=",indice, "Array=",array);
});

console.log("---------------------------")

/* Ejercicio 9.1 */
/* Crear una función de orden superior que genere multiplicadores personalizados.
• Crea una función crearMultiplicador que reciba un factor
• Debe retornar una nueva función que multiplique por ese factor
• Crea multiplicadores para 2, 3 y 10
• Prueba cada multiplicador con diferentes números */
function crearMultiplicador(factor){
    return function(numero){
        return numero * factor;
    }
}
let multiplicador2 = crearMultiplicador(2);
let multiplicador3 = crearMultiplicador(3);
let multiplicador10 = crearMultiplicador(10);
console.log("Multiplicador 2(5) =",multiplicador2(5));
console.log("Multiplicador 3(6) =",multiplicador3(6));
console.log("Multiplicador 10(8) =",multiplicador10(8));

console.log("---------------------------")

/* Ejercicio 9.2 */
/* Crear un decorador que añada funcionalidad a otras funciones.
• Crea una función conLog que reciba una función como parámetro
• Debe retornar una nueva función que registre la entrada y salida
• La nueva función debe ejecutar la función original y mostrar logs
• Prueba con una función de suma */
// Decorador que añade logging a cualquier función
function conLog(func) {
    return function(...args) {
        console.log(`Ejecutando función con argumentos: [${args}]`);
        const resultado = func(...args);
        console.log(`Resultado: ${resultado}`);
        return resultado;
    };
}
function sumar(a, b) {
    return a + b;
}
const sumarConLog = conLog(sumar);
sumarConLog(3, 4); 
sumarConLog(10, 5);
const multiplicar = (a, b) => a * b;
const multiplicarConLog = conLog(multiplicar);
multiplicarConLog(3, 7); 

console.log("---------------------------")

/* Ejercicio 10.1 */
/* Crear un contador privado usando closures para encapsular la variable.
• Crea una función crearContador que retorne un objeto
• El objeto debe tener métodos: incrementar, decrementar, obtenerValor
• La variable contador debe ser privada (no accesible desde fuera)
• Crea múltiples contadores independientes */
function crearContador() {
    let contador = 0;
    return {
      incrementar: function() {
        contador++;
      },
      decrementar: function() {
        contador--;
      },
      obtenerValor: function() {
        return contador;
      }
    };
  }
  const contador1 = crearContador();
  const contador2 = crearContador();
  contador1.incrementar();
  contador1.incrementar();
  contador2.decrementar();
  console.log("Contador 1:", contador1.obtenerValor()); 
  console.log("Contador 2:", contador2.obtenerValor());

  console.log("---------------------------")

  /* Ejercicio 10.2 */
/* Crear un módulo de gestión de cuentas bancarias usando closures para datos privados.
• Crea una función crearCuenta que reciba saldo inicial
• Retorna un objeto con métodos: depositar, retirar, consultarSaldo, obtenerHistorial
• Saldo e historial deben ser privados
• Validar que no se pueda retirar más del saldo disponible */
                            
// Módulo de cuenta bancaria con closures
function crearCuenta(saldoInicial = 0) {
    let saldo = saldoInicial;
    let historial = [];
    function registrarTransaccion(tipo, monto, saldoAnterior) {
        historial.push({
            fecha: new Date().toLocaleString(),
            tipo: tipo,
            monto: monto,
            saldoAnterior: saldoAnterior,
            saldoNuevo: saldo
        });
    }

    return {
        depositar: function(monto) {
            if (monto <= 0) {
                return "El monto debe ser positivo";
            }
            const saldoAnterior = saldo;
            saldo += monto;
            registrarTransaccion("Depósito", monto, saldoAnterior);
            return `Depósito exitoso. Nuevo saldo: $${saldo}`;
        },

        retirar: function(monto) {
            if (monto <= 0) {
                return "El monto debe ser positivo";
            }
            if (monto > saldo) {
                return "Fondos insuficientes";
            }
            const saldoAnterior = saldo;
            saldo -= monto;
            registrarTransaccion("Retiro", monto, saldoAnterior);
            return `Retiro exitoso. Nuevo saldo: $${saldo}`;
        },

        consultarSaldo: function() {
            return `Saldo actual: $${saldo}`;
        },

        obtenerHistorial: function() {
            return [...historial]; 
        }
    };
}

const miCuenta = crearCuenta(1000);
console.log(miCuenta.consultarSaldo()); 
console.log(miCuenta.depositar(500)); 
console.log(miCuenta.retirar(200)); 
console.log(miCuenta.retirar(2000)); 
console.log(miCuenta.consultarSaldo()); 







