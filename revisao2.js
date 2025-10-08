// fazer um programa onde pede 3notas, calcular a media das 
// 4 notas, onde ele precisa >=7 é aprovado e <7 é reprovado.

const readline = require("readline-sync");

let nota1= parseFloat(readline.question("informe a primeira nota"))
let nota2= parseFloat(readline.question("informe a segunda nota"))
let nota3= parseFloat(readline.question("informe a terceira nota"))


let media = (nota1+nota2+nota3)/3;

if (media >=7){console.log("aprovado")}// aqui deu um erro de pontuação no bloco
else {console.log("reprovado")}// aqui o else não precisa declarar a media,
// pois ele já entende o resultado diferente de aprovado.
// nesse caso abre a chave e imprime na tela o que está se pedindo.
// o sinal de ponto e vígula não é obrigatorio no java script, porém é bom utilizar 
// pois em outras linguagens de programação precisa saber usar.


