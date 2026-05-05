import { Component, OnInit, ViewChild } from '@angular/core';
import { PersonList } from './components/person-list/person-list';
import { Person } from '../services/personas';

@Component({
  selector: 'app-personas',
  templateUrl: './personas.html',
  standalone: false,
})
export class PersonasComponent implements OnInit {
  @ViewChild('list') readonly personList?: PersonList;

  personSelected: Person | null = null;

  ngOnInit(): void {
    this.personList?.load();
  }

  onEdit(person: Person): void {
    this.personSelected = person;
  }

  onSaved(): void {
    this.personSelected = null;
    this.personList?.load();
  }
}
