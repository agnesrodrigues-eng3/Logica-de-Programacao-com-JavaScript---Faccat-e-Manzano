alert("Me informe três valores e te mostrarei o maior dentre eles")

let numero1=parseInt(prompt("Digite o primeiro valor"))
let numero2=parseInt(prompt("Digite o segundo valor"))
let numero3=parseInt(prompt("Digite o terceiro valor"))

if (numero1 >= numero2 && numero1 >= numero3) {
    alert("O maior número é: " + numero1);

} else if (numero2 >= numero1 && numero2 >= numero3) {
    alert("O maior número é: " + numero2);

} else {
    alert("O maior número é: " + numero3);
}