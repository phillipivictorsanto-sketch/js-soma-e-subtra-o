function cardapio() {
    var numero = Number(prompt("1 - Soma, 2 - Subtração"))

    if (numero == 1) {
        var numeroSoma01 = Number(prompt("Digite o primero numero da soma:"))
        var numeroSoma02 = Number(prompt("Digite o segundo numero da soma:"))
        var resultado = numeroSoma01 + numeroSoma02
        console.log("Resultado da soma é: " + resultado)
        document.querySelector('#resultado').innerText = "Resultado da SOMA: " + resultado
    }

    else{
        var numroSub01 = Number(prompt("Digite o primeiro numero da subtração:"))
        var numeroSub02 = Number(prompt("Digite o segundo numero da subtração:"))
        var resultado = numroSub01 - numeroSub02
        console.log('Resultado da subtração é: ' + resultado)
        document.querySelector('#resultado').innerText = "Resultado da SUBTRAÇÃO: " + resultado
    }

    function soma() {
        var numeroSoma01 = Number(prompt("Digite o primeiro numero da soma:"))
        var numeroSoma02 = Number(prompt("Digite o segundo numero da soma:"))
        var resultado = numeroSoma01 + numeroSoma02
        console.log("Resultado da subtração é: " + resultado)
        document.querySelector('#resultado').innerText = "Resultado da SOMA: " + resultado
    }

    function subtracao() {
        var numeroSub01 = Number(prompt("Digite o primeiro numero da subtração: "))
        var numeroSub02 = Number(prompt("Digite o segundo numero da subtração: "))
        var resultado = numeroSub01 - numeroSub02
        console.log('Resultado da subtração é: ' + resultado)
        document.querySelector('#resultado').innerText = "Resultado da SUNTRAÇÃO: " + resultado
    }
}