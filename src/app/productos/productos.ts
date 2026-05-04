import { Component, OnInit } from '@angular/core';
import { ProductosService, Producto } from '../services/productos';

@Component({
  selector: 'app-productos',
  templateUrl: './productos.html',
  styleUrls: ['./productos.css'],
  standalone: false,
})
export class Productos implements OnInit {
  productos: Producto[] = [];
  editingProductoId: number | null = null;

  constructor(private productosService: ProductosService) {}

  ngOnInit() {
    this.loadProductos();
  }

  loadProductos() {
    this.productosService.getAllProductos().subscribe((productos) => {
      this.productos = productos;
    });
  }

  openForm(id?: number) {
    this.editingProductoId = id || null;
  }

  closeForm() {
    this.editingProductoId = null;
  }

  onProductoSaved() {
    this.loadProductos();
    this.closeForm();
  }

  deleteProducto(id: number) {
    if (confirm('¿Estás seguro de que deseas desactivar este producto?')) {
      this.productosService.softDeleteProducto(id).subscribe(() => {
        if (this.editingProductoId === id) {
          this.closeForm();
        }
        this.loadProductos();
      });
    }
  }

  restoreProducto(id: number) {
    this.productosService.restoreProducto(id).subscribe(() => {
      this.loadProductos();
    });
  }
}
