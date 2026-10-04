alert("Elaborar um programa que efetue o cálculo e no final apresente o somatório do número de grãos de trigo que se pode obter num tabuleiro de xadrez")

let graos = 1n
let quadros = 1
let acumuladora = 0n

do {
    acumuladora = acumuladora + graos
    graos = graos * 2n
    quadros++
}
while (quadros <= 64)
console.log(`A somatoria do número de grãos de trigo que se pode obter ${acumuladora}`)