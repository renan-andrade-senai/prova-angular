import { Component } from '@angular/core';
import { Produto } from '../../shared/models/Produto';
import { CardProduto } from "../../components/card-produto/card-produto";
import { Resumo } from "../../components/resumo/resumo";
import { FormsModule } from '@angular/forms';

@Component({
  selector: 'app-catalogo-produtos',
  imports: [CardProduto, Resumo, FormsModule],
  templateUrl: './catalogo-produtos.html',
  styleUrl: './catalogo-produtos.scss',
})
export class CatalogoProdutos {

  produtos = [
    new Produto('Galeões de Ouro', 50, 15.90, 0, 'galeoes.jpg'),
    new Produto('Espada Mata Serpentes de Gryffindor', 5, 899.90, 0, 'espada_mata_serpentes.webp'),
    new Produto('Varinha do Professor Snape', 15, 149.90, 0, 'varinha_snape.webp'),
    new Produto('Varinha das Varinhas (Elder Wand)', 8, 299.90, 0, 'varinha_elder_wand.webp'),
    new Produto('Varinha do inominável', 10, 189.90, 0, 'varinha_do_que_nao_pode_ser_nomeado.webp'),
    new Produto('Mapa do Maroto', 25, 79.90, 0, 'mapa_maroto.jpg'),
    new Produto('Chapéu Seletor', 12, 249.90, 0, 'chapeu_seletor.jpg'),
    new Produto('Caldeirão de Poções', 20, 129.90, 0, 'caldeirao.webp'),
    new Produto('Caixa de Ovos de Dragão', 30, 45.90, 0, 'caixa_ovos.webp'),
    new Produto('Livro de Poções Avançadas', 18, 89.90, 0, 'livro_pocoes.jpeg'),
    new Produto('Moto Voadora', 3, 1499.90, 0, 'moto_voadora.webp'),
    new Produto('Ticket Plataforma 9¾', 100, 12.90, 0, 'ticket_plataforma_934.jpg'),
    new Produto('Vassoura Nimbus 2000', 15, 599.90, 0, 'vassoura_nimbus_2k.webp'),
    new Produto('Vassoura Firebolt', 8, 1299.90, 0, 'vassoura_firebolt.webp')
  ];

  get filtrados() {
    let lista = this.produtos.filter(p => !this.somenteInseridos || p.quantidade > 0);
    if (this.busca.length > 0) {
      lista = lista.filter(p => p.nome.toUpperCase().includes(this.busca.toUpperCase()));
    }
    return lista;
  }

  itens = 0
  qtds = 0
  valor = 0

  busca = ''
  somenteInseridos = false

  adicionarProduto(produto: Produto) {
    this.itens = 0;
    this.qtds = 0;
    this.valor = 0;
    this.produtos.forEach(p => {
      if (p.quantidade > 0) {
        this.itens++;
        this.qtds += p.quantidade;
        this.valor += p.quantidade * p.preco
      }
    })
    const p = this.produtos.find(p => p == produto)
    
  }

  limparCarrinho() {
    this.produtos.forEach(p => {
      p.quantidade = 0;
      p.pristine = true;
    });
    this.itens = 0;
    this.qtds = 0;
    this.valor = 0;
  }

}
