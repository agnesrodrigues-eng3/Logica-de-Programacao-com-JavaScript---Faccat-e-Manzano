alert("Solicitar 10 valores numéricos ao usuário e calcular a média aritmética dos valores informados")

let contadora = 1
let somadora = 0

while (contadora < 11) {

    let numero = parseInt(prompt("Digite um número de sua escolha"))
    somadora = somadora + numero
    contadora++
}

let mediaAritmetica = somadora / 10

console.log(`A soma dos números é ${somadora} e a média aritmética é ${mediaAritmetica}`)