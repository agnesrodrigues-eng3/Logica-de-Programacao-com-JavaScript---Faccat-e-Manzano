alert("Apresentarei os 15 primeiros termos da sequência de Fibonacci.")

let anterior = 0
let atual = 1
let contadora = 1

while (contadora <= 15) {
    console.log(atual)

    let proximo = anterior + atual
    anterior = atual
    atual = proximo

    contadora++
}