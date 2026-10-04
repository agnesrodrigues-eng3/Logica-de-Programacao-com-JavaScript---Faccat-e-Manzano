alert("Apresentar os números inteiros de 15 a 200 elevados ao quadrado")

let potencia = 2
let contadora = 15

do {
    let resultado = contadora ** potencia

    console.log(`O resultado ao quadrado dos valores será ${contadora} ^ ${potencia} = ${resultado}`)

    contadora++
}
while (contadora <= 200)
