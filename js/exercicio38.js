alert("Digite um números antes de permitir a entrada do usuário.")


let numero=parseInt(prompt("Digite seu número de usuário"))
let senha

    if(numero===1234){
       senha=parseInt(prompt("Digite sua senha"))
    }else {
        alert("Usuário inválido")
    }


    if(numero===1234 && senha===9999){
        alert("Acesso permitido")
    }else{
        alert("Acesso NEGADO!")
    }
