alert(" Elaborar um programa que apresente o resultado inteiro da divisão de dois números quaisquer. Para a elaboração do programa, não utilizar em hipótese alguma o conceito do operador aritmético DIV.")


let numero
let numero2
let divisao
let contadora = 0

numero = parseInt(prompt("Digite um número"))
numero2 = parseInt(prompt("Digite outros número"))

divisao = numero

do {
    divisao = divisao - numero2
    contadora++

} while (divisao >= numero2)
console.log(`O resultado inteiro da divisão de ${numero} / ${numero2} = ${contadora}`)
