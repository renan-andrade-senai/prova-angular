export class Produto {
    constructor(public nome: string = '', public estoque: number = 0, public preco: number = 0, public quantidade: number = 0, public arquivo: string = '', public pristine = true) {}
}