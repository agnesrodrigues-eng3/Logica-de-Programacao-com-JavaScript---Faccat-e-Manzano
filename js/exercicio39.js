alert("Lidando com operadores lógicos.")

let A = true
let B = true
let C = false

let resultadoA = (A && B) || (A !== B)

let resultadoB = (A || B) && (A && C)

let resultadoC = A || (C && (B !== (A && !B)))

console.log(resultadoA)
console.log(resultadoB)
console.log(resultadoC)