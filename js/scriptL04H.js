alert("O programa calcula a área total de uma residência a partir das medidas de seus cômodos.")

let resposta = 'SIM'
let areaTotal = 0

do {
    let nomeComodo = prompt("Digite o nome do cômodo (ex: sala de estar, quarto)")
    let largura = parseFloat(prompt("Digite a largura deste cômodo"))
    let comprimento = parseFloat(prompt("Digite o comprimento deste cômodo"))

    let areaComodo = comprimento * largura

    areaTotal = areaTotal + areaComodo

    console.log(`A área total do ${nomeComodo} é ${areaComodo} m²`)

    resposta = prompt("Deseja calcular a área de outro cômodo? SIM/NÃO")

} while (resposta !== 'NÃO')

console.log(`A área total da sua residência é de ${areaTotal} m²`)