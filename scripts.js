// Criação da classe Parquimetro (POO)
class Parquimetro {

    // Método construtor (executa quando cria um objeto)
    constructor(valor) {
        this.valor = valor;
        // "this.valor" guarda o valor dentro do objeto
    }

    // Método responsável por calcular tempo e troco
    calcularTempoETroco() {

        let tempo = 0;
        // Variável para guardar o tempo em minutos

        let troco = 0;
        // Variável para guardar o troco

        // Verifica se o valor é menor que 1 real
        if (this.valor < 1.00) {
            return "Valor insuficiente";
            // Encerra a função aqui
        }

        // Se for 3 reais ou mais
        if (this.valor >= 3.00) {
            tempo = 120;
            // Define 120 minutos

            troco = this.valor - 3.00;
            // Calcula o troco
        } 
        
        // Se for 1.75 até 2.99
        else if (this.valor >= 1.75) {
            tempo = 60;
            troco = this.valor - 1.75;
        } 
        
        // Se for entre 1.00 e 1.74
        else if (this.valor >= 1.00) {
            tempo = 30;
            troco = this.valor - 1.00;
        }

        // Retorna o resultado formatado
        return `Tempo: ${tempo} minutos | Troco: R$ ${troco.toFixed(2)}`;
        // toFixed(2) = mostra 2 casas decimais
    }
}

// Função chamada quando o usuário clica no botão
function calcular() {

    // Pega o valor digitado no input
    const valorInput = document.getElementById("valor").value;

    // Converte o valor para número decimal
    const valor = parseFloat(valorInput);

    // Cria um objeto da classe Parquimetro
    const parquimetro = new Parquimetro(valor);

    // Chama o método de cálculo
    const resultado = parquimetro.calcularTempoETroco();

    // Exibe o resultado na tela
    document.getElementById("resultado").innerText = resultado;
}