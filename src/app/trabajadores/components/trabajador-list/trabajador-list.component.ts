import { Component, OnInit } from '@angular/core';
import { TrabajadorService } from '../../trabajador.service';
import { Trabajador } from '../../trabajador.model';

@Component({
  selector: 'app-trabajador-list',
  standalone: false,
  templateUrl: './trabajador-list.component.html'
})
export class TrabajadorListComponent implements OnInit {

  trabajadores: Trabajador[] = [];
  seleccionado!: Trabajador;

  constructor(private service: TrabajadorService) {}

  ngOnInit() {
    this.load();
  }

  load() {
    this.service.getAll().subscribe(data => {
      this.trabajadores = data;
    });
  }

  editar(t: Trabajador) {
    this.seleccionado = { ...t };
  }

  eliminar(id: number) {
    this.service.deleteLogical(id).subscribe(() => {
      this.load();
    });
  }

  restaurar(id: number) {
    this.service.restore(id).subscribe(() => {
      this.load();
    });
  }
}