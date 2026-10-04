alert(" informe dois números inteiros, para realizarmos a comparação entre os valores e apresentar o maior número entrer eles")

let numero1 = parseInt(prompt("Digite um valor"))
let numero2 = parseInt(prompt("Digite o segundo valor"))

if (numero1 < numero2) {
    alert("O maior número digitado entre os dois foi " + numero2)
} else {
    alert("O maior número digitado entre os dois foi " + numero1)
}