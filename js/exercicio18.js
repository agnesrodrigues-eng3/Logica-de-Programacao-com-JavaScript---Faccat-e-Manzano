alert("Me informe o ano atual e o ano de seu nascimento. E irei verificar se possuí idade miníma para votar");

let anoAtual = parseInt(prompt("Digite o ano atual:"));
let anoNascimento = parseInt(prompt("Digite seu ano de nascimento:"));

let idade = anoAtual - anoNascimento;

if (idade < 16) {
    alert("Você ainda não possui idade para votar!");
} else {
    alert("Você já possui idade para votar!");
}
