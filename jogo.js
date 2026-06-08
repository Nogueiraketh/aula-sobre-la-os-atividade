alert(`Bem vindo ao melhor jogo de adivinhação`);
alert(`você tera 3 chances para acerta o numero correto`)

let adivinhação = Number(prompt(`escreva qual numero vc acha que é`));

for(let tentativas = 3; tentativas > 0; tentativas = tentativas -1){

    if(adivinhação == 20){
        alert(`você acertou`)
        tentativas = 0 
    } else{
        alert(`você errou`)
    }

    if(tentativas == 1){
        alert(`você perdeu`)
    } else{
        adivinhação = Number(prompt(`escreva qual numero vc acha que é`));
    }
}