const pessoas = [
  { nome: "Alice", idade: 30 },
  { nome: "Bruno", idade: 25 },
  { nome: "Carla", idade: 42 },
  { nome: "Daniel", idade: 19 },
  { nome: "Elisa", idade: 35 }
];

for (const pessoa of pessoas) {
  console.log(`${pessoa.nome} tem ${pessoa.idade} anos.`);
  }


// for (let i = 0; i < pessoas.length; i++) {
//     console.log(${pessoas[i].nome} tem ${pessoas[i].idade} anos.);
// }

// pessoas.forEach(function(pessoa) {
// //   console.log(${pessoa.nome} tem ${pessoa.idade} anos.);