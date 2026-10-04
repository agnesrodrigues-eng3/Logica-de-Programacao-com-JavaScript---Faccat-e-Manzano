alert("Vamos calcular aproximadamente quantos dias você já viveu! Para isso, me informe a seguir, sua idade em anos, o mês atual e o dia do mês em que você está");

let idade = parseInt(prompt("Digite sua idade atual"));
let mes = parseInt(prompt("Digite o número do mês atual"));
let dias = parseInt(prompt("Digite o dia atual do mês que você se encontra:"));

let diasNosAnos = idade * 365;
let totalDeMeses = mes * 30;

let totalDeDias = diasNosAnos + totalDeMeses + dias;

alert("A quantidade aproximada de dias vividos é: " + totalDeDias);
