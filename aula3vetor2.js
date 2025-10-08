// execicio difícil de vetor 
// vetor
// criar uma lista de 3 pessoas ( nome, idade, municipio, uf)
//em seguida calcular a média dessas 3 pessooas.

const readline = require("readline-sync");

let pessoas = [];


let pessoa1 = {};
pessoa1.nome = readline.question("Insira o nome: ");
pessoa1.idade = Number(readline.question(`Insira a idade de ${pessoa1.nome}: `));
pessoa1.municipio = readline.question("Municipio: ");
pessoa1.uf = readline.question("UF: ");

let pessoa2 = {};
pessoa2.nome = readline.question("Insira o nome: ");
pessoa2.idade = Number(readline.question(`Insira a idade de ${pessoa2.nome}: `));
pessoa2.municipio = readline.question("Municipio: ");
pessoa2.uf = readline.question("UF: ");

let pessoa3 = {};
pessoa3.nome = readline.question("Insira o nome: ");
pessoa3.idade = Number(readline.question(`Insira a idade de ${pessoa3.nome}: `));
pessoa3.municipio = readline.question("Municipio: ");
pessoa3.uf = readline.question("UF: ");

pessoas.push(pessoa1, pessoa2, pessoa3);

console.log(pessoas);

let media = (pessoas[0].idade + pessoas[1].idade + pessoas[2].idade)/3;
console.log(`Media = ${media.toFixed(2)}`);

