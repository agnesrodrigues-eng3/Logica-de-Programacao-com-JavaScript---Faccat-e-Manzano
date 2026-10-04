alert("Elaborar um programa que apresente como resultado o valor do fatorial dos valores ímpares situados na faixa numérica de 1 a 10")

for (let numero = 1; numero <= 10; numero += 2) {

    let fatorial = 1

    for (let contador = numero; contador >= 1; contador--) {
        fatorial= fatorial* contador
    }

    console.log(`${numero}! = ${fatorial}`)
}