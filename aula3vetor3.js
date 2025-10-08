// faça um programa que leia o nome de um vendedor, o seu salário fixo,
// e o total de vendas  efetuadas por ele no mês (em dinheiro;
// sabendo que este vendedor ganha  15% de comissão
// sobre suas vendas efetuadas, informar oseu nome, o salário fixoe salário no final do mês.


const readline = require("readline-sync");

let vendedor = {};

vendedor.nome = readline.question("Insira o nome: ");
vendedor.salariosalariofixo = parseFloat(readline.question("informe o salario fixo mensal"));
vendedor.devendas = parseFloat(readline.question(" informe o total de vendas do mes"));
vendedor.comissão = totaldevendas * 0.15;
vendedor.salariofinal = salariofixo + comissao;

console.log(`${vendedor} / R$${salariofixo.toFixed(2)} 
/ R$${totaldevendas.toFixed(2)} / R$${comissao.toFixed(2)} / R$${salariofinal.toFixed(2)}`);