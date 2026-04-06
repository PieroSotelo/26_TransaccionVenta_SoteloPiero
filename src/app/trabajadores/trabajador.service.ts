import { Injectable } from '@angular/core';
import { Trabajador } from './trabajador.model';
import { Observable, of } from 'rxjs';

@Injectable({
  providedIn: 'root'
})
export class TrabajadorService {
  private STORAGE_KEY = 'mis_trabajadores';

  constructor() {}

  // Obtener todos desde el navegador
  getAll(): Observable<Trabajador[]> {
    const data = localStorage.getItem(this.STORAGE_KEY);
    const trabajadores = data ? JSON.parse(data) : [];
    return of(trabajadores);
  }

  // Guardar uno nuevo
  create(trabajador: Trabajador): Observable<boolean> {
    const data = localStorage.getItem(this.STORAGE_KEY);
    const trabajadores: Trabajador[] = data ? JSON.parse(data) : [];
    
    trabajadores.push(trabajador);
    localStorage.setItem(this.STORAGE_KEY, JSON.stringify(trabajadores));
    return of(true);
  }

  // Actualizar uno existente
  update(trabajador: Trabajador): Observable<boolean> {
    const data = localStorage.getItem(this.STORAGE_KEY);
    let trabajadores: Trabajador[] = data ? JSON.parse(data) : [];
    
    const index = trabajadores.findIndex(t => t.identificador === trabajador.identificador);
    if (index !== -1) {
      trabajadores[index] = trabajador;
      localStorage.setItem(this.STORAGE_KEY, JSON.stringify(trabajadores));
      return of(true);
    }
    return of(false);
  }

  // Eliminar lógicamente (marcar como inactivo)
  deleteLogical(id: number): Observable<boolean> {
    const data = localStorage.getItem(this.STORAGE_KEY);
    let trabajadores: Trabajador[] = data ? JSON.parse(data) : [];
    
    const index = trabajadores.findIndex(t => t.identificador === id);
    if (index !== -1) {
      trabajadores[index].estado = 'I';
      localStorage.setItem(this.STORAGE_KEY, JSON.stringify(trabajadores));
      return of(true);
    }
    return of(false);
  }

  // Restaurar trabajador
  restore(id: number): Observable<boolean> {
    const data = localStorage.getItem(this.STORAGE_KEY);
    let trabajadores: Trabajador[] = data ? JSON.parse(data) : [];
    
    const index = trabajadores.findIndex(t => t.identificador === id);
    if (index !== -1) {
      trabajadores[index].estado = 'A';
      localStorage.setItem(this.STORAGE_KEY, JSON.stringify(trabajadores));
      return of(true);
    }
    return of(false);
  }
}