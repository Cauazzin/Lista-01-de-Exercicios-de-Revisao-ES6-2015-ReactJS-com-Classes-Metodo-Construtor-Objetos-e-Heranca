// 21. Carrinho de Compras

class Carrinho {

    constructor() { this.produtos = []; }

    adicionar(produto) { this.produtos.push(produto); }

    calcularTotal() {

        return this.produtos.reduce((total, p) => total + p.preco, 0);

    }

}