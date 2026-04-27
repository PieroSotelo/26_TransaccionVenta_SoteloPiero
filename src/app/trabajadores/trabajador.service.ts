import { Injectable, inject } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Trabajador } from './trabajador.model';
import { Observable, catchError, map } from 'rxjs';

interface BackendTrabajador {
  identificador?: number;
  nombre?: string;
  celular?: string;
  cargo?: string;
  numeroDocumento?: string;
  fechaIngreso?: string;
  numero_documento?: string;
  fecha_ingreso?: string;
  estado?: string;
}

@Injectable({
  providedIn: 'root'
})
export class TrabajadorService {
  private readonly http = inject(HttpClient);
  private readonly apiHost = 'http://localhost:8080';
  private readonly primaryPath = '/trabajador';
  private readonly legacyPath = '/api/trabajadores';

  getAll(): Observable<Trabajador[]> {
    return this.http
      .get<BackendTrabajador[] | BackendTrabajador>(`${this.apiHost}${this.primaryPath}`)
      .pipe(
        map((payload) => this.toList(payload).map((t) => this.fromBackend(t))),
        catchError(() =>
          this.http
            .get<BackendTrabajador[] | BackendTrabajador>(`${this.apiHost}${this.legacyPath}`)
            .pipe(map((payload) => this.toList(payload).map((t) => this.fromBackend(t))))
        )
      );
  }

  create(trabajador: Trabajador): Observable<Trabajador> {
    return this.http
      .post<BackendTrabajador>(`${this.apiHost}${this.primaryPath}`, this.toBackend(trabajador))
      .pipe(map((t) => this.fromBackend(t)));
  }

  update(trabajador: Trabajador): Observable<Trabajador> {
    return this.http
      .put<BackendTrabajador>(`${this.apiHost}${this.primaryPath}/${trabajador.identificador}`, this.toBackend(trabajador))
      .pipe(map((t) => this.fromBackend(t)));
  }

  deleteLogical(id: number): Observable<void> {
    return this.http.patch<void>(`${this.apiHost}${this.primaryPath}/eliminar/${id}`, {});
  }

  restore(id: number): Observable<void> {
    return this.http.patch<void>(`${this.apiHost}${this.primaryPath}/restaurar/${id}`, {});
  }

  private fromBackend(trabajador: BackendTrabajador): Trabajador {
    return {
      identificador: trabajador.identificador ?? 0,
      nombre: trabajador.nombre ?? '',
      celular: trabajador.celular ?? '',
      cargo: trabajador.cargo ?? '',
      numero_documento: trabajador.numeroDocumento ?? trabajador.numero_documento ?? '',
      fecha_ingreso: trabajador.fechaIngreso ?? trabajador.fecha_ingreso ?? '',
      // Estos campos solo existen en la UI actual.
      departamento: '',
      provinciaId: 0,
      ubigeoId: 0,
      estado: trabajador.estado ?? 'A',
    };
  }

  private toBackend(trabajador: Trabajador): BackendTrabajador {
    return {
      identificador: trabajador.identificador,
      nombre: trabajador.nombre,
      celular: trabajador.celular,
      cargo: trabajador.cargo,
      numeroDocumento: trabajador.numero_documento,
      fechaIngreso: trabajador.fecha_ingreso,
      estado: trabajador.estado,
    };
  }

  private toList(payload: BackendTrabajador[] | BackendTrabajador): BackendTrabajador[] {
    return Array.isArray(payload) ? payload : [payload];
  }
}