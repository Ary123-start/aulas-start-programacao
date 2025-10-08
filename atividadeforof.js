// Criar uma lista, pedindo ao usuário que preencha esta lista com 
// informações de 5 alunos (nome e nota), cada aluno estará armazenado
// em um objeto. Após isso, deverá calcular a média das notas desses
// alunos e imprimir na tela. Em seguida, o programa vai questionar se
// deseja repetir todo o processo.



const readline = require('readline-sync');

let lista = [];// aqui nessa linha é array que  trabalha junto com o push 
// são colchetes e eles ficam vazio.
let continuar;

do {
    let nome = readline.question("Insira um nome: ");
    let nota = Number(readline.question(`Insira a nota de ${nome}: `));// na esquecer de col
    
    lista.push({nome: nome, nota: nota});
    
    continuar = readline.question("Digite 'sim' para continuar ou qualquer tecla para encerrar");
    
} while (continuar.toLowerCase() == "sim");

console.log("\nLista Final: ");

let soma = 0;
for (let valor of lista){
    soma += (valor.nota);
}

let media = Number(soma/lista.length).toFixed(2);
console.log(`Media das notas = ${media}`);