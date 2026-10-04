alert("Calcular a área total dos comodos de uma casa")


let resposta = 'SIM'

while (resposta !== 'NÂO') {
    let nome = prompt("Digite o nome do cômodo ao qual você deseja saber (ex:sala de estar, quarto")
    let comprimento = parseFloat(prompt("Digite o comprimento deste cômodo "))
    let largura = parseFloat(prompt("Digite a largura deste comôdo em m²"))

    let areatotal = comprimento * largura

    console.log(`A área total do ${nome} é ${areatotal} m²`)

    resposta = prompt("Deseja descobrir a área total de outro cômodo de sua casa?SIM?NÂO")

}



