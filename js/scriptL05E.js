alert("Apresentar todos os valores numéricos inteiros ímpares situados na faixa de 0 a 20.")

for (let contadora = 0; contadora <= 20; contadora++) {
    if (contadora % 2 === 1) {
        console.log(contadora)
    }
}