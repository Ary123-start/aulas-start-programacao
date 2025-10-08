//fazer um progrma para dizer se um número é par ou ímpar

const readline = require("readline-sync");

let num = Number(readline.question("informe um numero"))// aqui deu um erro de 
//parenteses, porque tem que colocar a quantidade de parenteses sem deixar de fechar a cadeia.

if (num % 2 === 0) {console.log("${num} é par")// a sigla % significa resto, ou seja se //
// o numero que meu cliente usar for divisivel por 2 e o resto for zero ele é par.
}   
else {console.log("${num} é impar")}

// else se usa quando uma coisa é diferente , nesse caso se o resultado for diferente 
// o numero é impar// lembrar sempre de colocar os strings para o texto, antes do 
// cifrão e a chave.
