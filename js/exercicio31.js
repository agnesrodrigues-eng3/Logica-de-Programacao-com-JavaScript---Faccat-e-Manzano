alert(" Digite três valores e veremos se os valores digitados podem formar um triângulo.")

let a=parseInt(prompt("Digite o valor para o lado A do triângulo"))
let b=parseInt(prompt("Digite o valor para o lado B do triângulo"))
let c=parseInt(prompt("Digite o valor para o lado C do triângulo"))

if (a < b + c && b < a + c && c < a + b) {
    alert("Os tamanhos formam um triângulo!");
} else {
    alert("Os tamanhos não formam um triângulo!!");
}

