alert("Informe um número para verificarmos se ele é positivo ou negativo")

let numero=parseInt(prompt("Digite um número"));

if (numero < 0){
    alert("Este número é negativo");
} 
else if(numero > 0){
    alert("Este número é positivo");
}
else {
    alert("Este número é igual a zero");
}