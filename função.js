// Aula de função


//const readline = require (`readline-sync`);

//const base = 10;
//const altura = 30;

//console.log(base * altura / 2);

const readline = require(`readline-sync`);

let numero = parseFloat(readline.question("insira um numero:"));
let numero2 = parseFloat(readline.question("insira outro numero:"));
let numero3 = parseFloat(readline.question( "insira mais um numero:"));

function soma(num1, num2){
    return num1 + num2;
}
function multiplicação(numero){
    return numero * numero;
    ;
}
function subtração(numero3){
    return numero3 - numero3;
}

console.log(soma(numero, numero2));
console.log(multiplicação(numero));
console.log(subtração(numero3));
