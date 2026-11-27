
let conta = "";

function adicionar(valor) {
    conta += valor;
    document.getElementById("resultado").value = conta;
}

function limpar() {
    conta = "";
    document.getElementById("resultado").value = "";
}

function apagar() {
    conta = conta.slice(0, -1);
    document.getElementById("resultado").value = conta;
}

function calcular() {
    try {
        conta = eval(conta);
        document.getElementById("resultado").value = conta;
    } catch {
        document.getElementById("resultado").value = "Erro";
        conta = "";
    }
}
