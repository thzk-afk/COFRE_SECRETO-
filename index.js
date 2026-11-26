
const senhaSecreta = "357";

function executarAcao(acao) {

    const num0 = document.getElementById("num0").value;
    const num1 = document.getElementById("num1").value;
    const num2 = document.getElementById("num2").value;

    const mensagem = document.getElementById("mensagem");

    if (acao === "jogar") {

        if (num0 === "" || num1 === "" || num2 === "") {
            mensagem.innerText = "Digite os três números!";
            return;
        }

        const tentativa = num0 + num1 + num2;

        if (tentativa === senhaSecreta) {
            mensagem.innerText = "🔓 Parabéns! Cofre aberto!";
            mensagem.style.color = "#28a745";
        } else {
            mensagem.innerText = "❌ Senha incorreta! Tente novamente.";
            mensagem.style.color = "#ff4444";
        }
    }

    else if (acao === "dica") {
        mensagem.innerText = "💡 Dica: o primeiro número é 3.";
        mensagem.style.color = "#F39C12";
    }

    else if (acao === "limpar") {

        document.getElementById("num0").value = "";
        document.getElementById("num1").value = "";
        document.getElementById("num2").value = "";

        mensagem.innerText = "Aguardando tentativa...";
        mensagem.style.color = "white";
    }
}
