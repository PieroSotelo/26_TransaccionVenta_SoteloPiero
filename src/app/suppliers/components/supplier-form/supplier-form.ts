import { Component, EventEmitter, Input, Output, OnChanges } from '@angular/core';
import { FormBuilder, FormGroup, Validators } from '@angular/forms';
import { SuppliersService, Supplier } from '../../../services/suppliers';

@Component({
  selector: 'app-supplier-form',
  standalone: false,
  templateUrl: './supplier-form.html',
  styleUrl: './supplier-form.css',
})
export class SupplierForm implements OnChanges {
  @Output() saved = new EventEmitter<void>();
  @Input() supplierEdit: Supplier | null = null;

  form: FormGroup;

  constructor(
    private fb: FormBuilder,
    private service: SuppliersService
  ) {
    this.form = this.fb.group({
      commercial_name: ['', [Validators.required, Validators.minLength(2)]],
      phone: ['', [Validators.required, Validators.pattern(/^[0-9+\-\s]{7,9}$/)]],
      email: ['', [Validators.required, Validators.email]],
      ubigeo_code: ['', [Validators.required, Validators.pattern(/^\d{6}$/)]],
      ruc: ['', [Validators.required, Validators.pattern(/^\d{11}$/)]],
      address: ['', [Validators.required, Validators.minLength(2)]],
      status: ['A', [Validators.required]],
    });
  }

  ngOnChanges(): void {
    if (this.supplierEdit) {
      console.log('Editing supplier:', this.supplierEdit);
      console.log('Current status:', this.supplierEdit.status);
      this.form.patchValue(this.supplierEdit);
      console.log('Form after patchValue:', this.form.value);
      console.log('Status control value:', this.form.get('status')?.value);
      return;
    }

    this.form.reset({
      commercial_name: '',
      phone: '',
      email: '',
      ubigeo_code: '',
      ruc: '',
      address: '',
      status: 'A',
    });
  }

  onStatusChange(event: any): void {
    const newStatus = event.target.value;
    console.log('Status changed to:', newStatus);
    console.log('Form status value now:', this.form.get('status')?.value);
  }

  save(): void {
    this.form.markAllAsTouched();
    if (this.form.invalid) {
      console.log('Formulario inválido');
      return;
    }

    const payload = this.form.value as Omit<Supplier, 'id'>;
    console.log('Formulario válido. Payload a enviar:', payload);
    console.log('Status value en payload:', payload.status);

    if (this.supplierEdit) {
      console.log(`Actualizando proveedor ${this.supplierEdit.id} con status=${payload.status}`);
      this.service.updateSupplier(this.supplierEdit.id!, payload).subscribe(() => {
        console.log('Actualización completada');
        this.saved.emit();
        this.form.reset();
      });
      return;
    }

    console.log(`Creando nuevo proveedor con status=${payload.status}`);
    this.service.createSupplier(payload).subscribe(() => {
      console.log('Creación completada');
      this.saved.emit();
      this.form.reset();
    });
  }
}
