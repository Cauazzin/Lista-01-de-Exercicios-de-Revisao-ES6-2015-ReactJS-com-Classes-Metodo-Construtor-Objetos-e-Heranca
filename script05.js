// 30. Simulador de Elevador

class Elevador {

    constructor(totalAndares, capacidade) {

        this.andarAtual = 0;

        this.totalAndares = totalAndares;

        this.capacidade = capacidade;

        this.pessoas = 0;

    }

    entrar() {

        if (this.pessoas < this.capacidade) this.pessoas++;

    }

    subir() {

        if (this.andarAtual < this.totalAndares) this.andarAtual++;

    }

    descer() {

        if (this.andarAtual > 0) this.andarAtual--;

    }

}

