alert("Apresentar o final da soma dos valores pares do número 500")

let contadora = 1
let somadora = 0


while (contadora < 501) {
    if (contadora % 2 == 0)
        somadora = somadora + contadora
    contadora = contadora + 1
}

console.log(`A soma total dos números pares de 500 é: ${somadora}`)

