// faça um programa que verifica se uma senha inserida
// pelo usuario corresponde a uma senha pré definida.
// caso o acesso não for permitido, ficar solicitando a senha correta
// até acertar.

const readline = require("readline-sync");// primeiro coloca o readlne

let senha = readline.question("insira a senha: ");

while (senha !== "200613"){// aqui era o ponto e virgula que eu tinha colocado, mas não pode!
    console.log("senha incorreta!!\ndigitenovamente: ");
    senha = readline.question("insira a senha :");

}
    
   console.log("Acesso permitido");