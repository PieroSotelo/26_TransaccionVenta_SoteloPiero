import { Component, Input, Output, EventEmitter, OnChanges, OnInit } from '@angular/core';
import { FormBuilder, FormGroup, Validators } from '@angular/forms';
import { TrabajadorService } from '../../trabajador.service';
import { Trabajador } from '../../trabajador.model';

@Component({
  selector: 'app-trabajador-form',
  standalone: false,
  templateUrl: './trabajador-form.component.html',
  styleUrl: './trabajador-form.component.css'
})
export class TrabajadorFormComponent implements OnChanges, OnInit {
  @Input() trabajador: Trabajador | null = null; 
  @Output() guardar = new EventEmitter<void>();

  form: FormGroup;
  departamentos = ['Lima', 'Cusco'];
  provinciasFiltradas: any[] = [];
  distritosFiltrados: any[] = [];

  // Datos de provincias y distritos por departamento
  private dataByDepartamento: { [key: string]: { [key: string]: string[] } } = {
    'Lima': {
      'Lima': ['Lima Centro', 'San Isidro', 'Miraflores', 'San Borja'],
      'Barranca': ['Barranca', 'Supe', 'Chancay'],
      'Cañete': ['Cañete', 'San Vicente', 'Chincha']
    },
    'Cusco': {
      'Cusco': ['Cusco', 'Santiago', 'San Blas', 'Ollantaytambo'],
      'Urubamba': ['Urubamba', 'Ollantaytambo', 'Machu Picchu'],
      'Acomayo': ['Acomayo', 'Pomacanchi']
    }
  };

  constructor(private fb: FormBuilder, private service: TrabajadorService) {
    this.form = this.fb.group({
      identificador: [0],
      nombre: ['', [Validators.required, Validators.minLength(3)]],
      celular: ['', Validators.required],
      cargo: ['', Validators.required],
      numero_documento: ['', Validators.required],
      fecha_ingreso: ['', Validators.required],
      departamento: ['', Validators.required],
      provinciaId: [''],
      ubigeoId: [''],
      estado: ['A']
    });

    // Escuchar cambios en departamento
    this.form.get('departamento')?.valueChanges.subscribe((dept) => {
      this.onDepartamentoChange(dept);
    });

    // Escuchar cambios en provincia
    this.form.get('provinciaId')?.valueChanges.subscribe((prov) => {
      this.onProvinciaChange(prov);
    });
  }

  ngOnInit() {
    // Inicializar con el primer departamento si hay data
    if (this.departamentos.length > 0) {
      const firstDept = this.departamentos[0];
      if (this.dataByDepartamento[firstDept]) {
        this.provinciasFiltradas = Object.keys(this.dataByDepartamento[firstDept]);
      }
    }
  }

  onDepartamentoChange(departamento: string) {
    this.provinciasFiltradas = [];
    this.distritosFiltrados = [];
    this.form.get('provinciaId')?.reset('');
    this.form.get('ubigeoId')?.reset('');

    if (departamento && this.dataByDepartamento[departamento]) {
      this.provinciasFiltradas = Object.keys(this.dataByDepartamento[departamento]);
    }
  }

  onProvinciaChange(provincia: string) {
    this.distritosFiltrados = [];
    this.form.get('ubigeoId')?.reset('');

    const departamento = this.form.get('departamento')?.value;
    if (departamento && provincia && this.dataByDepartamento[departamento]) {
      this.distritosFiltrados = this.dataByDepartamento[departamento][provincia] || [];
    }
  }

  ngOnChanges() {
    if (this.trabajador) {
      this.form.patchValue(this.trabajador);
      // Filtrar provincias y distritos basado en los datos del trabajador
      if (this.trabajador.departamento) {
        this.onDepartamentoChange(this.trabajador.departamento);
        if (this.trabajador.provinciaId) {
          this.onProvinciaChange(String(this.trabajador.provinciaId));
        }
      }
    }
  }

 guardarDatos() {
  if (this.form.invalid) {
    this.form.markAllAsTouched();
    return;
  }

  const data = this.form.value;

  if (data.identificador > 0) {
    this.service.update(data).subscribe(() => this.finalizar());
  } else {
    // Le damos un ID basado en la hora para que no se repitan
    data.identificador = Date.now(); 
    this.service.create(data).subscribe(() => this.finalizar());
  }
}

private finalizar() {
  this.guardar.emit(); // ESTO refresca la tabla automáticamente
  this.form.reset({ identificador: 0, estado: 'A' });
}
}