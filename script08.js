// 1. Criamos a "forma" (classe) do Animal
class Animal {
  constructor(nome, especie) {
    this.nome = nome;
    this.especie = especie;
  }

  emitirSom(som) {
    console.log(`${this.nome} o ${this.especie} faz: ${som}`);
  }
}

// 2. Instanciamos (criamos) os três animais diferentes a partir da classe
const cachorro = new Animal("Thor", "Cachorro");
const gato = new Animal("Mingau", "Gato");
const passaro = new Animal("Loki", "Pássaro");

// 3. Testando no console para ver funcionando:
cachorro.emitirSom("Au Au!");
gato.emitirSom("Miau!");
passaro.emitirSom("Piu Piu!");