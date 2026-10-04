alert("Digite três números inteiros e apresentarei os valores organizados em ordem crescente.")

let primeiroValor = parseInt(prompt("Digite o primeiro valor"))
let segundoValor = parseInt(prompt("Digite o segundo valor"))
let terceiroValor = parseInt(prompt("Digite o terceiro valor"))

let menor
let maior

if (primeiroValor <= segundoValor && primeiroValor <= terceiroValor) {
    menor = primeiroValor
} else if (segundoValor <= primeiroValor && segundoValor <= terceiroValor) {
    menor = segundoValor
} else {
    menor = terceiroValor
}

if (primeiroValor >= segundoValor && primeiroValor >= terceiroValor) {
    maior = primeiroValor
} else if (segundoValor >= primeiroValor && segundoValor >= terceiroValor) {
    maior = segundoValor
} else {
    maior = terceiroValor
}

let meio = (primeiroValor + segundoValor + terceiroValor) - maior - menor

alert("A ordem crescente dos três valores digitados é: " + menor + ", " + meio + ", " + maior)
