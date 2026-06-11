// 5. Produto com Desconto

class Produto {

    constructor(nome, preco) {

        this.nome = nome;

        this.preco = preco;

    }

    aplicarDesconto(porcentagem) {

        this.preco -= this.preco * (porcentagem / 100);

    }

}