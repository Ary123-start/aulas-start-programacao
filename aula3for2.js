// como colocarum for dentro de um vetor 
// alimentando um vetor


const readline = require("readline-sync");

let lista = [];

for(i = 0; i <= 9;  i++){
    lista[i] =  readline.question("insira um nome:");
}
console.log(lista);