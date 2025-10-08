const readline = require("readline-sync");

let num1 = parseFloat(readline.question("informe o primeiro numero")); 
let num2 = parseFloat(readline.question("informe o segundo numero"));

var resultado = num1 + num2; // soma do numeros 5 e 7 precisa dar 12
console.log(resultado);

// usar o parsefloat