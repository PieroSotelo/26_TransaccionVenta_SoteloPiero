import { Component, ViewChild } from '@angular/core';
import { SupplierForm } from './components/supplier-form/supplier-form';
import { SupplierList } from './components/supplier-list/supplier-list';
import { Supplier } from '../services/suppliers';

@Component({
  selector: 'app-suppliers',
  standalone: false,
  templateUrl: './suppliers.html',
  styleUrl: './suppliers.css',
})
export class Suppliers {
  @ViewChild(SupplierForm) form!: SupplierForm;
  @ViewChild(SupplierList) list!: SupplierList;

  supplierEdit: Supplier | null = null;

  ngAfterViewInit(): void {
    this.list.load();
  }

  onEdit(supplier: Supplier): void {
    this.supplierEdit = supplier;
    window.scrollTo(0, 0);
  }

  onSaved(): void {
    console.log('Saved! Reloading list...');
    this.supplierEdit = null;
    // Reload list con un pequeño delay para asegurar
    this.list.load();
    this.form.form.reset({
      commercial_name: '',
      phone: '',
      email: '',
      ubigeo_code: '',
      ruc: '',
      address: '',
      status: 'A',
    });
  }
}
