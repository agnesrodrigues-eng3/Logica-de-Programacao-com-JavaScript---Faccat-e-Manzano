alert("informe dois números inteiros, para reeexibi-lo em ordem crescente")

let numero1 = parseInt(prompt("Digite o primeiro um número"))
let numero2 = parseInt(prompt("Digite o segundo número"))

if (numero1 > numero2) {
    alert("Seus valores em ordem crescente serão " + numero2 + " e " + numero1)
} else {
    alert("Seus valores em ordem crescente serão " + numero1 + " e " + numero2)
}