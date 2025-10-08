// fazer um programa para receber umnome e uma idade se essa pessoa 
// é de maior ou de menor.

const readline = require(`readline-sync`);

let nome = readline.question("insira seu nome");
let idade = Number(readline.question("insira sua idade"));

if (idade >= 18){
    console.log(`${nome} é maior de idade`);}
    else {
        console.log(`${nome} é menor de idade`);
    } 

 console.log("fim do programa")
 

