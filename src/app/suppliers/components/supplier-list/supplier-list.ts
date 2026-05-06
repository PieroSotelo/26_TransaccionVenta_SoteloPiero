import { Component, EventEmitter, Output } from '@angular/core';
import { SuppliersService, Supplier } from '../../../services/suppliers';

@Component({
  selector: 'app-supplier-list',
  standalone: false,
  templateUrl: './supplier-list.html',
  styleUrl: './supplier-list.css',
})
export class SupplierList {
  suppliers: Supplier[] = [];
  filterStatus: 'A' | 'I' | 'ALL' = 'A'; // Filtro actual

  @Output() edit = new EventEmitter<Supplier>();

  constructor(private service: SuppliersService) {}

  load(): void {
    console.log('Loading suppliers with filterStatus:', this.filterStatus);
    this.service.getAllSuppliers().subscribe((suppliers) => {
      console.log('=== TODOS los proveedores del backend ===');
      suppliers.forEach(s => {
        console.log(`ID: ${s.id}, Nombre: ${s.commercial_name}, Status: '${s.status}'`);
      });
      
      console.log('=== APLICANDO FILTRO: ' + this.filterStatus + ' ===');
      const filtered = suppliers.filter((supplier) => {
        if (this.filterStatus === 'ALL') {
          console.log(`${supplier.commercial_name}: PASA (filtro=ALL)`);
          return true;
        }
        const matches = supplier.status === this.filterStatus;
        console.log(`${supplier.commercial_name}: status='${supplier.status}' vs filter='${this.filterStatus}' = ${matches}`);
        return matches;
      });
      
      console.log('=== RESULTADO ===');
      console.log(`Total antes de filtrar: ${suppliers.length}`);
      console.log(`Total después de filtrar: ${filtered.length}`);
      console.log('Proveedores a mostrar:', filtered);
      
      this.suppliers = filtered;
    });
  }

  setFilter(status: 'A' | 'I' | 'ALL'): void {
    console.log(`Cambiando filtro a: ${status}`);
    this.filterStatus = status;
    this.load();
  }

  requestEdit(supplier: Supplier): void {
    this.edit.emit(supplier);
  }

  delete(id: number): void {
    if (!confirm('¿Eliminar proveedor?')) return;

    console.log(`Eliminando proveedor ${id}`);
    this.service.softDeleteSupplier(id).subscribe(() => {
      console.log(`Proveedor ${id} eliminado. Recargando lista...`);
      this.load();
    });
  }
}
