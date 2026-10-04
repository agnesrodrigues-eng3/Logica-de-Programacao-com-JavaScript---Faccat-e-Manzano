alert("Apresentar o total das somas obtidas dos 100 números inteiros")

let somadora = 0
let contadora = 1


while (contadora < 101) {
    somadora = somadora + contadora
    contadora = contadora + 1
}
console.log(`O resultado da soma dos números inteiros são: ${somadora}`)


