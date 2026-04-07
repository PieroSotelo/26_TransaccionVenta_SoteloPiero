import { Component, Input, OnChanges, OnInit, Output, EventEmitter, SimpleChanges } from '@angular/core';
import { FormBuilder, FormGroup, Validators } from '@angular/forms';
import { ProductosService, Producto } from '../../../services/productos';

@Component({
  selector: 'app-producto-form',
  templateUrl: './producto-form.html',
  styleUrls: ['./producto-form.css'],
  standalone: false,
})
export class ProductoForm implements OnInit, OnChanges {
  @Input() productoId: number | null = null;
  @Output() onSave = new EventEmitter<void>();
  @Output() onCancel = new EventEmitter<void>();

  form: FormGroup;
  isEdit = false;

  constructor(
    private formBuilder: FormBuilder,
    private productosService: ProductosService
  ) {
    this.form = this.formBuilder.group({
      nombre: ['', [Validators.required, Validators.minLength(3)]],
      descripcion: ['', [Validators.required, Validators.minLength(10)]],
      tipo: ['', Validators.required],
      stock: [0, [Validators.required, Validators.min(0)]],
      precio: [0, [Validators.required, Validators.min(0)]],
      estado: [true],
    });
  }

  ngOnInit() {
    this.loadProductoInForm();
  }

  ngOnChanges(changes: SimpleChanges) {
    if (changes['productoId']) {
      this.loadProductoInForm();
    }
  }

  private loadProductoInForm() {
    if (!this.productoId) {
      this.isEdit = false;
      this.form.reset({
        nombre: '',
        descripcion: '',
        tipo: '',
        stock: 0,
        precio: 0,
        estado: true,
      });
      return;
    }

    this.isEdit = true;
    this.productosService.findProductoById(this.productoId).subscribe((producto) => {
      this.form.patchValue(producto);
    });
  }

  submit() {
    if (this.form.invalid) {
      return;
    }

    if (this.isEdit && this.productoId) {
      this.productosService.updateProducto(this.productoId, this.form.value).subscribe(() => {
        this.onSave.emit();
      });
    } else {
      this.productosService.createProducto(this.form.value).subscribe(() => {
        this.onSave.emit();
      });
    }
  }

  cancel() {
    this.onCancel.emit();
  }
}
