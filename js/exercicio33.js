alert("Este programa solicitará dois números inteiros e apresentará qual deles é maior ou se ambos possuem o mesmo valor.")

let primeiroValor = parseInt(prompt("Digite o primeiro valor"))
let segundoValor = parseInt(prompt("Digite o segundo valor"))

if (primeiroValor > segundoValor) {
    alert("O primeiro valor é maior que o segundo. Primeiro valor: " + primeiroValor + ". Segundo valor: " + segundoValor)
} else if (segundoValor > primeiroValor) {
    alert("O segundo valor é maior que o primeiro. Segundo valor: " + segundoValor + ". Primeiro valor: " + primeiroValor)
} else {
    alert("Os valores são iguais. Ambos possuem o valor " + primeiroValor)
}
