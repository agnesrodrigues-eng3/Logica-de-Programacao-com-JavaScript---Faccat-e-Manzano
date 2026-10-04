//Qualquer sistema computacional é composto por 3 grandes partes: Sendo elas:
/*
1: Entrada de dados
2: Processamento de dados
3: Saída de dados
explicado por já já*/
alert("Programa tabuada")

let numero=0
let multiplicacao=0
let contador=1

numero=parseInt(prompt("Digite um número para descobrir sua tabuada de 1 a 10:"))
while (contador<11){
multiplicacao=numero*contador
console.log( `${numero} X ${contador} = ${multiplicacao}`)
contador=contador+1
}