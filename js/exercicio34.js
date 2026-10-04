alert("Calculadora que multiplica dois números, soma 5 e classifica o resultado em A, B ou C conforme o valor final.");

let x = parseFloat(prompt("Digite o valor de x:"));
let y = parseFloat(prompt("Digite o valor de y:"));

let z = (x * y) + 5;

let resposta;

if (z <= 0) {
    resposta = 'A';
} else {
    if (z <= 100) {
        resposta = 'B';
    } else {
        resposta = 'C';
    }
}

alert("z = " + z + ", resposta = " + resposta);