// faça um programa que verifica  se o login e senha inseridos
// pelo usuario corresponde a uma senha pré definida.
// caso o acesso não for permitido, ficar solicitando novamente o login
// e a senha correta até acertar, colocar as tres tentivas, 
// se errar na 3º tentativa, encerrar o programa!

// primeiro coloca o readline pra chamar 
// pra chamar a biblioteca.
                                         //


    const readline = require("readline-sync");

let tentativas = 3;

while (tentativas > 0) {
    let login = readline.question("Digite o login: ");
    let senha = readline.question("Digite a senha: ");

    if (login === "Anny" && senha === "123") {
        console.log("Acesso permitido!");
        break;
    } else {
        tentativas--;
        console.log(`Login ou senha incorretos. Tentativas restantes: ${tentativas}`);
    }
}

if (tentativas === 0) {
    console.log("Acesso bloqueado!");
}

