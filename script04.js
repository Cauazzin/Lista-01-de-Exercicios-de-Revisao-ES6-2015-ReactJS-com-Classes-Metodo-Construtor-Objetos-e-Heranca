// 28. Sistema de Estacionamento

class Estacionamento {

    constructor(vagasTotais) {

        this.vagasTotais = vagasTotais;

        this.carros = [];

    }

    estacionar(carro) {

        if (this.carros.length < this.vagasTotais) {

            this.carros.push(carro);

            return true;

        }

        return false;

    }

}