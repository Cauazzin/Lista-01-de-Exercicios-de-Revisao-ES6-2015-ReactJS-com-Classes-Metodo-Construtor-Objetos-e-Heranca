// 26. Transferência Bancária

class ContaBancaria {

    constructor(titular, saldo) {

        this.titular = titular;

        this.saldo = saldo;

    }

    transferir(valor, contaDestino) {

        if (this.saldo >= valor) {

            this.saldo -= valor;

            contaDestino.saldo += valor;

            console.log(`Transferência de R$${valor} concluída.`);

        }

    }

}