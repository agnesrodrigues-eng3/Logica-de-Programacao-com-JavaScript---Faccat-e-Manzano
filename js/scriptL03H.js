alert("Apresentar a temperatura de celcius em fahrenheit")

let celcius = 10

while (celcius <= 100) {
   let fahrenheit = ((9 * celcius + 160) / 5)

   console.log(`Enquanto Celsius for, ${celcius} Fahrenheit será ${fahrenheit}`)
   
   celcius = celcius + 1

}
