import { Injectable } from '@angular/core';
import { BehaviorSubject, Observable } from 'rxjs';
import { Producto } from '../../productos/interfaces/producto.interface';
import { Person } from '../../personas/interfaces/person.interface';
import { Venta, VentaItem } from '../interfaces/venta.interface';

@Injectable({ providedIn: 'root' })
export class VentasService {
  private clientes: Person[] = [
    { id: 1, name: 'Piero', last_name: 'Sotelo', document_type: 'DNI', document_number: '61249262', role: 'client', state: 'A' },
    { id: 2, name: 'Guadalupe', last_name: 'De la Cruz', document_type: 'DNI', document_number: '61523423', role: 'client', state: 'A' },
    { id: 3, name: 'Jose', last_name: 'Quispe', document_type: 'DNI', document_number: '67654321', role: 'client', state: 'A' },
  ];

  private productos: (Producto & { stock: number })[] = [
    { id: 1, category_id: 1, supplier_id: 1, name: 'Insecticida Premium', description: '', media_unit: 'L', unit_price: 35.50, expiration_date: '', state: 'A', stock: 100 },
    { id: 2, category_id: 1, supplier_id: 1, name: 'Herbicida Selectivo', description: '', media_unit: 'L', unit_price: 12.00, expiration_date: '', state: 'A', stock: 50 },
    { id: 3, category_id: 2, supplier_id: 2, name: 'Fungicida Sistémico', description: '', media_unit: 'kg', unit_price: 28.75, expiration_date: '', state: 'A', stock: 200 },
     { id: 4, category_id: 2, supplier_id: 1, name: 'Herbicida Forte', description: '', media_unit: 'L', unit_price: 10.00, expiration_date: '', state: 'A', stock: 200 },
  ];

  private ventas: Venta[] = [];
  private nextId = 1;
  private ventasSubject = new BehaviorSubject<Venta[]>(this.ventas.slice());
  ventas$ = this.ventasSubject.asObservable();

  getClientes(): Promise<Person[]> {
    return Promise.resolve(this.clientes.slice());
  }

  getProductos(): Promise<(Producto & { stock: number })[]> {
    return Promise.resolve(this.productos.map((p) => ({ ...p })));
  }

  getVentas(): Promise<Venta[]> {
    return Promise.resolve(this.ventas.map((v) => ({ ...v })));
  }

  createVenta(clientId: number, items: { productId: number; quantity: number }[]): Promise<Venta> {
    const client = this.clientes.find((c) => c.id === clientId);
    if (!client) return Promise.reject(new Error('Cliente no encontrado'));

    const processedItems: VentaItem[] = [];
    let total = 0;

    for (const it of items) {
      const prod = this.productos.find((p) => p.id === it.productId);
      if (!prod) return Promise.reject(new Error('Producto no encontrado'));
      if (it.quantity <= 0) return Promise.reject(new Error('Cantidad debe ser mayor a cero'));
      if (it.quantity > prod.stock) return Promise.reject(new Error(`Stock insuficiente para ${prod.name}`));

      const subtotal = +(prod.unit_price * it.quantity).toFixed(2);
      processedItems.push({ productId: prod.id, name: prod.name, quantity: it.quantity, unit_price: prod.unit_price, subtotal });
      total += subtotal;
    }

    // Deduct stock
    for (const it of items) {
      const prod = this.productos.find((p) => p.id === it.productId);
      if (prod) prod.stock -= it.quantity;
    }

    const venta: Venta = {
      id: this.nextId++,
      client: client,
      items: processedItems,
      total: +total.toFixed(2),
      date: new Date().toISOString(),
    };

    this.ventas.push(venta);
    this.ventasSubject.next(this.ventas.map((v) => ({ ...v })));
    return Promise.resolve({ ...venta });
  }

  // Utility: get ventas as observable snapshot
  async getVentasSnapshot(): Promise<Venta[]> {
    return this.getVentas();
  }
}
