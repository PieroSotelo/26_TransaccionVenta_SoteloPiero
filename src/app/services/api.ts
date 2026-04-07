import { Injectable, inject } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';

export interface Client {
  id: number;
  nombre: string;
  apellido: string;
  email: string;
  telefono: string;
  activo: boolean;
  eliminado: boolean;
}

@Injectable({
  providedIn: 'root',
})
export class Api {
  private readonly http = inject(HttpClient);
  private readonly baseUrl = 'http://localhost:3000/api/clients';

  getAllClients(): Observable<Client[]> {
    return this.http.get<Client[]>(this.baseUrl);
  }

  findClientById(id: number): Observable<Client> {
    return this.http.get<Client>(`${this.baseUrl}/${id}`);
  }

  createClient(data: Omit<Client, 'id' | 'eliminado'>): Observable<Client> {
    return this.http.post<Client>(this.baseUrl, data);
  }

  updateClient(id: number, data: Omit<Client, 'id' | 'eliminado'>): Observable<Client> {
    return this.http.put<Client>(`${this.baseUrl}/${id}`, data);
  }

  softDeleteClient(id: number): Observable<void> {
    return this.http.patch<void>(`${this.baseUrl}/${id}/delete`, {});
  }

  restoreClient(id: number): Observable<void> {
    return this.http.patch<void>(`${this.baseUrl}/${id}/restore`, {});
  }
}
