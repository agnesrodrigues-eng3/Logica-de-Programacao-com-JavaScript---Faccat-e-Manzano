alert("Ler 15 valores inteiros não negativos e apresentar o somatório dos fatoriais.")

let contadora=1
let somadora=0

do {
    const valorLido=parseInt(prompt("Digite um valor"))
    let fatorial=1
    let contadoraFatorial=1

    do {
        fatorial=fatorial*contadoraFatorial
        contadoraFatorial++
    } while (contadoraFatorial<=valorLido)

    somadora=somadora+fatorial
    contadora++
} while (contadora<=15)

console.log(`O somatório dos fatoriais é: ${somadora}`)