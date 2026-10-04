alert("Informe o valor do abastecimento considerando a quantidade de litros e o tipo de combustível.")

let litrosVendidos = parseFloat(prompt("Digite a quantidade de litros vendidos"))
let tipoDeCombustivel = prompt("Digite o tipo do combustível: A para álcool e B para gasolina")
let valorTotal = 0

if (tipoDeCombustivel === 'A') {

    if (litrosVendidos <= 20) {
        valorTotal = (litrosVendidos * 2.90) * (1 - 0.03)
    } else {
        valorTotal = (litrosVendidos * 2.90) * (1 - 0.05)
    }

} else if (tipoDeCombustivel === 'B') {

    if (litrosVendidos <= 20) {
        valorTotal = (litrosVendidos * 3.30) * (1 - 0.04)
    } else {
        valorTotal = (litrosVendidos * 3.30) * (1 - 0.06)
    }

} else {
    alert("Tipo de combustível inválido.")
}

if (tipoDeCombustivel === 'A' || tipoDeCombustivel === 'B') {
    alert("O valor total a ser pago será: R$ " + valorTotal.toFixed(2))
}
