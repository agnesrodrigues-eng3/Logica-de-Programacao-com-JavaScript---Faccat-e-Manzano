alert("Este programa solicitará os nomes de dois times de futebol e a quantidade de gols marcados por cada um. Em seguida, apresentará o vencedor da partida ou informará se houve empate.")

let primeiroTime = prompt("Digite o nome do primeiro time")
let golsPrimeiroTime = parseInt(prompt("Digite a quantidade de gols do primeiro time"))

let segundoTime = prompt("Digite o nome do segundo time")
let golsSegundoTime = parseInt(prompt("Digite a quantidade de gols do segundo time"))

if (golsPrimeiroTime > golsSegundoTime) {
    alert("O vencedor da partida foi " + primeiroTime + ", com " + golsPrimeiroTime + " gols marcados.")
} else if (golsSegundoTime > golsPrimeiroTime) {
    alert("O vencedor da partida foi " + segundoTime + ", com " + golsSegundoTime + " gols marcados.")
} else {
    alert("A partida terminou empatada! Ambos os times marcaram " + golsPrimeiroTime + " gols.")
}
