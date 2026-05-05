import { Component, EventEmitter, Output } from '@angular/core';
import { PersonasService, Person } from '../../../services/personas';

@Component({
  selector: 'app-person-list',
  standalone: false,
  templateUrl: './person-list.html',
  styleUrl: './person-list.css',
})
export class PersonList {
  persons: Person[] = [];

  @Output() edit = new EventEmitter<Person>();
  // (Opcional) delete ya se hace directo vía servicio, pero mantenemos el evento por si quieres usarlo después.
  // @Output() delete = new EventEmitter<number>();

  constructor(private service: PersonasService) {}

  load(): void {
    this.service.getAllPersonas().subscribe((persons) => {
      this.persons = persons;
    });
  }

  requestEdit(person: Person): void {
    this.edit.emit(person);
  }

  delete(id: number): void {
    if (!confirm('¿Eliminar persona?')) return;

    this.service.softDeletePersona(id).subscribe(() => {
      this.load();
    });
  }
}
