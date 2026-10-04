alert("Informe o salário atual de um funcionário e o percentual de reajuste aplicado. O programa calculará o valor do reajuste e apresentará o novo salário.")

let salario = parseFloat(prompt("Digite o valor do seu salário:"));
let reajuste = parseFloat(prompt("Digite o percentual de reajuste:"));

let valorDoReajuste = salario * reajuste / 100;
let salarioAtual = salario + valorDoReajuste;

alert(`O valor do reajuste será R$ ${valorDoReajuste.toFixed(2)}.
Seu salário atualizado será R$ ${salarioAtual.toFixed(2)}`);