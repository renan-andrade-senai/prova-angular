import { Component, EventEmitter, Input, Output } from '@angular/core';
import { Produto } from '../../shared/models/Produto';
import { FormsModule } from '@angular/forms';

@Component({
  selector: 'app-card-produto',
  imports: [FormsModule],
  templateUrl: './card-produto.html',
  styleUrl: './card-produto.scss',
})
export class CardProduto {

  @Input({required: true}) produto = new Produto();
  @Output() inserir = new EventEmitter<Produto>();

  tmpValue = '0';

  get estoque() {
    return this.produto.estoque - this.produto.quantidade;
  }

  adicionar() {
    this.produto.quantidade = parseInt(this.tmpValue);
    this.produto.pristine = this.produto.quantidade == 0
    if (this.produto.quantidade > this.produto.estoque) {
      this.produto.quantidade = this.produto.estoque;
    }
    this.inserir.emit(this.produto);
  }
}
