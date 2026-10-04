alert("Apresentar a conversão de Celsius para Fahrenheit")

let fahrenheit

for(let celsius=10; celsius<=100; celsius+=10){
    fahrenheit=(9*celsius+160)/5

    console.log(`Enquanto Celsius for ${celsius}, Fahrenheit será ${fahrenheit}`)
}
