const botoes = document.querySelectorAll(".botao");
const textos = document.querySelectorAll(".aba-conteudo");

// Lógica de troca de abas
for (let i = 0; i < botoes.length; i++) {
    botoes[i].onclick = function () {
        // Remove a classe ativo de todos antes de adicionar no clicado
        for (let j = 0; j < botoes.length; j++) {
            botoes[j].classList.remove("ativo");
            textos[j].classList.remove("ativo");
        }
        botoes[i].classList.add("ativo");
        textos[i].classList.add("ativo");
    }
}

// Lógica do Cronômetro
const contadores = document.querySelectorAll(".contador");
const datas = [
    new Date("2026-12-31T23:59:59"),
    new Date("2026-11-30T23:59:59"),
    new Date("2026-10-30T23:59:59"),
    new Date("2026-09-30T23:59:59")
];

function calculaTempo(dataFutura) {
    const agora = new Date();
    const diferenca = dataFutura - agora;

    if (diferenca < 0) {
        return "Prazo Encerrado";
    }

    const dias = Math.floor(diferenca / (1000 * 60 * 60 * 24));
    const horas = Math.floor((diferenca / (1000 * 60 * 60)) % 24);
    const minutos = Math.floor((diferenca / (1000 * 60)) % 60);
    const segundos = Math.floor((diferenca / 1000) % 60);

    return `${dias} dias ${horas} horas ${minutos} minutos ${segundos} segundos`;
}

function atualizaCronometros() {
    for (let i = 0; i < contadores.length; i++) {
        contadores[i].textContent = calculaTempo(datas[i]);
    }
}

// Inicia a atualização automática
setInterval(atualizaCronometros, 1000);

// Chamada inicial para não começar vazio
atualizaCronometros();