function parouimpar(){
    let numero;
    let resultado;

    numero = Number(prompt("digite um numero:"));
    resultado = numero % 2;

    if(numero % 2 == 0){
        alert("O número é par");
    }else{
        alert("O número é ímpar")
}
}