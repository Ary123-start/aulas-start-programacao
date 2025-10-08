 const readline = require("readline-sync");

 let nota1 = parseFloat(readline.question("informe a primeira nota"));
 let nota2 = parseFloat(readline.question("informe a segunda nota"));
 let nota3 = parseFloat(readline.question("informe a terceira nota"));

 let media = (nota1+nota2+nota3)/3;

 if (media >=7) {console.log("aprovado")}




 
 