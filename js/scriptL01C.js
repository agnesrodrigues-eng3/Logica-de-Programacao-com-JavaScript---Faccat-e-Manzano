alert("Calcular o volume de uma lata de óleo")

let raio=parseInt(prompt("Qual o valor do raio desta lata de óleo"))
let altura=parseInt(prompt("Qual é a altura desta lata"))

let volume=Math.PI*(raio**2)*altura

console.log(`O volume de sua lata de óleo será ${volume.toFixed(2)}`)