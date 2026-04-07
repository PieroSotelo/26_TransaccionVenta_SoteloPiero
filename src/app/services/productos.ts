import { Injectable, inject } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable, map } from 'rxjs';

export interface Producto {
  id: number;
  nombre: string;
  descripcion: string;
  tipo: string;
  stock: number;
  precio: number;
  estado: boolean;
  eliminado: boolean;
}

@Injectable({
  providedIn: 'root',
})
export class ProductosService {
  private readonly http = inject(HttpClient);
  private readonly baseUrl = 'http://localhost:3000/api/productos';

  getAllProductos(): Observable<Producto[]> {
    return this.http
      .get<Producto[]>(this.baseUrl)
      .pipe(map((productos) => productos.filter((p) => !p.eliminado)));
  }

  getInactiveProductos(): Observable<Producto[]> {
    return this.http
      .get<Producto[]>(this.baseUrl)
      .pipe(map((productos) => productos.filter((p) => p.eliminado)));
  }

  findProductoById(id: number): Observable<Producto> {
    return this.http.get<Producto>(`${this.baseUrl}/${id}`);
  }

  createProducto(
    data: Omit<Producto, 'id' | 'eliminado'>
  ): Observable<Producto> {
    return this.http.post<Producto>(this.baseUrl, data);
  }

  updateProducto(
    id: number,
    data: Omit<Producto, 'id' | 'eliminado'>
  ): Observable<Producto> {
    return this.http.put<Producto>(`${this.baseUrl}/${id}`, data);
  }

  softDeleteProducto(id: number): Observable<void> {
    return this.http.patch<void>(`${this.baseUrl}/${id}/delete`, {});
  }

  restoreProducto(id: number): Observable<void> {
    return this.http.patch<void>(`${this.baseUrl}/${id}/restore`, {});
  }
}
