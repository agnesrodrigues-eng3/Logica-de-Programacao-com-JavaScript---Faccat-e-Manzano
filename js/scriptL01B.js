alert("Converta uma temperatura de Fahrenheit para Celsius.")

let fahrenheit = parseFloat(prompt("Digite uma temperatura em Fahrenheit"))

let celsius = (fahrenheit - 32) * (5 / 9)

console.log(`Enquanto Fahrenheit for ${fahrenheit}, Celsius será ${celsius.toFixed(2)}`)
