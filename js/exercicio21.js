alert("Informe o horário de início e o horário de término de uma partida de xadrez. Para apresentar qual foi a duração total da partida em horas.");

let horarioInicio = parseInt(prompt("Digite o horário de início da partida:"));
let horarioFim = parseInt(prompt("Digite o horário de término da partida:"));

let duracaoPartida;

if (horarioInicio > horarioFim) {
    duracaoPartida = (24 - horarioInicio) + horarioFim;
} else {
    duracaoPartida = horarioFim - horarioInicio;
}

alert("A duração da partida de xadrez foi de " + duracaoPartida + " hrs.");
