alert("Este exercício tem como objetivo estimar seu peso ideal com base na altura e no sexo informado. Para realizar o cálculo, você deverá informar seu nome, selecionar o sexo (M para masculino ou F para feminino) e inserir sua altura em metros")

let nome = prompt("Digite seu nome")
let sexo = prompt("Digite seu sexo, sendo M para masculino e F para feminino")
let altura = parseFloat(prompt("Digite sua altura em metros"))

let pesoideal = 0
if (sexo === "M") {
    pesoideal = (72.7 * altura) - 58
} else {
    pesoideal = (62.1 * altura) - 44.7
}

alert(nome + " seu peso ideal é de " + pesoideal.toFixed(2) + "kg")