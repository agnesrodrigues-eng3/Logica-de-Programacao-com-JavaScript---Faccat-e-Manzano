alert("Informe a quantidade de maçãs que deseja comprar. Ao final será calculado o valor total da compra conforme a quantidade adquirida.");

let macasCompradas = parseInt(prompt("Digite a quantidade de maçãs compradas:"));
let valorTotal;

if (macasCompradas < 12) {
    valorTotal = macasCompradas * 1.3;
} else {
    valorTotal = macasCompradas * 1;
}


alert("O valor total da compra será: R$ " + valorTotal.toFixed(2));