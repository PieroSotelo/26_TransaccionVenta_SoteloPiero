import { ChangeDetectionStrategy, Component, EventEmitter, Input, Output, inject } from '@angular/core';
import { FormBuilder, Validators } from '@angular/forms';
import { Client } from '../../app/services/api.service';

type ClientFormValue = Omit<Client, 'id' | 'eliminado'>;

@Component({
  selector: 'app-client-form',
  standalone: false,
  templateUrl: './client-form.html',
  styleUrl: './client-form.css',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class ClientForm {
  private readonly fb = inject(FormBuilder);
  private currentClient: Client | null = null;

  @Input()
  set client(value: Client | null) {
    this.currentClient = value;

    if (value === null) {
      this.form.reset({
        nombre: '',
        apellido: '',
        email: '',
        telefono: '',
        activo: true,
      });
      return;
    }

    this.form.setValue({
      nombre: value.nombre,
      apellido: value.apellido,
      email: value.email,
      telefono: value.telefono,
      activo: value.activo,
    });
    this.form.markAsPristine();
    this.form.markAsUntouched();
  }

  get client(): Client | null {
    return this.currentClient;
  }

  @Output() save = new EventEmitter<ClientFormValue>();
  @Output() cancel = new EventEmitter<void>();

  readonly form = this.fb.nonNullable.group({
    nombre: ['', [Validators.required, Validators.minLength(2)]],
    apellido: ['', [Validators.required, Validators.minLength(2)]],
    email: ['', [Validators.required, Validators.email]],
    telefono: ['', [Validators.required, Validators.pattern(/^[0-9+\-\s]{7,15}$/)]],
    activo: [true],
  });

  get isEditing(): boolean {
    return this.currentClient !== null;
  }

  submitForm(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }

    this.save.emit(this.form.getRawValue());
  }

  cancelEdit(): void {
    this.cancel.emit();
  }
}