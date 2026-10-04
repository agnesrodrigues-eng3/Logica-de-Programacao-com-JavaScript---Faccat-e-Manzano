alert("Informe o nome do aluno e suas três notas. O programa calculará a média ponderada, considerando os pesos 2, 3 e 5 para cada avaliação, respectivamente, e apresentará o resultado final")

let aluno = prompt("Digite o nome do aluno:");

let primeiraNota = parseFloat(prompt("Digite a primeira nota do aluno:"));
let segundaNota = parseFloat(prompt("Digite a segunda nota do aluno:"));
let terceiraNota = parseFloat(prompt("Digite a terceira nota do aluno:"));

const pesoPrimeiraNota = 2;
const pesoSegundaNota = 3;
const pesoTerceiraNota = 5;

const somaDosPesos = pesoPrimeiraNota + pesoSegundaNota + pesoTerceiraNota;

let media = (primeiraNota * pesoPrimeiraNota + segundaNota * pesoSegundaNota + terceiraNota * pesoTerceiraNota) / somaDosPesos;

alert(`A média ponderada do aluno ${aluno} é: ${media.toFixed(2)}`);