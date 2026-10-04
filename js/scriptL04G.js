alert("Elaborar um programa que apresente como resultado o valor do fatorial dos valores ímpares situados na faixa numérica de 1 a 10")

let contadora = 1

do {
    let fatorial = 1
    let contadorFatorial = 1

    do {
        fatorial = fatorial * contadorFatorial
        contadorFatorial++

    } while (contadorFatorial <= contadora)

    console.log(`O fatorial de ${contadora} é: ${fatorial}`)

    contadora = contadora + 2

} while (contadora <= 10)