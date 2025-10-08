// crie uma lista onde mostre o nome, idade
//de 3 pessoas em for off.

const pessoas = [
    {nome: "Maria", idade: 18},
    {nome: "Ana", idade: 15},
    {nome: "Rosa", idade: 13},
];    
for (const pessoa of pessoas){
    console.log(`nome: ${pessoa.nome} - idade: ${pessoa.idade} anos`);
};