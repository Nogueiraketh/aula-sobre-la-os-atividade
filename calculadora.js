alert(`Bem vinda a melhor calculadora mundial`)

let numero = Number(prompt(`Qual a tabuada que você quer saber?`));

let iniciotabuada = 1


while (iniciotabuada <= 10){
    resultado = numero * iniciotabuada
    alert(`resultado da ${numero} X ${iniciotabuada} e ${resultado};`);
    iniciotabuada = iniciotabuada + 1
}
