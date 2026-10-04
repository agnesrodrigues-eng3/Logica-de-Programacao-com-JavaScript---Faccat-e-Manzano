alert("Informe a e calcule o valor a ser pago pelas maçãs e pelos morangos")

let morangos = parseFloat(prompt("Qual foi a quantidade em Kg de morangos comprada por você?"))
let macas = parseFloat(prompt("Qual foi a quantidade em Kg de maçãs comprada por você?"))

let valorMacas = 0
let valorMorangos = 0
let valorTotal = 0

if (macas > 5) {
    valorMacas = macas * 1.50
} else {
    valorMacas = macas * 1.80
}

if (morangos > 5) {
    valorMorangos = morangos * 2.20
} else {
    valorMorangos = morangos * 2.50
}

valorTotal = valorMacas + valorMorangos

alert("O valor total das maçãs é: R$ " + valorMacas.toFixed(2) +
    "\nO valor total dos morangos é: R$ " + valorMorangos.toFixed(2) +
    "\nO valor total da compra é: R$ " + valorTotal.toFixed(2))
