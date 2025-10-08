// 01 ) Um caixa eletrônico precisa identificar se o valor de saque digitado é par ou
// ímpar para escolher a gaveta de cédulas correta. Leia um número inteiro e exiba
// “Par” ou “Ímpar”

// const readline = require('readline-sync');
// let numero;
// do {
//     numero = parseInt(readline.question("Digite um numero (0 para encerrar): "));
//     if (numero !== 0) console.log(numero % 2 === 0 ? "Par" : "Ímpar");
// } 
// while (numero !== 0);


// 02) Em um show, só entra quem tiver 18 anos ou mais. Leia a idade do usuário e
// informe se ele pode ou não entrar.

// const readline = require('readline-sync');
// let idade = parseInt(readline.question("insira sua idade: "));
// if(idade >= 18){
//     console.log("sua idade é compatível com as regras do estabelecimento!");}
// else
//     (console.log("infelizmente você não atingiu a idade para participar desse show"));


//03) Leia o preço de dois produtos e informe qual é mais barato. Se forem iguais,
//exiba uma mensagem especial.

// const readline = require(`readline-sync`);
// let p1, p2; // aqui não precisa colocar o sinal de igual, pois não estou declarando nada
// //prompt() é quem pergunta.
// do {//parseFloat() transforma o que o usuário escreveu em um número com vírgula (ou ponto).
//   p1 = parseInt(readline.question("digite o preco do primeiro produto:"));
// } while (isNaN(p1));//isNaN(p1) verifica: “Isso que a pessoa digitou é um número ou não?”
// //Se a pessoa digitar algo errado (como uma letra), ele pergunta de novo até vir um número certinho.
// do {
//   p2 = parseInt(readline.question("digiteo preco do segundo produto:"));
// } while (isNaN(p2));

// console.log(///aqui eu tinha colocado alert, mas não entrou aí coloquei o console.log
//       p1 < p2
//     ? "O primeiro produto é mais barato."
//     : p2 < p1
//     ? "O segundo produto é mais barato."
//     : "Os dois produtos têm o mesmo preço! Oferta especial!"
// );//Esse jeito com ? e : se chama operador ternário, que é uma forma curtinha de escrever um if...else.


//04) Leia uma temperatura em graus Celsius e diga se a água estaria no estado
//sólido (≤0), líquido (entre 0 e 100) ou gasoso (>100).

// const readline = require(`readline-sync`);
// // aqui eu quis trabalhar com parseint pra ele entender que é um número
// let temperatura;

// do{
//    temperatura = parseInt(readline.question("insira a temperaatura em °C:"));
//  } while (isNaN(temperatura));
 
//  console.log(
//     temperatura <= 0
//       ? "estado solido (gelo)"
//       : temperatura <= 100
//       ? "estado liquido (agua)"
//       : "estado gasoso (vapor)"
// );

// 05) Leia uma nota (0 a 10). Se ≥7 aprovado, entre 5 e 6.9 recuperação, menor que 5
// reprovado.

// const readline = require(`readline-sync`);

// let nota;

// do {
//   nota = parseFloat(readline.question("Digite a nota (0 a 10):"));
// } while (isNaN(nota) || nota < 0 || nota > 10);

// console.log(
//   nota >= 7 ? "Aprovado" :
//   nota >= 5 ? "Recuperação" :
//   "Reprovado"
// );

//06) Se o cliente gastar mais de R$200, aplique 15% de desconto; senão, apenas 5%.

// const readline = require(`readline-sync`);
// let valor;

// do {
//   valor = parseInt(readline.question("Digite o valor da compra:"));
// } while (isNaN(valor) || valor < 0);

// let desconto = valor > 200 ? valor * 0.15 : valor * 0.05;
// let total = valor - desconto;

// console.log(`Desconto: R$${desconto.toFixed(2)}\nTotal a pagar: R$${total.toFixed(2)}`);

//07) Compare usuário e senha digitados com valores fixos. Se corretos, acesso
//liberado; senão, negado.

const readline = require(`readline-sync`)

const usuario = "Doceanny";
const senha = 123;

let usuarioDigitado;
let senhaDigitada;
let acessoLiberado = false;

do {
  usuarioDigitado = parseFloat(readline.question("Digite o usuário:"));
  senhaDigitada = parseFloat(readline.question("Digite a senha:"));

  if (usuarioDigitado === usuarioCorreto && senhaDigitada === senhaCorreta) {
    console.log("Acesso liberado");
    acessoLiberado = true;
  } else {
    console.log("Acesso negado. Tente novamente.");
  }

} while (!acessoLiberado);
console.log("fim do programa");



