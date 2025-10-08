// faça um programa que verifica  se o login e senha inseridos
// pelo usuario corresponde a uma senha pré definida.
// caso o acesso não for permitido, ficar solicitando novamente o login
// até acertar.

const readline = require("readline-sync");// primeiro coloca o readlne



let login = readline.question("insira o login: ");
let senha = readline.question(" insira a senha:");

while (login != "Ary123" || senha != "2006"){
    console.log("login ou senha incorreto(s)!!\ndigite novamente!\n");
    login = readline.question("insira o login:")
    senha = readline.question ("insira a senha : ");
}

console.log("Acesso permitido");