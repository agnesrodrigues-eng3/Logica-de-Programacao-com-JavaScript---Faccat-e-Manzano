alert("Apresentar os resultados de uma tabuada de multiplicar (de 1 até 10) de um número qualquer")

let numero = parseInt(prompt("Digite o número ao qual você deseja visualizar a tabuada"))

for (let contadora = 1; contadora <= 10; contadora++) {

    const multiplicadora = numero * contadora
    console.log(`${numero} x ${contadora}= ${multiplicadora}`)
}
