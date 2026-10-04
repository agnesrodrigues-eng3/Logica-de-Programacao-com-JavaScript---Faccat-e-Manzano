alert("Me informe três números, para que eu possa somar os dois maiores valores entre entre eles e apresentar o resultado a você");

let primeiro = parseInt(prompt("Digite o primeiro valor"));
let segundo = parseInt(prompt("Digite o segundo valor"));
let terceiro = parseInt(prompt("Digite o terceiro valor"));

let menor;
let soma; 

if (primeiro <= segundo && primeiro <= terceiro) {
    menor = primeiro;
} else if (segundo <= primeiro && segundo <= terceiro) {
    menor = segundo;
} else {
    menor = terceiro;
}

soma = (primeiro + segundo + terceiro) - menor;

alert("A soma dos dois maiores valores é: " + soma);
