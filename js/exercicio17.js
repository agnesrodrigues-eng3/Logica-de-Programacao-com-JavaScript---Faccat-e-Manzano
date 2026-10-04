alert("Me informe as notas da primeira e da segunda avaliação de um aluno. Através delas iremos calcular a média aritmética e apresentar se ele foi aprovado ou não");

let primeiraNota = parseFloat(prompt("Digite a primeira nota:"));
let segundaNota = parseFloat(prompt("Digite a segunda nota:"));

let mediaAritmetica = (primeiraNota + segundaNota) / 2;

if (mediaAritmetica < 5) {
    alert("Este aluno foi REPROVADO!");
} else {
    alert("Este aluno foi APROVADO!");
}
