alert("Informe a quantidade de veículos vendidos, o valor total das vendas, o salário fixo e o valor da comissão recebida por veículo vendido. O programa calculará o valor total a receber, considerando a comissão de 5% sobre as vendas.")

let carrosVendidos = parseInt(prompt("Quantidade de carros vendidos:"));
let valorTotalDeVendas = parseFloat(prompt("Digite o valor total das vendas:"));
let salarioFixo = parseFloat(prompt("Digite o valor do salário fixo:"));
let valorPorCarroVendido = parseFloat(prompt("Digite o valor da comissão por carro vendido:"));

const percentualComissao = 0.05;

let comissaoPorCarro = carrosVendidos * valorPorCarroVendido;
let comissaoPorVenda = valorTotalDeVendas * percentualComissao;

let valorAReceber = salarioFixo + comissaoPorCarro + comissaoPorVenda;


alert("O total a receber será, " +valorAReceber)