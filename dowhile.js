// transforme essa operação em um do while.
//colocar a calculadora dentro de um while


const readline = require("readline-sync");

function soma(a, b){
    return a + b;
}
function sub(a, b){
    return a - b;
}
function mult(a, b){
    return a * b;
}

let continuar; 

do {

    
    let num1 = Number(readline.question("Insira um numero: "));
    let num2 = Number(readline.question("Insira outro numero: "));
    let op = readline.question("Qual operacao (+ - * /)? ");
    
    if (op == "+"){
        console.log(soma(num1, num2));
    } else if (op == "-"){
        console.log(sub(num1, num2));
    } else if (op == "*"){
        console.log(mult(num1, num2));
    } else if (op == "/"){
        if (num2 == 0){
            console.log("Impossível dividir por ZERO!");
        } else {
            console.log(`${num1} / ${num2} = ${num1/num2}`);
        }
    } else {
        console.log("ERRO: Operação inválida!");
    }

    continuar = readline.question("Digite 'sim' para continuar ou qualquer tecla para sair! ");

} while (continuar.toLowerCase() == "sim");

console.log("Fim do programa!");