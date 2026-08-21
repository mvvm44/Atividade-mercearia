const button = document.querySelector("button")
const input1 = document.getElementById("preço")
const input2 = document.getElementById("quantidade")
const input3 = document.getElementById("pagar")
const paragrafoResultado = document.getElementById("resultado")

button.addEventListener("click", calcularTroco)

function calcularTroco() {
    // pegar o valor da input, verificar se algum valor digitado e calcular a fatura

    const preçoProduto = input1.valueAsNumber
    const quantidadeProduto = input2.valueAsNumber

    if (input1.value === "" || preçoProduto < 0) {
        alert("Digite um valor válido!")
        return
    }

        const valorDaConta = (preçoProduto * quantidadeProduto)
        const soma = 
    

        if(valorDaConta  input3)

        paragrafoResultado.textContent = `
            ${} ${}
        `
      else {
        paragrafoResultado.textContent = `
            Você utilizou ${minutosUtilizados} minutos este mês.
            O valor da sua fatura é de R$ 50,00.
        `
    }

    input.value = ""
}

function (){

}