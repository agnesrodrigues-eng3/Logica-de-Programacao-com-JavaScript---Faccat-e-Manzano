alert("Apresentar todos os números divisíveis por 4 que sejam menores que 200.")

for (let contadora = 1; contadora <= 200; contadora++) {
    if (contadora % 4 === 0) {
        console.log(contadora)
    }
}