alert("Elaborar um programa que apresente no final o somatório dos valores pares existentes na faixa de 1 até 500.")

let somadora = 0

for (let contadora = 2; contadora <= 500; contadora += 2) {
    somadora = somadora + contadora

}
console.log(`O total da somatoria dos números pares é ${somadora}`)
script