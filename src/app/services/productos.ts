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

interface BackendProducto {
  id: number;
  nombre: string;
  descripcion: string;
  tipo: string;
  stock: number;
  estado: string;
  deletedAt?: string | null;
}

@Injectable({
  providedIn: 'root',
})
export class ProductosService {
  private readonly http = inject(HttpClient);
  private readonly baseUrl = 'http://localhost:8080/v1/api/producto';

  getAllProductos(): Observable<Producto[]> {
    return this.http
      .get<BackendProducto[]>(`${this.baseUrl}/state/A`)
      .pipe(map((productos) => productos.map((p) => this.fromBackend(p))));
  }

  getInactiveProductos(): Observable<Producto[]> {
    return this.http
      .get<BackendProducto[]>(`${this.baseUrl}/state/I`)
      .pipe(map((productos) => productos.map((p) => this.fromBackend(p))));
  }

  findProductoById(id: number): Observable<Producto> {
    return this.http
      .get<BackendProducto>(`${this.baseUrl}/${id}`)
      .pipe(map((producto) => this.fromBackend(producto)));
  }

  createProducto(
    data: Omit<Producto, 'id' | 'eliminado'>
  ): Observable<Producto> {
    return this.http
      .post<BackendProducto>(`${this.baseUrl}/save`, this.toBackend(data))
      .pipe(map((producto) => this.fromBackend(producto)));
  }

  updateProducto(
    id: number,
    data: Omit<Producto, 'id' | 'eliminado'>
  ): Observable<Producto> {
    return this.http
      .put<BackendProducto>(`${this.baseUrl}/update/${id}`, this.toBackend(data))
      .pipe(map((producto) => this.fromBackend(producto)));
  }

  softDeleteProducto(id: number): Observable<Producto> {
    return this.http
      .patch<BackendProducto>(`${this.baseUrl}/delete/${id}`, {})
      .pipe(map((producto) => this.fromBackend(producto)));
  }

  restoreProducto(id: number): Observable<Producto> {
    return this.http
      .patch<BackendProducto>(`${this.baseUrl}/restore/${id}`, {})
      .pipe(map((producto) => this.fromBackend(producto)));
  }

  private fromBackend(producto: BackendProducto): Producto {
    return {
      id: producto.id,
      nombre: producto.nombre,
      descripcion: producto.descripcion,
      tipo: producto.tipo,
      stock: producto.stock,
      // El backend no expone precio actualmente; se usa 0 para mantener la UI.
      precio: 0,
      estado: producto.estado === 'A',
      eliminado: producto.deletedAt !== null && producto.deletedAt !== undefined,
    };
  }

  private toBackend(producto: Omit<Producto, 'id' | 'eliminado'>): Omit<BackendProducto, 'id' | 'deletedAt'> {
    return {
      nombre: producto.nombre,
      descripcion: producto.descripcion,
      tipo: producto.tipo,
      stock: producto.stock,
      estado: producto.estado ? 'A' : 'I',
    };
  }
}
