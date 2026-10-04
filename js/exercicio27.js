alert("Me informe um número para se o número informado é positivo, negativo ou igual a zero.");

let numero = parseInt(prompt("Digite um valor:"));

if (numero > 0) {
    alert("Este número é positivo");
} else if (numero === 0) {
    alert("Este número é igual a zero");
} else {
    alert("Este número é negativo");
}
