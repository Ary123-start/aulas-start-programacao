// dona Maria tem dois funcionários, onde o salário fixo de cada um é de R$1500.00 reais,
// recentemente ela lançou um programa de incentivo em sua empresa onde, pra quem bater uma 
//meta mensal de R$ 300 reais em vendas ganhará um bônus de 20% em cima do valor do salário
//fixo e pra quem bater R$ 150.00 terá um ganho de 10% em cima do seu salário fixo.

const readline = require(`readline-sync`);

let funcionario = readline.question(`insira o nome do funcionario: `);
let salariofixo = parseFloat(readline.question(`digite o salario fixo R$:`));
let vendas = parseFloat(readline.question(`digite quanto ele vendeu R$: `));
let metamensal = parseFloat(readline.question(`digite a meta do mes atual R$:`));

let bonus = 0;

if (vendas >= metamensal){ 
    bonus = metamensal * 0.20;
    console.log(`parabens você bateu a meta! Bônus de 20%`);  
}
else if (vendas >= metamensal/2){ 
    bonus = vendas * 0.10;
    console.log(`parabens você consegiu bater metade da meta, bonus de 10%`);
}
else if (vendas < metamensal){
    console.log(`sem bonus!`);
}

else{
    console.log(`sem bonus pois vendeu menos de R$ 150`);} 

let salariofinal = salariofixo + bonus;
    
console.log(`\n--- resultado ---`);

console.log( `funcionario: ${funcionario}`);
console.log ( `salario fixo: R$ ${salariofixo}`);
console.log (`vendas: R$ ${vendas}`);
console.log (`meta mensal: R$ ${metamensal.toFixed(2)}`);
console.log ( `bonus: R$ ${bonus.toFixed(2)}`);
console.log (`salariofinal: R$ ${salariofinal.toFixed(2)}`);




  






 

