alert("Apresentar os 15 primeiros termos da sequência de Fibonacci.")

let proximo = 0
let anterior = 0
let atual = 1

for(let contadora = 1; contadora <= 15; contadora++){
    console.log(atual)

    proximo = anterior + atual
    anterior = atual
    atual = proximo
}