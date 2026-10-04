alert("Informe as idades de dois homens e duas mulheres")

let soma
let produto

let mulherMaisNova = parseInt(prompt("Digite a idade da mulher mais nova"))
let mulherMaisVelha = parseInt(prompt("Digite a idade da mulher mais velha"))

let homemMaisVelho = parseInt(prompt("Digite a idade do homem mais velho"))
let homemMaisNovo = parseInt(prompt("Digite a idade do homem mais novo"))

if (homemMaisVelho > homemMaisNovo && mulherMaisVelha > mulherMaisNova) {

    soma = homemMaisVelho + mulherMaisNova
    produto = homemMaisNovo * mulherMaisVelha

    alert("A soma do homem mais velho com a mulher mais nova é: " + soma + 
    ". O produto do homem mais novo com a mulher mais velha é: " + produto)

} else {
    alert("As idades informadas não correspondem à ordem solicitada.")
}
