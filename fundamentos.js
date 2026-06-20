//Fundamentos
// var nome = "valor"
var minhaVariavel = "Olá, mundo!";

console.log(minhaVariavel); // Imprime "Olá, mundo!" no console

console.log(typeof minhaVariavel); // Imprime "string" no console

var booleano = true; //false

console.log(typeof booleano); // Imprime "boolean" no console

var meuObjeto = {};
var meuArray = [];
var meuNull = null;
var meuUndefined = undefined;

console.log(typeof meuObjeto); // Imprime "object" no console
console.log(typeof meuArray); // Imprime "object" no console
console.log(typeof meuNull); // Imprime "object" no console
console.log(typeof meuUndefined); // Imprime "undefined" no console

//let e const
// novas formas de declarar variáveis
let x = 10;
const y = 5;

console.log(typeof x); // Imprime "number" no console
console.log(x, y); // Imprime "number" no console

//Operadores aritméticos
console.log(x + y); // Imprime 15 no console
console.log(x - y); // Imprime 5 no console
console.log(x * y); // Imprime 50 no console
console.log(x / y); // Imprime 2 no console
console.log(x % y); // Imprime 0 no console 


//Operadores de comparação
console.log(x > y); // Imprime true no console
console.log(x < y); // Imprime false no console
console.log(x >= y); // Imprime true no console
console.log(x <= y);  // Imprime false no console
console.log(x == y); // Imprime false no console
console.log(x != y); // Imprime true no console
console.log(x === y); // Imprime false no console     


//Operadores lógicos
//AND &&
//OR ||
//NOT !
console.log(x > 5 && y < 10); // Imprime true no console
console.log(10 > 5 && 20 < 5); // Imprime false no console
console.log(x > 5 || y < 10); // Imprime true no console
console.log(10 > 5 || 20 < 5); // Imprime true no console

//converssão de tipos
const numero = "42";
const meuNumeroConvertido = Number(numero);

console.log(meuNumeroConvertido);
console.log(typeof meuNumeroConvertido);

//Estrutura de condição - if, else if, else
const idade = 18;

if (idade < 18) {
    console.log("Menor de idade");
} else {
    console.log("Maior de idade");
}