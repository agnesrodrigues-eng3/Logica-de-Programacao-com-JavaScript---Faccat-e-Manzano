alert("Me informe o salário total de um vendedor, considerando seu salário fixo e as comissões recebidas sobre o valor das vendas realizadas.");

let salarioFixo = parseFloat(prompt("Digite o valor do seu salário fixo:"));
let vendas = parseFloat(prompt("Digite o valor total das vendas efetuadas:"));

let comissaoTotalDeVendas = 0;

if (vendas < 1500) {
    comissaoTotalDeVendas = vendas * 0.03;
} else {
    comissaoTotalDeVendas = (1500 * 0.03) + ((vendas - 1500) * 0.05);
}

let salarioTotal = salarioFixo + comissaoTotalDeVendas;

alert("O valor total do salário do vendedor será de R$ " + salarioTotal.toFixed(2));
