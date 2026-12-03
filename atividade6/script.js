function site(){
    let nome;
    let resultado;
    let agora = new Date;

    nome = prompt("Qual é o seu nome?");
    result = window.document.getElementById('resultado');

    result.innerHTML = `<p>Olá, ${nome} </br> O sistema enviou a informação: <mark>${agora}</mark></p>`;

}