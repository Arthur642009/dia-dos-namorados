const dataInicio = new Date("2025-06-12");

const hoje = new Date();

const diferenca = hoje - dataInicio;

const dias = Math.floor(
    diferenca / (1000 * 60 * 60 * 24)
);

document.getElementById("dias").innerHTML =
dias + " dias ❤️";

document.getElementById("botao")

.addEventListener("click",()=>{

window.scrollTo({

top:700,

behavior:"smooth"

});

});