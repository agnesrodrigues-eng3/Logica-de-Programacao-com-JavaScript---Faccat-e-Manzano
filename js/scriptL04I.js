alert("Elaborar um programa que leia os números digitados até que seja digitado um número negativo, ao final apresentaremos o maior e o menor número digitado")

let numero
let menor
let maior
let contador = 1

do {
    numero = parseInt(prompt("Digite um número"))

    if (numero >= 0) {

        if (contador === 1) {
            maior = numero
            menor = numero
        } else {
            if (numero > maior) {
                maior = numero
            }


            if (numero < menor) {
                menor = numero
            }
        }

        contador++

    }

} while (numero >= 0)
console.log(`O maior número digita é ${maior} o menor número digitado é ${menor}`)
