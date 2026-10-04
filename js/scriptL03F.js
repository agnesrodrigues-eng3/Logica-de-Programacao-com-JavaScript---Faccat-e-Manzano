alert('Valor de uma potência de uma base "B" elevada ao expoente "E"')

let b = parseInt(prompt("Digite um valor para a base B"))
let e = parseInt(prompt("Digite o valor para o expoente E"))

let potencia = 1
let contadora = 0

while (contadora < e) {
    potencia = potencia * b
    contadora++
}

console.log(`O resultado de ${b} elevado a ${e} é ${potencia}`)