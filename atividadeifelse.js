//Pesquise e traga de situações onde a lógica condicional () é usada.
//Pode ser em: Aplicativos (ex: WhatsApp, Uber, Netflix, jogos, etc.)
//Sistemas (caixa eletrônico, site de compras, etc.)
//Ou até no dia a dia (ex: “Se chover → levo guarda-chuva. Senão → vou sem guarda-chuva”).
// Explique nesses casos.Escolha e escreva um que simule essa decisão usando if/else.

// se Arianne fazer a atividade ela venceu. senao ela perdeu.

const readline = require("readline-sync");

let atividade = readline.question("Arianne fez a atividade? (sim/não)");

if (atividade==="sim"){console.log("então Arianne venceu");}

else if (atividade==="não"){console.log("então Arianne perdeu");}

else{console.log("então Arianne perdeu");}
console.log("fim do programa");




