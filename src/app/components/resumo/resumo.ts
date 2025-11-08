import { Component, EventEmitter, Input, Output } from '@angular/core';

@Component({
  selector: 'app-resumo',
  imports: [],
  templateUrl: './resumo.html',
  styleUrl: './resumo.scss',
})
export class Resumo {
  @Input() itens = 0;
  @Input() qtds = 0;
  @Input() valor = 0;

  @Output() limpar = new EventEmitter<void>();

}
