import { Injectable, inject } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Trabajador } from './trabajador.model';
import { Observable } from 'rxjs';

@Injectable({
  providedIn: 'root'
})
export class TrabajadorService {
  private readonly http = inject(HttpClient);
  private readonly baseUrl = 'http://localhost:3000/api/trabajadores';

  getAll(): Observable<Trabajador[]> {
    return this.http.get<Trabajador[]>(this.baseUrl);
  }

  create(trabajador: Trabajador): Observable<Trabajador> {
    return this.http.post<Trabajador>(this.baseUrl, trabajador);
  }

  update(trabajador: Trabajador): Observable<Trabajador> {
    return this.http.put<Trabajador>(`${this.baseUrl}/${trabajador.identificador}`, trabajador);
  }

  deleteLogical(id: number): Observable<void> {
    return this.http.patch<void>(`${this.baseUrl}/${id}/delete`, {});
  }

  restore(id: number): Observable<void> {
    return this.http.patch<void>(`${this.baseUrl}/${id}/restore`, {});
  }
}