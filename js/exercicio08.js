alert("Informe para mim o número total de eleitores de um município e as quantidades de votos válidos, nulos e em branco. O programa irá calcular e apresentar o percentual que cada categoria representa em relação ao total de eleitores.")

let totalDeEleitores = parseInt(prompt("Digite o número total de eleitores:"));
let votosValidos = parseInt(prompt("Digite a quantidade de votos válidos:"));
let votosNulos = parseInt(prompt("Digite a quantidade de votos nulos:"));
let votosEmBranco = parseInt(prompt("Digite a quantidade de votos em branco:"));

let porcentagemVotosValidos = votosValidos / totalDeEleitores * 100;
let porcentagemVotosNulos = votosNulos / totalDeEleitores * 100;
let porcentagemVotosBrancos = votosEmBranco / totalDeEleitores * 100;

console.log(`Percentual de votos válidos: ${porcentagemVotosValidos.toFixed(2)}%`);
console.log(`Percentual de votos nulos: ${porcentagemVotosNulos.toFixed(2)}%`);
console.log(`Percentual de votos em branco: ${porcentagemVotosBrancos.toFixed(2)}%`);
