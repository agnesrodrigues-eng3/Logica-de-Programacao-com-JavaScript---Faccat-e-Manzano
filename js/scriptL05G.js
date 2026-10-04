alert("Apresentar os resultados das potências de 3, variando do expoente 0 até o expoente 15.")

let potencia = 1
let numero = 3

for (let expoente = 0; expoente <= 15; expoente++) {
    console.log(`${numero}^ ${expoente}= ${potencia}`)
    potencia = potencia * numero
}