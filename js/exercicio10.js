alert("Informe o custo de fábrica de um automóvel. O programa calculará os valores referentes aos impostos e à distribuição, apresentando o custo final do veículo para o consumidor.")

const percentualImposto = 45;
const percentualDistribuicao = 28;

let valorImposto = valorDeFabrica * percentualImposto / 100;
let valorDistribuicao = valorDeFabrica * percentualDistribuicao / 100;

let valorTotal = valorDeFabrica + valorImposto + valorDistribuicao;

alert("O valor final do veículo a ser pago será ," +valorTotal)