alert("Este programa solicitará valores numéricos e apresentará o somatório, a média aritmética e a quantidade de valores informados.")

let valorDigitado
let quantidadeValores = 0
let somaTotal = 0

do {
    valorDigitado = parseFloat(prompt("Digite um valor"))

    if (valorDigitado >= 0) {
        somaTotal = somaTotal + valorDigitado
        quantidadeValores++
    }

} while (valorDigitado >= 0)

if (quantidadeValores > 0) {
    const mediaAritmetica = somaTotal / quantidadeValores

    console.log(`Somatório: ${somaTotal}`)
    console.log(`Média aritmética: ${mediaAritmetica}`)
    console.log(`Quantidade de valores lidos: ${quantidadeValores}`)

} else {
    console.log("Nenhum valor válido foi informado.")
}