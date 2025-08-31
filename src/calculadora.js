function calcularValorFinalCompra (valordacompra, valordesconto) {
    // Subtrair valor da compra pelo desconto
    const resultadoValorFinal = valordacompra - valordesconto;
    // retornar valor final da compra
    return resultadoValorFinal;
}

module.exports = {
    calcularValorFinalCompra
}
