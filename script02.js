// 23. Sistema de RPG (Interação entre objetos)

class Personagem {

    constructor(nome, vida, ataque) {

        this.nome = nome;

        this.vida = vida;

        this.ataque = ataque;

    }

    atacar(inimigo) {

        console.log(`${this.nome} ataca ${inimigo.nome}!`);

        inimigo.vida -= this.ataque;

    }

}