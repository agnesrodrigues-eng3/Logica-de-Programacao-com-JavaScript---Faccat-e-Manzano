alert("Apresentarei a soma dos números pares no intervalo de 50 a 70 e calcular a média aritmética desses valores")

let contadora = 50
let somadora = 0

while (contadora < 71) {

    if (contadora % 2 === 0) {
        somadora = somadora + contadora
    }

    contadora++
}

let mediaAritmetica = somadora / 11

console.log(`O valor da soma é ${somadora}, já a média aritmética é ${mediaAritmetica}`)
