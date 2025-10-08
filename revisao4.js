// faça um programa que leia o nome de um vendedor, o seu salário fixo,
// e o total de vendas  efetuadas por ele no mês (em dinheiro;
// sabendo que este vendedor ganha  15% de comissão
// sobre suas vendas efetuadas, informar oseu nome, o salário fixoe salário no final do mês.

const readline = require(readline-sync);// aqui eu to chamando a biblioteca pra questionar

// primeira observação usar let, porque é mais facil muda alguma quando se está programando
// principalmente quando valorem podem ser mudados.
 let nome = readline.question(" insira o nome do vendedor"); // aqui é readline.question
// é uma pergunta para seu cliente.
 let salariofixo = parseFloat(readline.question("informe o salario fixo mensal"));
 // aqui sempre colocar parsefloat porque vai mecher com números, todod os tipos
 // de operações.
 let totaldevendas = parseFloat(readline.question(" informe o total de vendas do mês"));
// agora vamos calcular a comissão de 15% em cima das vendas.
let comissao = totaldevendasmensal * 0.15; // não colocar parenteses aqui, no caso strings porque
// o programa vai ler cmo texto, e usar números decimais no caso 0.15 para representar 15%.
let salariofinal = salariofixo + comissao;// colocar sempre ponto e vígula.

console.log(`${vendedor} / R$${salariofixo.toFixed(2)} 
/ R$${totaldevendas.toFixed(2)} / R$${comissao.toFixed(2)} / R$${salariofinal.toFixed(2)}`);

//o console que é a parte que vai imprimir na tela, pode colocar todas as variaveis 
// no mesmo console, onde a sigla de dinheiro serve para chamar a variavel,
//precisa ser acompanhada das chaves, onde abre a cadeia pra a variavel ficar la
// dentro e aí sempre fechar a cadeia, para colocar a sigla em diheiro, é só 
// colocar o R$ antes de abrir a cadeia para chamar a variavel pra dentro do console.
// p tofixed serve para limitar as casas  decimais que voce deseja colocar.
//ex tofixed(2) fica R$10.50
//tofixed(3 fica R$10.500
//tofixed(4 fica R$10.5000
//
