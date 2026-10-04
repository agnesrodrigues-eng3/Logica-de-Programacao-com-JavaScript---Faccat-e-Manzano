alert("Ler os números da conta de um cliente e verificar se ele está com saldo positivo ou negativo")

let saldo = parseFloat(prompt("Digite o valor do seu saldo atual"))
let credito = parseFloat(prompt("Digite o valor que você ainda possuí no cartão de crédito"))
let debito = parseFloat(prompt("Digite o valor que você possui de débito em  sua conta"))

let saldoAtual = saldo - debito + credito

if (saldoAtual > 0) {
    alert("Seu saldo está positivo.");
} else if (saldoAtual < 0) {
    alert("Seu saldo está negativo.");
} else {
    alert("Seu saldo está zerado.");
}