alert("Programa para executar a leitura de números inteiros até que seja digitado um valor negativo, parando o programa")

let numero=parseInt(prompt("Digite um número"))

let menor=numero
let maior=numero

while(numero>=0) {


    if (numero<menor){
    menor=numero
    }
     if (numero>maior){
    maior=numero
    }


numero=parseInt(prompt("Digite um outro valor. Caso queira parar, digite um valor menor que 0"))
}

console.log(`Número maior ${maior} ,  numero menor${menor} digitados até agora`)
