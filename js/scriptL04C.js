alert("Apresentar todos os números inteiros divisíveis por 4 que sejam menores que 200")

let contadora = 1

do {
    if (contadora % 4 === 0) {
        console.log(`O número divisível por 4 é ${contadora}`)
    }

    contadora++
}
while (contadora < 200)
