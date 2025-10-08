// aula de estudo sobre o for.
// crie um função em javascript que recebe um número como entrada
// e usa um laço for para calcular e exibir a tabuada desse numero de 1 a 10

const readline = require(`readline-sync`);

let num = Number( readline.question(`digite um numero para ver a tabuada: `))
// pra o number funcionar precisa ser em maiusculo

for ( let i = 1; i<=10; i++){  // 
    console.log(`${num} x ${i} = ${num*i}`);
    
}

