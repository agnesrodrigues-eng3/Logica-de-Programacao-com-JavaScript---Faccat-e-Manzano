alert("Descubra a quantidade salárial que você irá receber este mês")

let salarioHora = parseFloat(prompt("Digite o valor que você recebe por hora trabalhada:"));
let horasTrabalhadas = parseFloat(prompt("Digite a quantidade de horas trabalhadas neste mês:"));

let horasRegulares = 40 * 4;
let salarioTotal = 0;

if (horasTrabalhadas > horasRegulares) {
    let horasExtras = horasTrabalhadas - horasRegulares;
    let salarioRegular = salarioHora * horasRegulares;
    let salarioExtra = salarioHora * horasExtras * 1.5;

    salarioTotal = salarioRegular + salarioExtra;
} else {
    salarioTotal = salarioHora * horasTrabalhadas;
}

alert("O valor total que você irá receber será de R$ " + salarioTotal.toFixed(2));

