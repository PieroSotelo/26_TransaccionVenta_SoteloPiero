import { Component, Input, Output, EventEmitter } from '@angular/core';
import { Producto } from '../../../services/productos';

@Component({
  selector: 'app-producto-list',
  templateUrl: './producto-list.html',
  styleUrls: ['./producto-list.css'],
  standalone: false,
})
export class ProductoList {
  @Input() productos: Producto[] = [];
  @Input() showRestore = false;
  @Input() emptyMessage = 'No hay productos registrados.';
  @Output() onEdit = new EventEmitter<number>();
  @Output() onDelete = new EventEmitter<number>();
  @Output() onRestore = new EventEmitter<number>();

  editProducto(id: number) {
    this.onEdit.emit(id);
  }

  deleteProducto(id: number) {
    this.onDelete.emit(id);
  }

  restoreProducto(id: number) {
    this.onRestore.emit(id);
  }
}
