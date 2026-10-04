alert("Para calcular a quantidade média de estoque de um produto, me informe suas quantidades mínima e máxima, para verificar se é necessário realizar uma nova compra com base na quantidade atual.");

let quantidadeAtual = parseInt(prompt("Digite a quantidade atual em estoque"));
let quantidadeMaxima = parseInt(prompt("Digite a quantidade máxima em estoque"));
let quantidadeMinima = parseInt(prompt("Digite a quantidade mínima em estoque"));

let quantidadeMedia = (quantidadeMaxima + quantidadeMinima) / 2;

alert("A quantidade média em estoque é: " + quantidadeMedia);

if (quantidadeAtual >= quantidadeMedia) {
    alert("Não efetuar compra.");
} else {
    alert("Efetuar compra.");
}
