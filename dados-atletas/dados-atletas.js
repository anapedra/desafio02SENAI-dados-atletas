// Arquivo: dados-atletas.js
// Projeto de Certificação 2 - Dados dos Atletas

class Atleta {
    // 1. Construtor para receber os atributos obrigatórios
    constructor(nome, idade, peso, altura, notas) {
        this.nome = nome;
        this.idade = idade;
        this.peso = peso;
        this.altura = altura;
        this.notas = notas;
    }

    // Métodos de Obtenção (Getters)
    obtemNomeAtleta() {
        return this.nome;
    }

    obtemIdadeAtleta() {
        return this.idade;
    }

    obtemPesoAtleta() {
        return this.peso;
    }

    obtemAlturaAtleta() {
        return this.altura;
    }

    obtemNotasAtleta() {
        return this.notas;
    }

    // 2. Método para calcular a Categoria (Regra 1)
    calculaCategoria() {
        const idade = this.idade;
        
        if (idade >= 9 && idade <= 11) {
            return "Infantil";
        } else if (idade >= 12 && idade <= 13) {
            return "Juvenil";
        } else if (idade >= 14 && idade <= 15) {
            return "Intermediário";
        } else if (idade >= 16 && idade <= 30) {
            return "Adulto";
        } else {
            return "Sem categoria";
        }
    }

    obtemCategoria() {
        return this.calculaCategoria();
    }

    // 3. Método para calcular o IMC (Regra 2)
    calculaIMC() {
        // Fórmula: imc = peso / (altura x altura)
        return this.peso / (this.altura * this.altura);
    }

    obtemIMC() {
        return this.calculaIMC();
    }

    // 4. Método para calcular a Média Válida (Regra 3 - Projeto 1)
    calculaMediaValida() {
        // Cria uma cópia das notas para ordenação
        let notasOrdenadas = [...this.notas].sort((a, b) => a - b);
        
        // Seleciona as 3 notas do meio (descartando a menor e a maior)
        let notasComputadas = notasOrdenadas.slice(1, 4);
        
        // Soma as notas usando reduce
        let soma = notasComputadas.reduce((acumulador, nota) => acumulador + nota, 0);
        
        // Retorna a média
        return soma / notasComputadas.length;
    }

    obtemMediaValida() {
        return this.calculaMediaValida();
    }

    // Método de Exibição (Adicional, para gerar a saída solicitada)
    exibeDados() {
        const imc = this.obtemIMC();
        const media = this.obtemMediaValida();

        console.log(`Nome: ${this.obtemNomeAtleta()}`);
        console.log(`Idade: ${this.obtemIdadeAtleta()}`);
        console.log(`Peso: ${this.obtemPesoAtleta()}`);
        console.log(`Altura: ${this.obtemAlturaAtleta()}`);
        console.log(`Notas: ${this.obtemNotasAtleta().join(',')}`);
        console.log(`Categoria: ${this.obtemCategoria()}`);
        // Usa toFixed para replicar a precisão solicitada (embora o exemplo não seja fixo)
        console.log(`IMC: ${imc}`); 
        
        // Formata para vírgula e 8 casas (ou mais) para replicar o exemplo: 9,25333333
        console.log(`Média válida: ${media.toFixed(8).replace('.', ',')}`);
    }
}

// Exemplo de entrada
const atleta = new Atleta(
    "Cesar Abascal",
    30, 
    80, 
    1.70,
    [10, 9.34, 8.42, 10, 7.88]
);

// Execução e saída
atleta.exibeDados();