alert("Apresentar o total da soma obtida dos cem primeiros números inteiros (1+2+3+4+...+98+99+100).")

let somadora = 0

for(let contadora = 1; contadora <= 100; contadora++){
     somadora = somadora + contadora
}

console.log(`A somatória obtida dos cem primeiros números inteiros forma ${somadora}`)