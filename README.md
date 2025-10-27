# Projeto de Certificação 2: Dados dos Atletas

## 🚀 Resumo do Projeto
Este projeto consiste em uma aplicação em JavaScript que utiliza Programação Orientada a Objetos (POO) para processar informações de atletas. O software é capaz de criar um objeto para um atleta e calcular parâmetros como Categoria, Índice de Massa Corporal (IMC) e a Média Válida das notas, exibindo todos os dados para o usuário.

## ✨ Especificações da Solução

A solução foi desenvolvida utilizando uma **Classe `Atleta`** para encapsular os atributos e métodos, seguindo o padrão de POO e os requisitos do desafio.

### Atributos

| Atributo | Descrição |
| :--- | :--- |
| `nome` | Nome completo do atleta. |
| `idade` | Idade em anos. |
| `peso` | Peso em quilogramas (kg). |
| `altura` | Altura em metros (m). |
| `notas` | Array contendo as 5 notas recebidas. |

### Métodos Principais

| Método | Função | Regra Utilizada |
| :--- | :--- | :--- |
| `calculaCategoria()` | Retorna a categoria com base na idade. | Infantil (9-11), Juvenil (12-13), Intermediário (14-15), Adulto (16-30), Sem Categoria (demais idades). |
| `calculaIMC()` | Calcula o Índice de Massa Corporal. | `IMC = peso / (altura * altura)` |
| `calculaMediaValida()` | Calcula a média válida das notas. | Utiliza a metodologia do Projeto 1: descarta a maior e a menor nota e calcula a média das 3 notas restantes. |

**Métodos Acessores (Getters):** A classe também inclui métodos `obtem...` para retornar cada atributo e valor calculado (`obtemNomeAtleta`, `obtemIMC`, `obtemMediaValida`, etc.).

## 🛠 Como Executar o Programa

Para rodar este projeto, você precisa ter o **Node.js** instalado em sua máquina.

1.  **Navegue até o diretório do projeto** no seu terminal:
    ```bash
    cd dados-atletas
    ```

2.  **Execute o arquivo JavaScript** usando o Node.js:
    ```bash
    node dados-atletas.js
    ```

### Exemplo de Saída

Nome: Cesar Abascal
Idade: 30
Peso: 80
Altura: 1.7
Notas: 10,9.34,8.42,10,7.88
Categoria: Adulto
IMC: 27.68166089965398
Média válida: 9,25333333