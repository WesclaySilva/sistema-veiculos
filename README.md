# 🚗 Sistema de Veículos (Herança)

Projeto desenvolvido para praticar herança em Programação Orientada a Objetos (POO) com JavaScript — `extends`, `super`, reaproveitamento de comportamento comum e especialização por classe filha.

Não é um desafio oficial de nenhuma plataforma de ensino: foi criado como exercício autoral para consolidar o conteúdo estudado até o momento.

## 💡 Sobre o projeto

Um sistema simples de veículos, com uma classe base (`Veiculo`) que concentra comportamentos comuns (acelerar, frear, exibir status), e duas classes filhas (`Carro` e `Moto`) que herdam esse comportamento e adicionam funcionalidades exclusivas.

## 🚀 Funcionalidades

- **Acelerar**: soma um valor à velocidade atual do veículo
- **Frear**: subtrai um valor da velocidade atual, sem deixá-la ficar negativa
- **Exibir status**: mostra marca, modelo e velocidade atual
- **Abrir/fechar porta-malas** *(exclusivo do Carro)*: controla e exibe o estado do porta-malas
- **Ligar/desligar motor** *(exclusivo da Moto)*: controla e exibe o estado da ignição

## 🛠️ Conceitos praticados

- Herança de classes com `extends`
- Reaproveitamento do construtor da classe pai com `super()`
- Métodos comuns definidos uma única vez na classe pai e herdados pelas classes filhas
- Métodos e propriedades exclusivos de cada classe filha
- Métodos que alteram o estado de uma propriedade (não apenas leem), evitando estado "congelado"
- Validação de regra de negócio (velocidade nunca negativa)

## 📂 Estrutura das classes

**`Veiculo`** (classe base)
- `marca`, `modelo`, `velocidadeAtual` (inicia em `0`)
- `acelerar(valor)`
- `frear(valor)`
- `exibirStatus()`

**`Carro extends Veiculo`**
- `numeroPortas`
- `portaMalas` (estado: `"open"` / `"close"`)
- `abrirPortaMalas(openOrClose)`

**`Moto extends Veiculo`**
- `cilindrada`
- `ligDeslig` (estado: `"on"` / `"off"`)
- `darPartida(onOff)`

## ▶️ Como executar

```bash
node index.js
```

## 📄 Exemplo de uso

```javascript
const carro = new Carro("Toyota", "Corolla", 4);
const moto = new Moto("Honda", "CB500", 500);

carro.acelerar(60);
carro.exibirStatus();          // Toyota Corolla - 60 Km/h
carro.abrirPortaMalas("open"); // Porta-malas aberto.

moto.acelerar(80);
moto.frear(70);
moto.exibirStatus();           // Honda CB500 - 10 Km/h
moto.darPartida("off");        // Motor desligado.
```

## ✨ Possíveis melhorias futuras

- Adicionar mais tipos de veículo (ex: `Caminhao`) reaproveitando a mesma classe base
- Validar entradas inválidas nos métodos de estado (ex: valor diferente de "open"/"close")
- Adicionar um limite máximo de velocidade por tipo de veículo

---

Projeto desenvolvido por [Wesclay Silva](https://github.com/WesclaySilva) como parte dos estudos em JavaScript e Lógica de Programação.