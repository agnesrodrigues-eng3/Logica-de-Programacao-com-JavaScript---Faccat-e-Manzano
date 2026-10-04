alert("Apresentar os resultados das potências de 3, variando do expoente 0 até o expoente 15")

let potenciacao=1
let contadora=0
let numero=3

while (contadora<16)  {
console.log(`${numero}^ ${contadora}= ${potenciacao}`)
potenciacao=potenciacao*numero
contadora++

}

