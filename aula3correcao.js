const readline = require("readline-sync");

let cadastro = {};

cadastro.nome = readline.question("infome o nome: ");
cadastro.idade = readline.question(" informe a idade");
cadastro.endereco ={};

cadastro.endereco.rua = readline.question(" infome a rua ");
cadastro.endereco.telefone =readline.question( " informe o telefone");

console.log(cadastro.idade.endereco);