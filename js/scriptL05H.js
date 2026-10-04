alert("Elaborar um programa que apresente o resultado de uma potência de uma base qualquer elevada a um expoente qualquer.")

let base = parseInt(prompt("Digite um valor para a base B"))
let expoente = parseInt(prompt("Digite um valor para o expoente E"))

let potencia = 1

for(let contadora = 1; contadora <= expoente; contadora++){
    potencia = potencia * base
}

console.log(`O número ${base}^${expoente} = ${potencia}`)