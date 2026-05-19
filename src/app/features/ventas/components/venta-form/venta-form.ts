import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { VentasService } from '../../services/ventas.service';
import { Producto } from '../../../productos/interfaces/producto.interface';

interface Row {
  productId: number | null;
  quantity: number;
  unit_price: number;
  subtotal: number;
}

@Component({
  selector: 'app-venta-form',
  templateUrl: './venta-form.html',
  styleUrls: ['./venta-form.css'],
  standalone: true,
  imports: [CommonModule, FormsModule],
})
export class VentaForm implements OnInit {
  clientes: any[] = [];
  productos: (Producto & { stock: number })[] = [];

  selectedClientId: number | null = null;
  rows: Row[] = [];

  subtotal = 0;
  total = 0;
  error: string | null = null;

  constructor(private ventasService: VentasService) {}

  async ngOnInit() {
    this.clientes = await this.ventasService.getClientes();
    console.log('Clientes loaded:', this.clientes);
    this.productos = await this.ventasService.getProductos();
    console.log('Productos loaded:', this.productos.map(p => ({ id: p.id, name: p.name, price: p.unit_price, stock: p.stock })));
    this.addRow();
  }

  isFormValid(): boolean {
    if (!this.selectedClientId) return false;
    const validItems = this.rows.filter((r) => r.productId && r.quantity > 0);
    if (validItems.length === 0) return false;
    // validate stock - handle both string and number IDs
    for (const r of validItems) {
      const p = this.productos.find((x) => x.id == r.productId || String(x.id) === String(r.productId));
      if (!p) return false;
      if (r.quantity > p.stock) return false;
    }
    return true;
  }

  getProductStock(productId: number | null): number {
    if (!productId) return 0;
    // Handle both string and number IDs
    const p = this.productos.find((x) => x.id == productId || String(x.id) === String(productId));
    return p ? p.stock : 0;
  }

  addRow() {
    this.rows.push({ productId: null, quantity: 1, unit_price: 0, subtotal: 0 });
  }

  removeRow(i: number) {
    this.rows.splice(i, 1);
    this.recalculateAll();
  }

  onProductChange(i: number) {
    const row = this.rows[i];
    console.log('onProductChange called for row', i, 'productId:', row.productId, 'type:', typeof row.productId);
    console.log('Available productos:', this.productos.map(p => ({ id: p.id, idType: typeof p.id, name: p.name, price: p.unit_price })));
    // Handle both string and number IDs
    const p = this.productos.find((x) => x.id == row.productId || String(x.id) === String(row.productId));
    console.log('Found product:', p);
    row.unit_price = p ? p.unit_price : 0;
    console.log('Set unit_price to:', row.unit_price);
    this.recalculateRow(i);
  }

  recalculateRow(i: number) {
    const row = this.rows[i];
    row.quantity = Math.max(0, Math.floor(row.quantity || 0));
    row.subtotal = +(row.unit_price * row.quantity).toFixed(2);
    this.recalculateAll();
  }

  recalculateAll() {
    this.subtotal = this.rows.reduce((s, r) => s + r.subtotal, 0);
    this.total = this.subtotal; // can add taxes later
  }

  async registerVenta() {
    this.error = null;
    try {
      if (!this.selectedClientId) throw new Error('Seleccione un cliente');
      const validItems = this.rows.filter((r) => r.productId && r.quantity > 0);
      if (validItems.length === 0) throw new Error('Agregue al menos un producto con cantidad válida');

      // Convert IDs to numbers explicitly
      const payload = validItems.map((r) => ({ productId: Number(r.productId), quantity: r.quantity }));
      const clientId = Number(this.selectedClientId);
      const result = await this.ventasService.createVenta(clientId, payload);
      window.alert('Venta registrada exitosamente (ID: ' + result.id + ')');
      // reset form
      this.selectedClientId = null;
      this.rows = [];
      this.addRow();
      this.productos = await this.ventasService.getProductos();
      this.recalculateAll();
    } catch (e: any) {
      this.error = e?.message ?? String(e);
    }
  }
}
