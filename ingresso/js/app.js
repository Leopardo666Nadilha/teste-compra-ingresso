quantidadePista = document.getElementById("qtd-pista").innerText;
quantidadeSuperior = document.getElementById("qtd-superior").innerText;
quantidadeInferior = document.getElementById("qtd-inferior").innerText;

function comprar(){
    tipoIngresso = document.getElementById("tipo-ingresso").value;
    quantidadeIngresso = document.getElementById("qtd").value;
    if (tipoIngresso == "pista") {
        if (quantidadeIngresso > quantidadePista) {
            alert("Quantidade de ingressos insuficiente na Pista.");
        } else {
            alert(`Compra realizada com sucesso para ${quantidadeIngresso} ingresso(s) na Pista.`);
            quantidadePista = quantidadePista - quantidadeIngresso;
            document.getElementById("qtd-pista").innerText = quantidadePista;
        }
    }else if (tipoIngresso == "superior") {
        if (quantidadeIngresso > quantidadeSuperior) {
            alert("Quantidade de ingressos insuficiente na Cadeira Superior.");
        } else {
            alert(`Compra realizada com sucesso para ${quantidadeIngresso} ingresso(s) na Cadeira Superior.`);
            quantidadeSuperior = quantidadeSuperior - quantidadeIngresso;
            document.getElementById("qtd-superior").innerText = quantidadeSuperior;
        }
    }else if (tipoIngresso == "inferior") {
        if (quantidadeIngresso > quantidadeInferior) {
            alert("Quantidade de ingressos insuficiente na Cadeira Inferior.");
        } else {
            alert(`Compra realizada com sucesso para ${quantidadeIngresso} ingresso(s) na Cadeira Inferior.`);
            quantidadeInferior = quantidadeInferior - quantidadeIngresso;
            document.getElementById("qtd-inferior").innerText = quantidadeInferior;
        }
    }
    document.getElementById("qtd").value = "1";
}